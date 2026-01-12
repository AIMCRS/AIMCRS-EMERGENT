import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin } from 'lucide-react';
import RealTimeMap from '@/components/maps/RealTimeMap';

const MapView = ({ emergencies, ambulances, corridorRiders }) => {
  // Mock hospital data for demo
  const hospitals = [
    { id: 'HSP-001', name: 'Lilavati Hospital', lat: 19.0540, lng: 72.8300, address: 'Bandra West' },
    { id: 'HSP-002', name: 'KEM Hospital', lat: 19.0050, lng: 72.8400, address: 'Parel' },
    { id: 'HSP-003', name: 'Bombay Hospital', lat: 19.0350, lng: 72.8250, address: 'Marine Lines' }
  ];

  return (
    <Card className="h-[600px]" data-testid="map-view-card">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Live Map Tracking</span>
          <Badge variant="outline" className="bg-blue-50 text-blue-700">
            <MapPin className="h-3 w-3 mr-1" />
            Google Maps
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="h-[calc(100%-80px)]">
        <div className="h-full rounded-lg overflow-hidden border-2 border-gray-300" data-testid="map-container">
          <RealTimeMap
            emergencies={emergencies}
            ambulances={ambulances}
            corridorRiders={corridorRiders}
            hospitals={hospitals}
            zoom={12}
          />
        </div>
        
        {/* Legend */}
        <div className="absolute bottom-6 left-6 bg-white p-3 rounded-lg shadow-lg z-10" data-testid="map-legend">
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
              <div className="w-3 h-3 bg-purple-600 rounded-full"></div>
              <span>Hospital</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default MapView;