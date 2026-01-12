import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, Clock, Car, Heart, MessageSquare, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

const UpdatesScreen = ({ user, emergency, onBack }) => {
  const [customNote, setCustomNote] = useState('');
  const [updates, setUpdates] = useState([]);

  const quickUpdates = [
    { id: 'traffic', label: 'Traffic Blocked', icon: Car, color: 'bg-red-600', description: 'Heavy traffic causing delay' },
    { id: 'delay', label: 'Delay Expected', icon: Clock, color: 'bg-orange-600', description: 'Expected delay in arrival' },
    { id: 'critical', label: 'Patient Critical', icon: Heart, color: 'bg-red-700', description: 'Patient condition critical' },
    { id: 'reroute', label: 'Route Changed', icon: AlertTriangle, color: 'bg-yellow-600', description: 'Taking alternate route' },
  ];

  const handleQuickUpdate = (update) => {
    const newUpdate = {
      type: update.id,
      label: update.label,
      description: update.description,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    };
    setUpdates(prev => [newUpdate, ...prev]);
    toast.success(`Update sent: ${update.label}`);
    // TODO: Send to backend when integrated
  };

  const handleCustomNote = () => {
    if (customNote.trim()) {
      const newUpdate = {
        type: 'note',
        label: 'Custom Note',
        description: customNote,
        timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
      };
      setUpdates(prev => [newUpdate, ...prev]);
      toast.success('Note sent to control room');
      setCustomNote('');
      // TODO: Send to backend when integrated
    }
  };

  return (
    <div className="min-h-screen bg-gray-50" data-testid="updates-screen">
      {/* Header */}
      <div className="bg-blue-600 text-white p-4">
        <div className="flex items-center gap-3 mb-2">
          <Button
            size="sm"
            variant="ghost"
            onClick={onBack}
            className="text-white hover:bg-blue-700 -ml-2"
            data-testid="updates-back-btn"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-bold">Send Updates</h1>
        </div>
        <p className="text-sm opacity-90">Emergency: {emergency?.id}</p>
      </div>

      <div className="p-4 space-y-4">
        {/* Quick Update Buttons */}
        <Card data-testid="quick-updates-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Quick Updates</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {quickUpdates.map((update) => {
              const Icon = update.icon;
              return (
                <Button
                  key={update.id}
                  onClick={() => handleQuickUpdate(update)}
                  className={`w-full h-16 ${update.color} hover:opacity-90 text-white justify-start`}
                  data-testid={`quick-update-${update.id}`}
                >
                  <Icon className="h-6 w-6 mr-3" />
                  <div className="text-left">
                    <p className="font-bold">{update.label}</p>
                    <p className="text-xs opacity-90">{update.description}</p>
                  </div>
                </Button>
              );
            })}
          </CardContent>
        </Card>

        {/* Custom Note */}
        <Card data-testid="custom-note-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <MessageSquare className="h-5 w-5" />
              Custom Note
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Textarea
              value={customNote}
              onChange={(e) => setCustomNote(e.target.value)}
              placeholder="Type any additional information or notes..."
              rows={4}
              data-testid="custom-note-input"
            />
            <Button
              onClick={handleCustomNote}
              disabled={!customNote.trim()}
              className="w-full bg-blue-600 hover:bg-blue-700"
              data-testid="send-note-btn"
            >
              <MessageSquare className="h-5 w-5 mr-2" />
              Send Note
            </Button>
          </CardContent>
        </Card>

        {/* Update History */}
        <Card data-testid="update-history-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Update History</CardTitle>
          </CardHeader>
          <CardContent>
            {updates.length === 0 ? (
              <div className="text-center py-6 text-gray-500">
                <p className="text-sm">No updates sent yet</p>
              </div>
            ) : (
              <div className="space-y-3">
                {updates.map((update, index) => (
                  <div
                    key={index}
                    className="border-l-4 border-blue-600 pl-3 py-2 bg-gray-50 rounded-r"
                    data-testid={`update-item-${index}`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <Badge variant="outline">{update.label}</Badge>
                      <span className="text-xs text-gray-600">{update.timestamp}</span>
                    </div>
                    <p className="text-sm text-gray-700">{update.description}</p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Patient Vitals (Optional) */}
        <Card className="border-orange-300 border-2" data-testid="vitals-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Heart className="h-5 w-5 text-red-600" />
              Update Patient Vitals
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-gray-50 p-3 rounded">
                <p className="text-xs text-gray-600 mb-1">BP</p>
                <p className="text-lg font-bold">120/80</p>
              </div>
              <div className="bg-gray-50 p-3 rounded">
                <p className="text-xs text-gray-600 mb-1">Heart Rate</p>
                <p className="text-lg font-bold">72 bpm</p>
              </div>
              <div className="bg-gray-50 p-3 rounded">
                <p className="text-xs text-gray-600 mb-1">SpO2</p>
                <p className="text-lg font-bold">98%</p>
              </div>
            </div>
            <Button variant="outline" className="w-full mt-3" size="sm">
              Update Vitals
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default UpdatesScreen;