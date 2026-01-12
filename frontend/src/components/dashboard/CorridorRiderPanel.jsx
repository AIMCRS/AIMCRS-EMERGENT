import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, User, Phone, CheckCircle, AlertCircle } from 'lucide-react';

const CorridorRiderPanel = ({ corridorRiders, emergencies, onAssign }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'available': return 'bg-green-600';
      case 'assigned': return 'bg-blue-600';
      case 'active': return 'bg-purple-600';
      default: return 'bg-gray-600';
    }
  };

  const availableEmergencies = emergencies.filter(e => e.status !== 'completed' && e.priority === 'critical');

  return (
    <Card data-testid="corridor-rider-panel">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Manual Corridor Riders</span>
          <Badge variant="outline">{corridorRiders.length} Riders</Badge>
        </CardTitle>
        <p className="text-sm text-gray-600">Human traffic signal coordinators for critical emergencies</p>
      </CardHeader>
      <CardContent>
        {corridorRiders.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <User className="h-12 w-12 mx-auto mb-4 text-gray-400" />
            <p className="text-lg font-medium">No corridor riders active</p>
            <p className="text-sm">Riders will appear here when they start their shifts</p>
          </div>
        ) : (
          <div className="space-y-4">
            {corridorRiders.map((rider) => (
              <Card key={rider.id} className="border-l-4 border-l-green-500" data-testid={`rider-card-${rider.id}`}>
                <CardContent className="pt-4">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-bold text-lg flex items-center gap-2">
                          <User className="h-5 w-5" />
                          {rider.name}
                        </h3>
                        <p className="text-sm text-gray-600">ID: {rider.userId}</p>
                        {rider.phone && (
                          <p className="text-sm text-gray-600 flex items-center gap-1 mt-1">
                            <Phone className="h-3 w-3" />
                            {rider.phone}
                          </p>
                        )}
                      </div>
                      <Badge className={getStatusColor(rider.status)}>
                        {rider.status}
                      </Badge>
                    </div>

                    {rider.currentLat && rider.currentLng && (
                      <div className="bg-gray-50 p-2 rounded text-sm">
                        <p className="font-medium flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-blue-600" />
                          Current Location
                        </p>
                        <p className="text-gray-600 text-xs">
                          Lat: {rider.currentLat.toFixed(6)}, Lng: {rider.currentLng.toFixed(6)}
                        </p>
                      </div>
                    )}

                    {rider.assignedEmergency ? (
                      <div className="bg-blue-50 p-3 rounded">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <p className="font-medium text-sm">Assigned Emergency</p>
                            <p className="text-xs text-gray-600">{rider.assignedEmergency}</p>
                          </div>
                          <CheckCircle className="h-5 w-5 text-blue-600" />
                        </div>
                        {rider.junction && (
                          <p className="text-xs text-gray-600">Junction: {rider.junction}</p>
                        )}
                        {rider.instructions && (
                          <p className="text-xs text-gray-700 mt-1 italic">{rider.instructions}</p>
                        )}
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {availableEmergencies.length > 0 ? (
                          <>
                            <p className="text-sm font-medium">Assign to Emergency:</p>
                            <div className="space-y-1">
                              {availableEmergencies.slice(0, 3).map((emergency) => (
                                <div key={emergency.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                                  <div className="text-sm">
                                    <p className="font-medium">{emergency.category}</p>
                                    <p className="text-xs text-gray-600">{emergency.location}</p>
                                  </div>
                                  <Button
                                    size="sm"
                                    onClick={() => onAssign(rider.userId, emergency.id)}
                                    data-testid={`assign-rider-${rider.id}-${emergency.id}`}
                                  >
                                    Assign
                                  </Button>
                                </div>
                              ))}
                            </div>
                          </>
                        ) : (
                          <div className="text-center py-3 text-gray-500 text-sm">
                            <AlertCircle className="h-5 w-5 mx-auto mb-1" />
                            No critical emergencies to assign
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default CorridorRiderPanel;