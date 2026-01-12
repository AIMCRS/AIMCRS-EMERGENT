import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Clock, Phone, MessageSquare, AlertTriangle } from 'lucide-react';
import RealTimeMap from '@/components/maps/RealTimeMap';

const MapScreen = ({ user, emergency, currentLocation, onNavigateToUpdates, onClose, onBack }) => {
  const [eta, setEta] = useState('Calculating...');
  const [distance, setDistance] = useState('Calculating...');
  const [status, setStatus] = useState('enroute_to_pickup');
  const [routeInfo, setRouteInfo] = useState(null);

  // Calculate real ETA using Google Maps when route changes
  useEffect(() => {
    if (window.google && currentLocation && emergency) {
      const directionsService = new window.google.maps.DirectionsService();
      
      const origin = { lat: currentLocation.lat, lng: currentLocation.lng };
      const destination = status === 'enroute_to_pickup' 
        ? { lat: emergency.pickupLat || 19.1353, lng: emergency.pickupLng || 72.8267 }
        : { lat: 19.0540, lng: 72.8300 }; // Hospital

      directionsService.route(
        {
          origin: origin,
          destination: destination,
          travelMode: window.google.maps.TravelMode.DRIVING,
          drivingOptions: {
            departureTime: new Date(),
            trafficModel: 'bestguess' // Use real-time traffic
          }
        },
        (result, routeStatus) => {
          if (routeStatus === 'OK' && result.routes[0]) {
            const route = result.routes[0].legs[0];
            setRouteInfo(route);
            setDistance(route.distance.text);
            
            // ETA with traffic
            if (route.duration_in_traffic) {
              setEta(route.duration_in_traffic.text);
            } else {
              setEta(route.duration.text);
            }
          }
        }
      );
    }
  }, [currentLocation, emergency, status]);

  const getStatusText = () => {
    switch (status) {
      case 'enroute_to_pickup':
        return 'En Route to Patient';
      case 'at_pickup':
        return 'At Pickup Location';
      case 'enroute_to_hospital':
        return 'En Route to Hospital';
      default:
        return 'In Progress';
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'enroute_to_pickup':
        return 'bg-blue-600';
      case 'at_pickup':
        return 'bg-orange-600';
      case 'enroute_to_hospital':
        return 'bg-purple-600';
      default:
        return 'bg-gray-600';
    }
  };

  // Prepare map data
  const mapEmergencies = emergency ? [{
    ...emergency,
    pickupLat: emergency.pickupLat || 19.1353,
    pickupLng: emergency.pickupLng || 72.8267
  }] : [];

  const mapAmbulances = currentLocation ? [{
    id: user.id,
    registration: user.id,
    currentLat: currentLocation.lat,
    currentLng: currentLocation.lng,
    status: 'active',
    equipmentLevel: 'ALS'
  }] : [];

  const hospitals = [{
    id: 'HSP-001',
    name: emergency?.hospital || 'Lilavati Hospital',
    lat: 19.0540,
    lng: 72.8300,
    address: 'Bandra West'
  }];

  // Route calculation with REAL TRAFFIC
  const origin = currentLocation ? 
    { lat: currentLocation.lat, lng: currentLocation.lng } : null;
  const destination = status === 'enroute_to_pickup' ?
    { lat: emergency?.pickupLat || 19.1353, lng: emergency?.pickupLng || 72.8267 } :
    { lat: 19.0540, lng: 72.8300 };

  return (
    <div className="min-h-screen bg-gray-50" data-testid="map-screen">
      {/* Map Container with Real Traffic */}
      <div className="relative h-[60vh]" data-testid="map-container">
        <RealTimeMap
          emergencies={mapEmergencies}
          ambulances={mapAmbulances}
          hospitals={hospitals}
          center={currentLocation || { lat: 19.0760, lng: 72.8777 }}
          zoom={13}
          showRoute={true}
          origin={origin}
          destination={destination}
          useTraffic={true}
        />

        {/* Top Status Bar */}
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-white rounded-full shadow-lg px-4 py-2 z-10">
          <Badge className={getStatusColor()}>
            {getStatusText()}
          </Badge>
        </div>

        {/* Traffic Alert */}
        {routeInfo && routeInfo.duration_in_traffic && 
         routeInfo.duration_in_traffic.value > routeInfo.duration.value * 1.2 && (
          <div className="absolute top-16 left-4 right-4 bg-red-50 border-2 border-red-500 rounded-lg p-2 z-10">
            <div className="flex items-center gap-2 text-sm">
              <AlertTriangle className="h-4 w-4 text-red-600" />
              <span className="text-red-700 font-medium">Heavy Traffic Detected</span>
            </div>
          </div>
        )}

        {/* ETA Display with Traffic */}
        <div className="absolute bottom-4 left-4 right-4 bg-white rounded-lg shadow-lg p-4 z-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Clock className="h-8 w-8 text-blue-600" />
              <div>
                <p className="text-xs text-gray-600">ETA (with traffic)</p>
                <p className="text-2xl font-bold text-blue-600">{eta}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-600">Distance</p>
              <p className="text-xl font-bold text-gray-700">{distance}</p>
            </div>
          </div>
          {routeInfo && routeInfo.duration_in_traffic && (
            <p className="text-xs text-gray-500 mt-2">
              Normal time: {routeInfo.duration.text} | Live traffic considered
            </p>
          )}
        </div>
      </div>

      {/* Emergency Details & Actions */}
      <div className="p-4 space-y-3">
        {/* Emergency Info */}
        <Card data-testid="emergency-info-card">
          <CardContent className="pt-4">
            <div className="space-y-3">
              <div>
                <h3 className="font-bold text-lg">{emergency?.category}</h3>
                <p className="text-sm text-gray-600">{emergency?.patientName}</p>
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="bg-gray-50 p-2 rounded">
                  <p className="text-xs text-gray-600">Pickup</p>
                  <p className="font-medium">{emergency?.location}</p>
                </div>
                <div className="bg-gray-50 p-2 rounded">
                  <p className="text-xs text-gray-600">Hospital</p>
                  <p className="font-medium">{emergency?.hospital}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="outline"
            className="h-16 flex flex-col items-center justify-center gap-1"
            data-testid="call-patient-btn"
          >
            <Phone className="h-5 w-5" />
            <span className="text-xs">Call Patient</span>
          </Button>
          <Button
            variant="outline"
            onClick={onNavigateToUpdates}
            className="h-16 flex flex-col items-center justify-center gap-1"
            data-testid="send-update-btn"
          >
            <MessageSquare className="h-5 w-5" />
            <span className="text-xs">Send Update</span>
          </Button>
        </div>

        {/* Status Change Buttons */}
        <div className="space-y-2">
          {status === 'enroute_to_pickup' && (
            <Button
              onClick={() => setStatus('at_pickup')}
              className="w-full h-12 bg-orange-600 hover:bg-orange-700"
              data-testid="arrived-pickup-btn"
            >
              Arrived at Pickup
            </Button>
          )}
          {status === 'at_pickup' && (
            <Button
              onClick={() => setStatus('enroute_to_hospital')}
              className="w-full h-12 bg-purple-600 hover:bg-purple-700"
              data-testid="departed-hospital-btn"
            >
              Departed to Hospital
            </Button>
          )}
          {status === 'enroute_to_hospital' && (
            <Button
              onClick={onClose}
              className="w-full h-12 bg-green-600 hover:bg-green-700"
              data-testid="arrived-hospital-btn"
            >
              Arrived at Hospital
            </Button>
          )}
        </div>

        {/* GPS Status */}
        <div className="bg-green-50 p-3 rounded-lg border border-green-300 text-center">
          <p className="text-xs text-green-700">
            📡 Live GPS + Traffic Data - Updating every 5 seconds
          </p>
          {currentLocation && (
            <p className="text-xs text-gray-600 mt-1">
              Lat: {currentLocation.lat.toFixed(6)}, Lng: {currentLocation.lng.toFixed(6)}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default MapScreen;