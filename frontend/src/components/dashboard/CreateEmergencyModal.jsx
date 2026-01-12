import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';

const CreateEmergencyModal = ({ open, onClose, onCreate, simulationMode }) => {
  const [formData, setFormData] = useState({
    category: '',
    priority: '',
    patientName: '',
    patientAge: '',
    patientPhone: '',
    pickupAddress: '',
    pickupLat: '',
    pickupLng: '',
    medicalHistory: '',
    allergies: '',
    insurance: '',
    specialInstructions: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onCreate(formData);
    // Reset form
    setFormData({
      category: '',
      priority: '',
      patientName: '',
      patientAge: '',
      patientPhone: '',
      pickupAddress: '',
      pickupLat: '',
      pickupLng: '',
      medicalHistory: '',
      allergies: '',
      insurance: '',
      specialInstructions: '',
    });
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Auto-fill demo data in simulation mode
  const fillDemoData = () => {
    setFormData({
      category: 'cardiac',
      priority: 'critical',
      patientName: 'Rajesh Kumar',
      patientAge: '55',
      patientPhone: '+91-9876543210',
      pickupAddress: 'Andheri West, Mumbai',
      pickupLat: '19.1353',
      pickupLng: '72.8267',
      medicalHistory: 'History of hypertension',
      allergies: 'None',
      insurance: 'Star Health',
      specialInstructions: 'Patient experiencing chest pain',
    });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" data-testid="create-emergency-modal">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>Create New Emergency</span>
            {simulationMode && (
              <Badge variant="outline" className="bg-yellow-50 text-yellow-700">
                DEMO MODE
              </Badge>
            )}
          </DialogTitle>
          <DialogDescription>
            Fill in the emergency details. All fields marked with * are required.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {simulationMode && (
            <Button type="button" variant="outline" onClick={fillDemoData} className="w-full">
              Fill Demo Data
            </Button>
          )}

          {/* Emergency Category */}
          <div className="space-y-2">
            <Label htmlFor="category">Emergency Category *</Label>
            <Select value={formData.category} onValueChange={(value) => handleChange('category', value)}>
              <SelectTrigger data-testid="category-select">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="cardiac">Cardiac Emergency</SelectItem>
                <SelectItem value="stroke">Stroke</SelectItem>
                <SelectItem value="trauma">Trauma/Injury</SelectItem>
                <SelectItem value="accident">Road Accident</SelectItem>
                <SelectItem value="respiratory">Respiratory</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Priority */}
          <div className="space-y-2">
            <Label htmlFor="priority">Priority Level *</Label>
            <Select value={formData.priority} onValueChange={(value) => handleChange('priority', value)}>
              <SelectTrigger data-testid="priority-select">
                <SelectValue placeholder="Select priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="critical">Critical (Green Corridor)</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Patient Information */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="patientName">Patient Name *</Label>
              <Input
                id="patientName"
                value={formData.patientName}
                onChange={(e) => handleChange('patientName', e.target.value)}
                placeholder="Enter patient name"
                required
                data-testid="patient-name-input"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="patientAge">Age</Label>
              <Input
                id="patientAge"
                type="number"
                value={formData.patientAge}
                onChange={(e) => handleChange('patientAge', e.target.value)}
                placeholder="Enter age"
                data-testid="patient-age-input"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="patientPhone">Contact Number *</Label>
            <Input
              id="patientPhone"
              value={formData.patientPhone}
              onChange={(e) => handleChange('patientPhone', e.target.value)}
              placeholder="+91-XXXXXXXXXX"
              required
              data-testid="patient-phone-input"
            />
          </div>

          {/* Pickup Location */}
          <div className="space-y-2">
            <Label htmlFor="pickupAddress">Pickup Address *</Label>
            <Input
              id="pickupAddress"
              value={formData.pickupAddress}
              onChange={(e) => handleChange('pickupAddress', e.target.value)}
              placeholder="Enter full address"
              required
              data-testid="pickup-address-input"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="pickupLat">Latitude *</Label>
              <Input
                id="pickupLat"
                value={formData.pickupLat}
                onChange={(e) => handleChange('pickupLat', e.target.value)}
                placeholder="19.0760"
                required
                data-testid="pickup-lat-input"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="pickupLng">Longitude *</Label>
              <Input
                id="pickupLng"
                value={formData.pickupLng}
                onChange={(e) => handleChange('pickupLng', e.target.value)}
                placeholder="72.8777"
                required
                data-testid="pickup-lng-input"
              />
            </div>
          </div>

          {/* Medical Information */}
          <div className="space-y-2">
            <Label htmlFor="medicalHistory">Medical History</Label>
            <Textarea
              id="medicalHistory"
              value={formData.medicalHistory}
              onChange={(e) => handleChange('medicalHistory', e.target.value)}
              placeholder="Any relevant medical history"
              rows={2}
              data-testid="medical-history-input"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="allergies">Allergies</Label>
              <Input
                id="allergies"
                value={formData.allergies}
                onChange={(e) => handleChange('allergies', e.target.value)}
                placeholder="Known allergies"
                data-testid="allergies-input"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="insurance">Insurance</Label>
              <Input
                id="insurance"
                value={formData.insurance}
                onChange={(e) => handleChange('insurance', e.target.value)}
                placeholder="Insurance provider"
                data-testid="insurance-input"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="specialInstructions">Special Instructions</Label>
            <Textarea
              id="specialInstructions"
              value={formData.specialInstructions}
              onChange={(e) => handleChange('specialInstructions', e.target.value)}
              placeholder="Any special instructions for the crew"
              rows={2}
              data-testid="special-instructions-input"
            />
          </div>

          {/* Actions */}
          <div className="flex gap-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-red-600 hover:bg-red-700"
              disabled={!formData.category || !formData.priority || !formData.patientName || !formData.pickupAddress}
              data-testid="submit-emergency-btn"
            >
              Create Emergency
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CreateEmergencyModal;