import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Navigation, Users, AlertTriangle } from 'lucide-react';

const MapView = ({ emergencies, ambulances, corridorRiders }) => {
  const [mapError, setMapError] = useState(false);

  // Placeholder for Google Maps
  // User will add their API key later
  return (
    <Card className="h-[600px]" data-testid="map-view-card">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Live Map Tracking</span>
          <Badge variant="outline" className="bg-blue-50 text-blue-700">
            <MapPin className="h-3 w-3 mr-1" />
            Google Maps (Placeholder)
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="h-full">
        <div className="relative h-full bg-gray-100 rounded-lg overflow-hidden border-2 border-dashed border-gray-300" data-testid="map-placeholder">
          {/* Placeholder Map Background */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center space-y-4 p-6">
              <MapPin className="h-16 w-16 text-gray-400 mx-auto" />
              <div>
                <h3 className="text-lg font-semibold text-gray-700">Google Maps Integration</h3>
                <p className="text-sm text-gray-500 mt-2">Add your Google Maps API key to enable live tracking</p>
                <div className="mt-4 text-xs text-gray-400">
                  <p>Environment variable: REACT_APP_GOOGLE_MAPS_API_KEY</p>
                </div>
              </div>
            </div>
          </div>

          {/* Simulated Map Elements */}
          <div className="absolute inset-0 pointer-events-none">
            {/* Ambulance Markers Simulation */}
            {ambulances.slice(0, 3).map((ambulance, idx) => (
              <div
                key={ambulance.id}
                className="absolute bg-blue-600 text-white p-2 rounded-full shadow-lg"
                style={{
                  top: `${20 + idx * 25}%`,
                  left: `${30 + idx * 15}%`,
                  transform: 'translate(-50%, -50%)'
                }}
                data-testid={`ambulance-marker-${ambulance.id}`}
              >
                <Navigation className="h-4 w-4" />
              </div>
            ))}

            {/* Emergency Location Markers */}
            {emergencies.slice(0, 2).map((emergency, idx) => (
              <div
                key={emergency.id}
                className="absolute bg-red-600 text-white p-2 rounded-full shadow-lg animate-pulse"
                style={{
                  top: `${40 + idx * 20}%`,
                  left: `${50 + idx * 10}%`,
                  transform: 'translate(-50%, -50%)'
                }}
                data-testid={`emergency-marker-${emergency.id}`}
              >
                <AlertTriangle className="h-4 w-4" />
              </div>
            ))}

            {/* Corridor Rider Markers */}
            {corridorRiders.slice(0, 2).map((rider, idx) => (
              <div
                key={rider.id}
                className="absolute bg-green-600 text-white p-2 rounded-full shadow-lg"
                style={{
                  top: `${60 + idx * 10}%`,
                  left: `${40 + idx * 20}%`,
                  transform: 'translate(-50%, -50%)'
                }}
                data-testid={`rider-marker-${rider.id}`}
              >
                <Users className="h-4 w-4" />
              </div>
            ))}

            {/* Traffic Signal Placeholders */}
            <div className="absolute bottom-4 left-4 bg-white p-3 rounded-lg shadow-lg" data-testid="traffic-legend">
              <h4 className="text-xs font-semibold mb-2">Map Legend</h4>
              <div className="space-y-1 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-600 rounded-full"></div>
                  <span>Emergency Location</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                  <span>Ambulance</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                  <span>Corridor Rider</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span>Traffic Signal (Future)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default MapView;