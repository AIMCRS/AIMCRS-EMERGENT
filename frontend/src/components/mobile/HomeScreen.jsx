import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { User, LogOut, AlertCircle, Navigation, Users, Activity } from 'lucide-react';
import { toast } from 'sonner';

const HomeScreen = ({ user, onLogout, onToggleCorridor, activeEmergency, onViewEmergency }) => {
  const [incomingEmergency, setIncomingEmergency] = useState(null);

  // Simulate incoming emergency in demo mode
  useEffect(() => {
    if (!activeEmergency) {
      const timer = setTimeout(() => {
        setIncomingEmergency({
          id: 'EMG-' + Date.now(),
          category: 'Cardiac Emergency',
          priority: 'critical',
          patientName: 'Rajesh Kumar',
          patientAge: 55,
          location: 'Andheri West, Mumbai',
          pickupLat: 19.1353,
          pickupLng: 72.8267,
          hospital: 'Lilavati Hospital',
          distance: '3.2 km',
          eta: '8 min'
        });
        toast.info('New emergency assignment!');
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [activeEmergency]);

  return (
    <div className="min-h-screen bg-gray-50" data-testid="home-screen">
      {/* Header */}
      <div className="bg-blue-600 text-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white text-blue-600 rounded-full p-2">
              <User className="h-6 w-6" />
            </div>
            <div>
              <h2 className="font-bold text-lg" data-testid="user-name">{user.name}</h2>
              <p className="text-sm opacity-90">{user.id} • {user.role}</p>
            </div>
          </div>
          <Button
            size="sm"
            variant="ghost"
            onClick={onLogout}
            className="text-white hover:bg-blue-700"
            data-testid="logout-btn"
          >
            <LogOut className="h-5 w-5" />
          </Button>
        </div>

        {/* Status Badge */}
        <div className="mt-4">
          {activeEmergency ? (
            <Badge className="bg-red-600 text-white">
              <Activity className="h-3 w-3 mr-1" />
              ON DUTY - Active Emergency
            </Badge>
          ) : (
            <Badge className="bg-green-600 text-white">
              <Navigation className="h-3 w-3 mr-1" />
              AVAILABLE
            </Badge>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="p-4 space-y-4">
        {/* Corridor Rider Toggle */}
        {user.role !== 'rider' && (
          <Card className="border-green-500 border-2" data-testid="corridor-toggle-card">
            <CardContent className="pt-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Users className="h-8 w-8 text-green-600" />
                  <div>
                    <h3 className="font-bold">Corridor Rider Mode</h3>
                    <p className="text-xs text-gray-600">Act as traffic coordinator</p>
                  </div>
                </div>
                <Button
                  onClick={onToggleCorridor}
                  variant="outline"
                  className="border-green-600 text-green-600 hover:bg-green-50"
                  data-testid="activate-corridor-btn"
                >
                  Activate
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Active Emergency */}
        {activeEmergency && (
          <Card className="border-red-500 border-2" data-testid="active-emergency-card">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-red-600">
                <AlertCircle className="h-5 w-5" />
                Active Emergency
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <h3 className="font-bold text-lg">{activeEmergency.category}</h3>
                <p className="text-sm text-gray-600">{activeEmergency.patientName}, {activeEmergency.patientAge}y</p>
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <p className="text-gray-600">Location</p>
                  <p className="font-medium">{activeEmergency.location}</p>
                </div>
                <div>
                  <p className="text-gray-600">Hospital</p>
                  <p className="font-medium">{activeEmergency.hospital}</p>
                </div>
              </div>
              <Button
                onClick={onViewEmergency}
                className="w-full bg-red-600 hover:bg-red-700"
                data-testid="view-emergency-btn"
              >
                View Details
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Incoming Emergency */}
        {!activeEmergency && incomingEmergency && (
          <Card className="border-orange-500 border-2 animate-pulse" data-testid="incoming-emergency-card">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-orange-600">
                <AlertCircle className="h-5 w-5" />
                New Emergency Assignment
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <Badge className="bg-red-600 mb-2">{incomingEmergency.priority}</Badge>
                <h3 className="font-bold text-lg">{incomingEmergency.category}</h3>
                <p className="text-sm text-gray-600">{incomingEmergency.patientName}, {incomingEmergency.patientAge}y</p>
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm bg-gray-50 p-2 rounded">
                <div>
                  <p className="text-gray-600">Pickup</p>
                  <p className="font-medium">{incomingEmergency.location}</p>
                </div>
                <div>
                  <p className="text-gray-600">Distance</p>
                  <p className="font-medium">{incomingEmergency.distance}</p>
                </div>
                <div>
                  <p className="text-gray-600">Hospital</p>
                  <p className="font-medium">{incomingEmergency.hospital}</p>
                </div>
                <div>
                  <p className="text-gray-600">ETA</p>
                  <p className="font-medium">{incomingEmergency.eta}</p>
                </div>
              </div>
              <Button
                onClick={onViewEmergency}
                className="w-full bg-orange-600 hover:bg-orange-700"
                data-testid="view-incoming-btn"
              >
                View Emergency
              </Button>
            </CardContent>
          </Card>
        )}

        {/* No Active Emergency */}
        {!activeEmergency && !incomingEmergency && (
          <Card data-testid="no-emergency-card">
            <CardContent className="py-12 text-center">
              <Navigation className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="font-bold text-lg text-gray-700">Ready for Dispatch</h3>
              <p className="text-sm text-gray-600 mt-2">Waiting for emergency assignment...</p>
              <div className="mt-4">
                <div className="inline-block animate-pulse bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium">
                  GPS Tracking Active
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4">
          <Card>
            <CardContent className="pt-4 text-center">
              <p className="text-2xl font-bold text-blue-600">12</p>
              <p className="text-xs text-gray-600">Trips Today</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4 text-center">
              <p className="text-2xl font-bold text-green-600">8.5h</p>
              <p className="text-xs text-gray-600">Shift Time</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;