import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';
import axios from 'axios';
import LiveEmergencyPanel from '@/components/dashboard/LiveEmergencyPanel';
import AmbulanceStatusGrid from '@/components/dashboard/AmbulanceStatusGrid';
import CorridorRiderPanel from '@/components/dashboard/CorridorRiderPanel';
import MapView from '@/components/dashboard/MapView';
import CreateEmergencyModal from '@/components/dashboard/CreateEmergencyModal';
import AssignAmbulanceModal from '@/components/dashboard/AssignAmbulanceModal';
import TimelinePanel from '@/components/dashboard/TimelinePanel';
import { AlertCircle, Ambulance, Users, Activity, MapPin } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const ControlDashboard = () => {
  const [simulationMode, setSimulationMode] = useState(false);
  const [emergencies, setEmergencies] = useState([]);
  const [ambulances, setAmbulances] = useState([]);
  const [corridorRiders, setCorridorRiders] = useState([]);
  const [selectedEmergency, setSelectedEmergency] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [stats, setStats] = useState({
    activeEmergencies: 0,
    availableAmbulances: 0,
    activeRiders: 0,
    avgResponseTime: 0
  });

  // Fetch dashboard data every 5 seconds
  useEffect(() => {
    fetchDashboardData();
    const interval = setInterval(fetchDashboardData, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await axios.get(`${BACKEND_URL}/api/dashboard/live`);
      if (response.data.success) {
        setEmergencies(response.data.emergencies || []);
        setAmbulances(response.data.ambulances || []);
        setCorridorRiders(response.data.corridorRiders || []);
        setStats(response.data.stats || stats);
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      // Don't show error toast on every poll failure
    }
  };

  const handleCreateEmergency = async (emergencyData) => {
    try {
      const response = await axios.post(`${BACKEND_URL}/api/emergency/create`, {
        ...emergencyData,
        simulationMode
      });
      if (response.data.success) {
        toast.success('Emergency created successfully');
        setShowCreateModal(false);
        fetchDashboardData();
      }
    } catch (error) {
      toast.error('Failed to create emergency');
      console.error(error);
    }
  };

  const handleAssignAmbulance = async (emergencyId, assignmentData) => {
    try {
      const response = await axios.post(`${BACKEND_URL}/api/emergency/assign`, {
        emergencyId,
        ...assignmentData
      });
      if (response.data.success) {
        toast.success('Ambulance assigned successfully');
        setShowAssignModal(false);
        setSelectedEmergency(null);
        fetchDashboardData();
      }
    } catch (error) {
      toast.error('Failed to assign ambulance');
      console.error(error);
    }
  };

  const handleHospitalPreAlert = async (emergencyId) => {
    try {
      // Mock hospital pre-alert
      toast.success('Hospital pre-alert sent (MOCK)');
      await axios.post(`${BACKEND_URL}/api/hospital/prealert`, {
        emergencyId,
        mock: true
      });
    } catch (error) {
      console.error('Pre-alert error:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900" data-testid="dashboard-title">AIMCRS Control Dashboard</h1>
          <p className="text-gray-600 mt-1">Emergency Response Orchestration System</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">Simulation Mode</span>
            <Switch
              checked={simulationMode}
              onCheckedChange={setSimulationMode}
              data-testid="simulation-mode-toggle"
            />
            {simulationMode && (
              <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-300">
                DEMO MODE
              </Badge>
            )}
          </div>
          <Button
            onClick={() => setShowCreateModal(true)}
            className="bg-red-600 hover:bg-red-700"
            data-testid="create-emergency-btn"
          >
            <AlertCircle className="mr-2 h-4 w-4" />
            Create Emergency
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card data-testid="stat-active-emergencies">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Active Emergencies</CardTitle>
            <AlertCircle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.activeEmergencies}</div>
            <p className="text-xs text-gray-600">Ongoing responses</p>
          </CardContent>
        </Card>

        <Card data-testid="stat-available-ambulances">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Available Ambulances</CardTitle>
            <Ambulance className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.availableAmbulances}</div>
            <p className="text-xs text-gray-600">Ready for dispatch</p>
          </CardContent>
        </Card>

        <Card data-testid="stat-active-riders">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Corridor Riders</CardTitle>
            <Users className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.activeRiders}</div>
            <p className="text-xs text-gray-600">Active on ground</p>
          </CardContent>
        </Card>

        <Card data-testid="stat-avg-response">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Avg Response Time</CardTitle>
            <Activity className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.avgResponseTime} min</div>
            <p className="text-xs text-gray-600">Last 24 hours</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="live" className="space-y-4">
        <TabsList>
          <TabsTrigger value="live" data-testid="tab-live">Live View</TabsTrigger>
          <TabsTrigger value="ambulances" data-testid="tab-ambulances">Ambulances</TabsTrigger>
          <TabsTrigger value="riders" data-testid="tab-riders">Corridor Riders</TabsTrigger>
          <TabsTrigger value="timeline" data-testid="tab-timeline">Timeline</TabsTrigger>
        </TabsList>

        <TabsContent value="live" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <LiveEmergencyPanel
              emergencies={emergencies}
              onAssign={(emergency) => {
                setSelectedEmergency(emergency);
                setShowAssignModal(true);
              }}
              onPreAlert={handleHospitalPreAlert}
              simulationMode={simulationMode}
            />
            <MapView
              emergencies={emergencies}
              ambulances={ambulances}
              corridorRiders={corridorRiders}
            />
          </div>
        </TabsContent>

        <TabsContent value="ambulances">
          <AmbulanceStatusGrid
            ambulances={ambulances}
            onRefresh={fetchDashboardData}
          />
        </TabsContent>

        <TabsContent value="riders">
          <CorridorRiderPanel
            corridorRiders={corridorRiders}
            emergencies={emergencies}
            onAssign={(riderId, emergencyId) => {
              // Handle corridor rider assignment
              toast.success('Corridor rider assigned');
            }}
          />
        </TabsContent>

        <TabsContent value="timeline">
          <TimelinePanel
            selectedEmergency={selectedEmergency}
            onSelectEmergency={setSelectedEmergency}
            emergencies={emergencies}
          />
        </TabsContent>
      </Tabs>

      {/* Modals */}
      {showCreateModal && (
        <CreateEmergencyModal
          open={showCreateModal}
          onClose={() => setShowCreateModal(false)}
          onCreate={handleCreateEmergency}
          simulationMode={simulationMode}
        />
      )}

      {showAssignModal && selectedEmergency && (
        <AssignAmbulanceModal
          open={showAssignModal}
          onClose={() => {
            setShowAssignModal(false);
            setSelectedEmergency(null);
          }}
          onAssign={handleAssignAmbulance}
          emergency={selectedEmergency}
          ambulances={ambulances.filter(a => a.status === 'available')}
        />
      )}
    </div>
  );
};

export default ControlDashboard;