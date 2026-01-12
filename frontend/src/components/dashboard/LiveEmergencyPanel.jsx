import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Clock, MapPin, User, Phone } from 'lucide-react';

const LiveEmergencyPanel = ({ emergencies, onAssign, onPreAlert, simulationMode }) => {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'critical': return 'bg-red-600';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      default: return 'bg-blue-500';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'text-yellow-600 bg-yellow-50 border-yellow-300';
      case 'assigned': return 'text-blue-600 bg-blue-50 border-blue-300';
      case 'enroute': return 'text-purple-600 bg-purple-50 border-purple-300';
      case 'arrived': return 'text-green-600 bg-green-50 border-green-300';
      case 'completed': return 'text-gray-600 bg-gray-50 border-gray-300';
      default: return 'text-gray-600 bg-gray-50 border-gray-300';
    }
  };

  const activeEmergencies = emergencies.filter(e => e.status !== 'completed');

  return (
    <Card className="h-[600px] flex flex-col" data-testid="live-emergency-panel">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Live Emergencies</span>
          <Badge variant="outline">{activeEmergencies.length} Active</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 overflow-y-auto">
        {activeEmergencies.length === 0 ? (
          <div className="flex items-center justify-center h-full text-gray-500">
            <div className="text-center">
              <p className="text-lg font-medium">No Active Emergencies</p>
              <p className="text-sm">All systems operational</p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {activeEmergencies.map((emergency) => (
              <Card key={emergency.id} className="border-l-4" style={{ borderLeftColor: getPriorityColor(emergency.priority) }} data-testid={`emergency-card-${emergency.id}`}>
                <CardContent className="pt-4">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-bold text-lg">{emergency.category}</h3>
                        <p className="text-sm text-gray-600">ID: {emergency.id}</p>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <Badge className={getPriorityColor(emergency.priority)}>
                          {emergency.priority}
                        </Badge>
                        <Badge variant="outline" className={getStatusColor(emergency.status)}>
                          {emergency.status}
                        </Badge>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-gray-500" />
                        <span className="text-gray-700">{emergency.location || 'Unknown'}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-gray-500" />
                        <span className="text-gray-700">{emergency.timeElapsed || '0m'}</span>
                      </div>
                      {emergency.patientName && (
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4 text-gray-500" />
                          <span className="text-gray-700">{emergency.patientName}</span>
                        </div>
                      )}
                      {emergency.patientPhone && (
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4 text-gray-500" />
                          <span className="text-gray-700">{emergency.patientPhone}</span>
                        </div>
                      )}
                    </div>

                    {emergency.ambulanceId && (
                      <div className="bg-blue-50 p-2 rounded text-sm">
                        <p className="font-medium">Assigned: {emergency.ambulanceId}</p>
                        {emergency.eta && <p className="text-gray-600">ETA: {emergency.eta} min</p>}
                      </div>
                    )}

                    <div className="flex gap-2">
                      {emergency.status === 'pending' && (
                        <Button
                          size="sm"
                          onClick={() => onAssign(emergency)}
                          className="flex-1"
                          data-testid={`assign-btn-${emergency.id}`}
                        >
                          Assign Ambulance
                        </Button>
                      )}
                      {emergency.priority === 'critical' && emergency.status !== 'pending' && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => onPreAlert(emergency.id)}
                          className="flex-1"
                          data-testid={`prealert-btn-${emergency.id}`}
                        >
                          Send Hospital Pre-Alert
                        </Button>
                      )}
                    </div>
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

export default LiveEmergencyPanel;