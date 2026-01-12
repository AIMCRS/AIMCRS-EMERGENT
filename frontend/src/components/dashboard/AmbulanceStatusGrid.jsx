import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle, XCircle, Battery, Wrench, Droplet } from 'lucide-react';

const AmbulanceStatusGrid = ({ ambulances, onRefresh }) => {
  const getStatusBadge = (status) => {
    switch (status) {
      case 'available':
        return <Badge className="bg-green-600">Available</Badge>;
      case 'assigned':
        return <Badge className="bg-blue-600">Assigned</Badge>;
      case 'enroute':
        return <Badge className="bg-purple-600">En Route</Badge>;
      case 'busy':
        return <Badge className="bg-orange-600">Busy</Badge>;
      case 'maintenance':
        return <Badge className="bg-red-600">Maintenance</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  const getEquipmentLevel = (level) => {
    switch (level) {
      case 'BLS': return { color: 'text-blue-600', label: 'Basic Life Support' };
      case 'ALS': return { color: 'text-purple-600', label: 'Advanced Life Support' };
      case 'ICU': return { color: 'text-red-600', label: 'Mobile ICU' };
      default: return { color: 'text-gray-600', label: 'Standard' };
    }
  };

  return (
    <Card data-testid="ambulance-status-grid">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Ambulance Fleet Status</span>
          <Button size="sm" variant="outline" onClick={onRefresh} data-testid="refresh-ambulances-btn">
            Refresh
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {ambulances.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <p className="text-lg font-medium">No ambulances in system</p>
            <p className="text-sm">Add ambulances to get started</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {ambulances.map((ambulance) => {
              const equipment = getEquipmentLevel(ambulance.equipmentLevel);
              return (
                <Card key={ambulance.id} className="border-2" data-testid={`ambulance-card-${ambulance.id}`}>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-lg">{ambulance.registration}</h3>
                      {getStatusBadge(ambulance.status)}
                    </div>
                    <p className="text-sm text-gray-600">{ambulance.provider || 'Independent'}</p>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Equipment Level</p>
                      <Badge variant="outline" className={equipment.color}>
                        {ambulance.equipmentLevel} - {equipment.label}
                      </Badge>
                    </div>

                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-2">
                          <Droplet className="h-4 w-4 text-blue-500" />
                          Fuel
                        </span>
                        <span className={`font-medium ${ambulance.fuelStatus >= 50 ? 'text-green-600' : 'text-red-600'}`}>
                          {ambulance.fuelStatus || 0}%
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-2">
                          <Battery className="h-4 w-4 text-orange-500" />
                          Tyre
                        </span>
                        {ambulance.tyreStatus === 'good' ? (
                          <CheckCircle className="h-4 w-4 text-green-600" />
                        ) : (
                          <XCircle className="h-4 w-4 text-red-600" />
                        )}
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-2">
                          <Wrench className="h-4 w-4 text-purple-500" />
                          Cleanliness
                        </span>
                        {ambulance.cleanlinessStatus === 'clean' ? (
                          <CheckCircle className="h-4 w-4 text-green-600" />
                        ) : (
                          <XCircle className="h-4 w-4 text-red-600" />
                        )}
                      </div>
                    </div>

                    {ambulance.currentEmergency && (
                      <div className="bg-blue-50 p-2 rounded text-xs">
                        <p className="font-medium">Current Emergency</p>
                        <p className="text-gray-600">{ambulance.currentEmergency}</p>
                      </div>
                    )}

                    {ambulance.driver && (
                      <div className="text-xs text-gray-600">
                        <p>Driver: {ambulance.driver.name}</p>
                        {ambulance.paramedic && <p>Paramedic: {ambulance.paramedic.name}</p>}
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default AmbulanceStatusGrid;