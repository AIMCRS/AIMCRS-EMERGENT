import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, MapPin, AlertCircle, CheckCircle, Navigation, Users } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const TimelinePanel = ({ selectedEmergency, onSelectEmergency, emergencies }) => {
  const [timelineEvents, setTimelineEvents] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (selectedEmergency) {
      fetchTimeline(selectedEmergency.id);
    }
  }, [selectedEmergency]);

  const fetchTimeline = async (emergencyId) => {
    setLoading(true);
    try {
      const response = await axios.get(`${BACKEND_URL}/api/emergency/${emergencyId}/timeline`);
      if (response.data.success) {
        setTimelineEvents(response.data.events || []);
      }
    } catch (error) {
      console.error('Error fetching timeline:', error);
      // Show placeholder events if API fails
      setTimelineEvents([]);
    } finally {
      setLoading(false);
    }
  };

  const getEventIcon = (eventType) => {
    switch (eventType) {
      case 'created': return <AlertCircle className="h-4 w-4 text-red-600" />;
      case 'assigned': return <Users className="h-4 w-4 text-blue-600" />;
      case 'enroute': return <Navigation className="h-4 w-4 text-purple-600" />;
      case 'arrived': return <MapPin className="h-4 w-4 text-green-600" />;
      case 'completed': return <CheckCircle className="h-4 w-4 text-green-600" />;
      default: return <Clock className="h-4 w-4 text-gray-600" />;
    }
  };

  const formatTime = (timestamp) => {
    if (!timestamp) return 'N/A';
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4" data-testid="timeline-panel">
      {/* Emergency List */}
      <Card className="lg:col-span-1">
        <CardHeader>
          <CardTitle>Select Emergency</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {emergencies.length === 0 ? (
            <div className="text-center py-8 text-gray-500 text-sm">
              No emergencies to display
            </div>
          ) : (
            emergencies.map((emergency) => (
              <div
                key={emergency.id}
                onClick={() => onSelectEmergency(emergency)}
                className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                  selectedEmergency?.id === emergency.id
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                data-testid={`timeline-emergency-${emergency.id}`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-sm">{emergency.category}</span>
                  <Badge variant="outline" className="text-xs">
                    {emergency.status}
                  </Badge>
                </div>
                <p className="text-xs text-gray-600">{emergency.id}</p>
                {emergency.location && (
                  <p className="text-xs text-gray-500 mt-1">{emergency.location}</p>
                )}
              </div>
            ))
          )}
        </CardContent>
      </Card>

      {/* Timeline Display */}
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Emergency Timeline</span>
            {selectedEmergency && (
              <Badge variant="outline">{selectedEmergency.id}</Badge>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {!selectedEmergency ? (
            <div className="text-center py-12 text-gray-500">
              <Clock className="h-12 w-12 mx-auto mb-4 text-gray-400" />
              <p className="text-lg font-medium">Select an emergency</p>
              <p className="text-sm">View detailed timeline and events</p>
            </div>
          ) : loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
              <p className="text-sm text-gray-600 mt-4">Loading timeline...</p>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Emergency Details */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-bold text-lg mb-2">{selectedEmergency.category}</h3>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <span className="text-gray-600">Status:</span>
                    <span className="font-medium ml-2">{selectedEmergency.status}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Priority:</span>
                    <span className="font-medium ml-2">{selectedEmergency.priority}</span>
                  </div>
                  {selectedEmergency.location && (
                    <div className="col-span-2">
                      <span className="text-gray-600">Location:</span>
                      <span className="font-medium ml-2">{selectedEmergency.location}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Timeline Events */}
              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200"></div>
                <div className="space-y-4">
                  {timelineEvents.length === 0 ? (
                    <div className="text-center py-8 text-gray-500 text-sm">
                      No timeline events available
                    </div>
                  ) : (
                    timelineEvents.map((event, index) => (
                      <div key={index} className="relative pl-10" data-testid={`timeline-event-${index}`}>
                        <div className="absolute left-2 top-1 bg-white p-1 rounded-full border-2 border-gray-200">
                          {getEventIcon(event.eventType)}
                        </div>
                        <div className="bg-white p-3 rounded-lg border border-gray-200">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium text-sm capitalize">{event.eventType}</span>
                            <span className="text-xs text-gray-500">
                              {formatTime(event.timestamp)}
                            </span>
                          </div>
                          {event.description && (
                            <p className="text-sm text-gray-700">{event.description}</p>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Report Button */}
              <div className="pt-4 border-t">
                <Button
                  className="w-full"
                  onClick={async () => {
                    try {
                      const response = await axios.get(`${BACKEND_URL}/api/report/${selectedEmergency.id}`);
                      console.log('Report:', response.data);
                      // Handle report display/download
                    } catch (error) {
                      console.error('Error generating report:', error);
                    }
                  }}
                  data-testid="generate-report-btn"
                >
                  Generate Full Report
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default TimelinePanel;