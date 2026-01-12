import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Ambulance, User, MapPin } from 'lucide-react';

const AssignAmbulanceModal = ({ open, onClose, onAssign, emergency, ambulances }) => {
  const [selectedAmbulance, setSelectedAmbulance] = useState('');
  const [selectedDriver, setSelectedDriver] = useState('');
  const [selectedParamedic, setSelectedParamedic] = useState('');
  const [activateGreenCorridor, setActivateGreenCorridor] = useState(emergency?.priority === 'critical');
  const [selectedHospital, setSelectedHospital] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onAssign(emergency.id, {
      ambulanceId: selectedAmbulance,
      driverId: selectedDriver,
      paramedicId: selectedParamedic,
      activateGreenCorridor,
      destinationHospital: selectedHospital,
    });
  };

  // Mock data for drivers and paramedics
  const drivers = [
    { id: 'DRV-001', name: 'Amit Sharma' },
    { id: 'DRV-002', name: 'Vikram Singh' },
    { id: 'DRV-003', name: 'Suresh Patel' },
  ];

  const paramedics = [
    { id: 'PMD-001', name: 'Dr. Priya Desai' },
    { id: 'PMD-002', name: 'Nurse Anjali Kumar' },
    { id: 'PMD-003', name: 'Dr. Rahul Mehta' },
  ];

  const hospitals = [
    { id: 'HSP-001', name: 'Lilavati Hospital', distance: '3.2 km' },
    { id: 'HSP-002', name: 'KEM Hospital', distance: '5.8 km' },
    { id: 'HSP-003', name: 'Bombay Hospital', distance: '4.5 km' },
  ];

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" data-testid="assign-ambulance-modal">
        <DialogHeader>
          <DialogTitle>Assign Ambulance & Crew</DialogTitle>
          <DialogDescription>
            Emergency: {emergency?.category} ({emergency?.priority} priority)
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Emergency Details */}
          <Card className="bg-gray-50">
            <CardContent className="pt-4">
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <span className="text-gray-600">Patient:</span>
                  <span className="font-medium ml-2">{emergency?.patientName || 'N/A'}</span>
                </div>
                <div>
                  <span className="text-gray-600">Location:</span>
                  <span className="font-medium ml-2">{emergency?.location || 'N/A'}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Select Ambulance */}
          <div className="space-y-2">
            <Label>Select Ambulance *</Label>
            {ambulances.length === 0 ? (
              <div className="text-sm text-red-600 bg-red-50 p-3 rounded">
                No ambulances available. Please check fleet status.
              </div>
            ) : (
              <div className="grid gap-2">
                {ambulances.map((ambulance) => (
                  <Card
                    key={ambulance.id}
                    className={`cursor-pointer transition-colors ${
                      selectedAmbulance === ambulance.id
                        ? 'border-blue-600 bg-blue-50'
                        : 'hover:border-gray-400'
                    }`}
                    onClick={() => setSelectedAmbulance(ambulance.id)}
                    data-testid={`ambulance-option-${ambulance.id}`}
                  >
                    <CardContent className="p-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Ambulance className="h-5 w-5 text-blue-600" />
                          <div>
                            <p className="font-medium">{ambulance.registration}</p>
                            <p className="text-xs text-gray-600">{ambulance.equipmentLevel} - {ambulance.provider}</p>
                          </div>
                        </div>
                        <Badge className="bg-green-600">Available</Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Select Driver */}
          <div className="space-y-2">
            <Label htmlFor="driver">Assign Driver *</Label>
            <Select value={selectedDriver} onValueChange={setSelectedDriver}>
              <SelectTrigger data-testid="driver-select">
                <SelectValue placeholder="Select driver" />
              </SelectTrigger>
              <SelectContent>
                {drivers.map((driver) => (
                  <SelectItem key={driver.id} value={driver.id}>
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4" />
                      {driver.name} ({driver.id})
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Select Paramedic */}
          <div className="space-y-2">
            <Label htmlFor="paramedic">Assign Paramedic</Label>
            <Select value={selectedParamedic} onValueChange={setSelectedParamedic}>
              <SelectTrigger data-testid="paramedic-select">
                <SelectValue placeholder="Select paramedic (optional)" />
              </SelectTrigger>
              <SelectContent>
                {paramedics.map((paramedic) => (
                  <SelectItem key={paramedic.id} value={paramedic.id}>
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4" />
                      {paramedic.name} ({paramedic.id})
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Select Hospital */}
          <div className="space-y-2">
            <Label htmlFor="hospital">Destination Hospital *</Label>
            <Select value={selectedHospital} onValueChange={setSelectedHospital}>
              <SelectTrigger data-testid="hospital-select">
                <SelectValue placeholder="Select hospital" />
              </SelectTrigger>
              <SelectContent>
                {hospitals.map((hospital) => (
                  <SelectItem key={hospital.id} value={hospital.id}>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      {hospital.name} - {hospital.distance}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Green Corridor Activation */}
          {emergency?.priority === 'critical' && (
            <div className="flex items-center space-x-2 p-3 bg-green-50 rounded-lg border border-green-200">
              <Checkbox
                id="greenCorridor"
                checked={activateGreenCorridor}
                onCheckedChange={setActivateGreenCorridor}
                data-testid="green-corridor-checkbox"
              />
              <label
                htmlFor="greenCorridor"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                Activate Green Corridor (Traffic Priority)
              </label>
            </div>
          )}

          {activateGreenCorridor && (
            <div className="bg-yellow-50 p-3 rounded text-sm text-yellow-800 border border-yellow-200">
              <p className="font-medium">🚨 Green Corridor Activated</p>
              <p className="text-xs mt-1">
                Manual corridor riders will be notified. Hospital pre-alert will be sent.
              </p>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-blue-600 hover:bg-blue-700"
              disabled={!selectedAmbulance || !selectedDriver || !selectedHospital}
              data-testid="confirm-assign-btn"
            >
              Assign & Dispatch
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AssignAmbulanceModal;