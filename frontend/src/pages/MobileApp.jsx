import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginScreen from '@/components/mobile/LoginScreen';
import HomeScreen from '@/components/mobile/HomeScreen';
import EmergencyJobScreen from '@/components/mobile/EmergencyJobScreen';
import MapScreen from '@/components/mobile/MapScreen';
import ChecklistScreen from '@/components/mobile/ChecklistScreen';
import UpdatesScreen from '@/components/mobile/UpdatesScreen';
import CloseEmergencyScreen from '@/components/mobile/CloseEmergencyScreen';
import CorridorRiderMode from '@/components/mobile/CorridorRiderMode';
import { Toaster } from '@/components/ui/sonner';

const MobileApp = () => {
  const [user, setUser] = useState(null);
  const [currentScreen, setCurrentScreen] = useState('login');
  const [activeEmergency, setActiveEmergency] = useState(null);
  const [isCorridorMode, setIsCorridorMode] = useState(false);
  const [gpsTracking, setGpsTracking] = useState(false);
  const [currentLocation, setCurrentLocation] = useState(null);

  // GPS Tracking - every 5 seconds
  useEffect(() => {
    if (gpsTracking && user) {
      const interval = setInterval(() => {
        // Simulate GPS update
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(
            (position) => {
              const location = {
                lat: position.coords.latitude,
                lng: position.coords.longitude,
                timestamp: new Date().toISOString()
              };
              setCurrentLocation(location);
              // TODO: Send to backend when integrated
              console.log('GPS Update:', location);
            },
            (error) => {
              console.error('GPS Error:', error);
              // Use mock location for demo
              setCurrentLocation({
                lat: 19.0760 + (Math.random() - 0.5) * 0.01,
                lng: 72.8777 + (Math.random() - 0.5) * 0.01,
                timestamp: new Date().toISOString()
              });
            }
          );
        }
      }, 5000);

      return () => clearInterval(interval);
    }
  }, [gpsTracking, user]);

  const handleLogin = (userData) => {
    setUser(userData);
    setCurrentScreen('home');
    setGpsTracking(true);
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentScreen('login');
    setActiveEmergency(null);
    setGpsTracking(false);
    setIsCorridorMode(false);
  };

  const handleAcceptEmergency = (emergency) => {
    setActiveEmergency(emergency);
    setCurrentScreen('checklist');
  };

  const handleChecklistComplete = () => {
    setCurrentScreen('map');
  };

  const handleCloseEmergency = () => {
    setActiveEmergency(null);
    setCurrentScreen('home');
  };

  const toggleCorridorMode = () => {
    setIsCorridorMode(!isCorridorMode);
    if (!isCorridorMode) {
      setCurrentScreen('corridor');
    } else {
      setCurrentScreen('home');
    }
  };

  // Render appropriate screen
  const renderScreen = () => {
    if (!user) {
      return <LoginScreen onLogin={handleLogin} />;
    }

    if (isCorridorMode) {
      return (
        <CorridorRiderMode
          user={user}
          onExit={() => {
            setIsCorridorMode(false);
            setCurrentScreen('home');
          }}
          currentLocation={currentLocation}
        />
      );
    }

    switch (currentScreen) {
      case 'home':
        return (
          <HomeScreen
            user={user}
            onLogout={handleLogout}
            onToggleCorridor={toggleCorridorMode}
            activeEmergency={activeEmergency}
            onViewEmergency={() => setCurrentScreen('emergency')}
          />
        );
      case 'emergency':
        return (
          <EmergencyJobScreen
            user={user}
            onAccept={handleAcceptEmergency}
            onReject={() => setCurrentScreen('home')}
            onBack={() => setCurrentScreen('home')}
          />
        );
      case 'checklist':
        return (
          <ChecklistScreen
            user={user}
            emergency={activeEmergency}
            onComplete={handleChecklistComplete}
            onBack={() => setCurrentScreen('home')}
          />
        );
      case 'map':
        return (
          <MapScreen
            user={user}
            emergency={activeEmergency}
            currentLocation={currentLocation}
            onNavigateToUpdates={() => setCurrentScreen('updates')}
            onClose={() => setCurrentScreen('close')}
            onBack={() => setCurrentScreen('home')}
          />
        );
      case 'updates':
        return (
          <UpdatesScreen
            user={user}
            emergency={activeEmergency}
            onBack={() => setCurrentScreen('map')}
          />
        );
      case 'close':
        return (
          <CloseEmergencyScreen
            user={user}
            emergency={activeEmergency}
            onComplete={handleCloseEmergency}
            onBack={() => setCurrentScreen('map')}
          />
        );
      default:
        return <HomeScreen user={user} onLogout={handleLogout} />;
    }
  };

  return (
    <div className="mobile-app min-h-screen bg-gray-50" data-testid="mobile-app">
      {renderScreen()}
      <Toaster />
    </div>
  );
};

export default MobileApp;