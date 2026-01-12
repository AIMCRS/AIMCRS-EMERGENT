import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, Navigation, AlertTriangle, CheckCircle, XCircle, Clock, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

const CorridorRiderMode = ({ user, onExit, currentLocation }) => {
  const [assignment, setAssignment] = useState(null);
  const [status, setStatus] = useState('waiting'); // waiting, assigned, active

  // Simulate emergency assignment
  useEffect(() => {
    const timer = setTimeout(() => {
      setAssignment({
        emergencyId: 'EMG-' + Date.now(),
        ambulanceId: 'AMB-001',
        ambulanceETA: '5 min',
        junction: 'Andheri Signal, SV Road',
        instructions: 'Clear lane for approaching ambulance. Coordinate with traffic police if needed.',
        patientCategory: 'Cardiac Emergency',
        priority: 'critical'
      });
      setStatus('assigned');
      toast.info('New corridor assignment received!');
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handlePathClear = () => {
    toast.success('Path clear status sent to control room');
    // TODO: Send to backend when integrated
  };

  const handleObstruction = () => {
    toast.warning('Obstruction reported to control room');
    // TODO: Send to backend when integrated
  };

  const handleActivate = () => {
    setStatus('active');
    toast.success('Corridor rider activated at junction');
  };

  const handleComplete = () => {
    toast.success('Assignment completed');
    setAssignment(null);
    setStatus('waiting');
  };

  return (
    <div className="min-h-screen bg-gray-50" data-testid="corridor-rider-mode">
      {/* Header */}
      <div className="bg-green-600 text-white p-4">
        <div className="flex items-center gap-3 mb-2">
          <Button
            size="sm"
            variant="ghost"
            onClick={onExit}
            className="text-white hover:bg-green-700 -ml-2"
            data-testid="corridor-exit-btn"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-bold">Corridor Rider Mode</h1>
        </div>
        <p className="text-sm opacity-90">Manual Traffic Coordination</p>
        <div className="mt-3">
          <Badge className={status === 'active' ? 'bg-red-600' : status === 'assigned' ? 'bg-orange-600' : 'bg-white text-green-600'}>
            {status === 'active' ? '🚨 ACTIVE' : status === 'assigned' ? '📍 ASSIGNED' : '✅ READY'}
          </Badge>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Current Location */}
        <Card data-testid="location-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <MapPin className="h-5 w-5 text-blue-600" />
              Your Location
            </CardTitle>
          </CardHeader>
          <CardContent>
            {currentLocation ? (
              <div className="space-y-2 text-sm">
                <div className="bg-blue-50 p-3 rounded">
                  <p className="text-gray-600 mb-1">GPS Coordinates</p>
                  <p className="font-mono text-xs">
                    Lat: {currentLocation.lat.toFixed(6)}
                  </p>
                  <p className="font-mono text-xs">
                    Lng: {currentLocation.lng.toFixed(6)}
                  </p>
                </div>
                <div className="text-xs text-green-600 text-center">
                  📡 Location tracking active
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-600">Acquiring GPS location...</p>
            )}
          </CardContent>
        </Card>

        {/* Assignment Details */}
        {assignment ? (
          <>
            <Card className="border-orange-500 border-2" data-testid="assignment-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Navigation className="h-5 w-5 text-orange-600" />
                  Emergency Assignment
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <Badge className="bg-red-600 mb-2">{assignment.priority}</Badge>
                  <h3 className="font-bold text-lg">{assignment.patientCategory}</h3>
                  <p className="text-sm text-gray-600">Emergency ID: {assignment.emergencyId}</p>
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="bg-gray-50 p-2 rounded">
                    <p className="text-xs text-gray-600">Ambulance</p>
                    <p className="font-medium">{assignment.ambulanceId}</p>
                  </div>
                  <div className="bg-blue-50 p-2 rounded">
                    <p className="text-xs text-gray-600">ETA</p>
                    <p className="font-bold text-blue-600">{assignment.ambulanceETA}</p>
                  </div>
                </div>
                <div className="bg-green-50 p-3 rounded border border-green-300">
                  <p className="text-xs font-medium text-green-800 mb-1">📍 Your Junction</p>
                  <p className="font-medium">{assignment.junction}</p>
                </div>
              </CardContent>
            </Card>

            {/* Instructions */}
            <Card className="bg-yellow-50 border-yellow-300" data-testid="instructions-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Instructions</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-800">{assignment.instructions}</p>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="space-y-3">
              {status === 'assigned' && (
                <Button
                  onClick={handleActivate}
                  className="w-full h-14 bg-green-600 hover:bg-green-700"
                  data-testid="activate-position-btn"
                >
                  <CheckCircle className="h-6 w-6 mr-2" />
                  Activate Position at Junction
                </Button>
              )}

              {status === 'active' && (
                <>
                  <Button
                    onClick={handlePathClear}
                    className="w-full h-14 bg-green-600 hover:bg-green-700"
                    data-testid="path-clear-btn"
                  >
                    <CheckCircle className="h-6 w-6 mr-2" />
                    Path Clear
                  </Button>
                  <Button
                    onClick={handleObstruction}
                    variant="outline"
                    className="w-full h-14 border-2 border-red-600 text-red-600 hover:bg-red-50"
                    data-testid="obstruction-btn"
                  >
                    <XCircle className="h-6 w-6 mr-2" />
                    Obstruction Detected
                  </Button>
                  <Button
                    onClick={handleComplete}
                    variant="outline"
                    className="w-full h-12"
                    data-testid="complete-assignment-btn"
                  >
                    Complete Assignment
                  </Button>
                </>
              )}
            </div>

            {/* ETA Countdown */}
            {status === 'active' && (
              <Card className="bg-blue-50 border-blue-300">
                <CardContent className="pt-4 text-center">
                  <Clock className="h-12 w-12 text-blue-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Ambulance arriving in</p>
                  <p className="text-3xl font-bold text-blue-600">{assignment.ambulanceETA}</p>
                  <p className="text-xs text-gray-600 mt-2 animate-pulse">Stay alert and ready</p>
                </CardContent>
              </Card>
            )}
          </>
        ) : (
          // Waiting for Assignment
          <Card data-testid="waiting-card">
            <CardContent className="py-12 text-center">
              <Navigation className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="font-bold text-lg text-gray-700">Waiting for Assignment</h3>
              <p className="text-sm text-gray-600 mt-2">
                You'll be notified when a critical emergency needs corridor support
              </p>
              <div className="mt-6">
                <div className="inline-block animate-pulse bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium">
                  GPS Active • Ready for Dispatch
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Info Card */}
        <Card className="bg-gray-50" data-testid="info-card">
          <CardContent className="pt-4">
            <h4 className="font-bold text-sm mb-2">Role Description</h4>
            <ul className="text-xs text-gray-700 space-y-1">
              <li>• Act as human traffic signal at assigned junction</li>
              <li>• Clear traffic path for incoming ambulance</li>
              <li>• Coordinate with local traffic police if available</li>
              <li>• Report any obstructions immediately</li>
              <li>• Guide ambulance through the junction safely</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CorridorRiderMode;
