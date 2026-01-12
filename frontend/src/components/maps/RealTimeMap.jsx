import React, { useState, useCallback } from 'react';
import { GoogleMap, useJsApiLoader, Marker, DirectionsRenderer, InfoWindow } from '@react-google-maps/api';
import { Badge } from '@/components/ui/badge';

const containerStyle = {
  width: '100%',
  height: '100%'
};

// Default center (Mumbai)
const defaultCenter = {
  lat: 19.0760,
  lng: 72.8777
};

const RealTimeMap = ({ 
  emergencies = [], 
  ambulances = [], 
  corridorRiders = [], 
  hospitals = [],
  center = defaultCenter,
  zoom = 12,
  showRoute = false,
  origin = null,
  destination = null
}) => {
  const [map, setMap] = useState(null);
  const [selectedMarker, setSelectedMarker] = useState(null);
  const [directions, setDirections] = useState(null);

  // Load Google Maps API
  const { isLoaded, loadError } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAPS_API_KEY || 'PLACEHOLDER_KEY'
  });

  const onLoad = useCallback((map) => {
    setMap(map);
  }, []);

  const onUnmount = useCallback(() => {
    setMap(null);
  }, []);

  // Calculate route with TRAFFIC
  React.useEffect(() => {
    if (isLoaded && showRoute && origin && destination && window.google) {
      const directionsService = new window.google.maps.DirectionsService();
      
      directionsService.route(
        {
          origin: origin,
          destination: destination,
          travelMode: window.google.maps.TravelMode.DRIVING,
          drivingOptions: {
            departureTime: new Date(), // Current time for real traffic
            trafficModel: 'bestguess' // Use real-time traffic data
          },
          optimizeWaypoints: true
        },
        (result, status) => {
          if (status === window.google.maps.DirectionsStatus.OK) {
            setDirections(result);
          } else {
            console.error('Directions request failed:', status);
          }
        }
      );
    }
  }, [isLoaded, showRoute, origin, destination]);

  if (loadError) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-100">
        <div className="text-center p-6">
          <p className="text-red-600 font-medium mb-2">Error loading Google Maps</p>
          <p className="text-sm text-gray-600">Please check your API key configuration</p>
        </div>
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-100">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // Check if API key is placeholder
  const isPlaceholder = !process.env.REACT_APP_GOOGLE_MAPS_API_KEY || 
                        process.env.REACT_APP_GOOGLE_MAPS_API_KEY === 'PLACEHOLDER_KEY';

  if (isPlaceholder) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-100 to-blue-200">
        <div className="text-center p-6">
          <svg className="h-16 w-16 text-blue-600 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <h3 className="text-lg font-bold text-gray-800 mb-2">Google Maps Integration Ready</h3>
          <p className="text-sm text-gray-600 mb-4">Add your API key to enable live tracking</p>
          <div className="bg-white p-3 rounded text-xs text-left">
            <p className="font-mono text-gray-700">REACT_APP_GOOGLE_MAPS_API_KEY</p>
          </div>
          <div className="mt-4 text-xs text-gray-500">
            <p>Would show: {emergencies.length} emergencies, {ambulances.length} ambulances,</p>
            <p>{corridorRiders.length} riders, {hospitals.length} hospitals</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={center}
      zoom={zoom}
      onLoad={onLoad}
      onUnmount={onUnmount}
      options={{
        zoomControl: true,
        streetViewControl: false,
        mapTypeControl: false,
        fullscreenControl: true
      }}
    >
      {/* Emergency Markers (Red) */}
      {emergencies.map((emergency) => (
        emergency.pickupLat && emergency.pickupLng && (
          <Marker
            key={`emergency-${emergency.id}`}
            position={{ lat: emergency.pickupLat, lng: emergency.pickupLng }}
            icon={{
              url: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIxNiIgY3k9IjE2IiByPSIxMiIgZmlsbD0iI0RDMjYyNiIvPjxwYXRoIGQ9Ik0xNiA4VjI0TTggMTZIMjQiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMyIvPjwvc3ZnPg==',
              scaledSize: new window.google.maps.Size(40, 40)
            }}
            onClick={() => setSelectedMarker({ type: 'emergency', data: emergency })}
            animation={emergency.priority === 'critical' ? window.google.maps.Animation.BOUNCE : null}
          />
        )
      ))}

      {/* Ambulance Markers (Blue) */}
      {ambulances.map((ambulance) => (
        ambulance.currentLat && ambulance.currentLng && (
          <Marker
            key={`ambulance-${ambulance.id}`}
            position={{ lat: ambulance.currentLat, lng: ambulance.currentLng }}
            icon={{
              url: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIxNiIgY3k9IjE2IiByPSIxMiIgZmlsbD0iIzI1NjNFQiIvPjxyZWN0IHg9IjgiIHk9IjEyIiB3aWR0aD0iMTYiIGhlaWdodD0iOCIgZmlsbD0id2hpdGUiLz48L3N2Zz4=',
              scaledSize: new window.google.maps.Size(36, 36)
            }}
            onClick={() => setSelectedMarker({ type: 'ambulance', data: ambulance })}
          />
        )
      ))}

      {/* Corridor Rider Markers (Green) */}
      {corridorRiders.map((rider) => (
        rider.currentLat && rider.currentLng && (
          <Marker
            key={`rider-${rider.id}`}
            position={{ lat: rider.currentLat, lng: rider.currentLng }}
            icon={{
              url: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIxNiIgY3k9IjE2IiByPSIxMiIgZmlsbD0iIzE2QTM0QSIvPjxjaXJjbGUgY3g9IjE2IiBjeT0iMTYiIHI9IjQiIGZpbGw9IndoaXRlIi8+PC9zdmc+',
              scaledSize: new window.google.maps.Size(32, 32)
            }}
            onClick={() => setSelectedMarker({ type: 'rider', data: rider })}
          />
        )
      ))}

      {/* Hospital Markers (Purple) */}
      {hospitals.map((hospital) => (
        hospital.lat && hospital.lng && (
          <Marker
            key={`hospital-${hospital.id}`}
            position={{ lat: hospital.lat, lng: hospital.lng }}
            icon={{
              url: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIxNiIgY3k9IjE2IiByPSIxMiIgZmlsbD0iIzk0NTNFQSIvPjxwYXRoIGQ9Ik0xNiA4VjI0TTggMTZIMjQiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIvPjwvc3ZnPg==',
              scaledSize: new window.google.maps.Size(36, 36)
            }}
            onClick={() => setSelectedMarker({ type: 'hospital', data: hospital })}
          />
        )
      ))}

      {/* Route */}
      {directions && (
        <DirectionsRenderer
          directions={directions}
          options={{
            suppressMarkers: false,
            polylineOptions: {
              strokeColor: '#2563EB',
              strokeWeight: 5,
              strokeOpacity: 0.8
            }
          }}
        />
      )}

      {/* Info Window */}
      {selectedMarker && (
        <InfoWindow
          position={
            selectedMarker.type === 'emergency'
              ? { lat: selectedMarker.data.pickupLat, lng: selectedMarker.data.pickupLng }
              : { lat: selectedMarker.data.currentLat || selectedMarker.data.lat, 
                  lng: selectedMarker.data.currentLng || selectedMarker.data.lng }
          }
          onCloseClick={() => setSelectedMarker(null)}
        >
          <div className="p-2">
            {selectedMarker.type === 'emergency' && (
              <div>
                <h3 className="font-bold text-sm">{selectedMarker.data.category}</h3>
                <p className="text-xs text-gray-600">Patient: {selectedMarker.data.patientName}</p>
                <Badge className="mt-1 bg-red-600 text-xs">{selectedMarker.data.priority}</Badge>
              </div>
            )}
            {selectedMarker.type === 'ambulance' && (
              <div>
                <h3 className="font-bold text-sm">{selectedMarker.data.registration}</h3>
                <p className="text-xs text-gray-600">Status: {selectedMarker.data.status}</p>
                <Badge className="mt-1 bg-blue-600 text-xs">{selectedMarker.data.equipmentLevel}</Badge>
              </div>
            )}
            {selectedMarker.type === 'rider' && (
              <div>
                <h3 className="font-bold text-sm">Corridor Rider</h3>
                <p className="text-xs text-gray-600">{selectedMarker.data.name}</p>
                <Badge className="mt-1 bg-green-600 text-xs">{selectedMarker.data.status}</Badge>
              </div>
            )}
            {selectedMarker.type === 'hospital' && (
              <div>
                <h3 className="font-bold text-sm">{selectedMarker.data.name}</h3>
                <p className="text-xs text-gray-600">{selectedMarker.data.address}</p>
              </div>
            )}
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
};

export default RealTimeMap;