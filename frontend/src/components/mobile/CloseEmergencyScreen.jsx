import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CheckCircle, Clock, MapPin, User, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

const CloseEmergencyScreen = ({ user, emergency, onComplete, onBack }) => {
  const [formData, setFormData] = useState({
    arrivalTime: '',
    handoverNotes: '',
    patientCondition: '',
    hospitalContact: '',
    additionalNotes: ''
  });

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.arrivalTime && formData.handoverNotes) {
      toast.success('Emergency closed successfully!');
      // TODO: Send to backend when integrated
      setTimeout(() => {
        onComplete();
      }, 1000);
    } else {
      toast.error('Please fill in required fields');
    }
  };

  const calculateDuration = () => {
    // Mock calculation
    return '28 minutes';
  };

  return (
    <div className="min-h-screen bg-gray-50" data-testid="close-emergency-screen">
      {/* Header */}
      <div className="bg-green-600 text-white p-4">
        <div className="flex items-center gap-3 mb-2">
          <Button
            size="sm"
            variant="ghost"
            onClick={onBack}
            className="text-white hover:bg-green-700 -ml-2"
            data-testid="close-back-btn"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-bold">Close Emergency</h1>
        </div>
        <p className="text-sm opacity-90">Complete handover details</p>
      </div>

      <form onSubmit={handleSubmit} className="p-4 space-y-4">
        {/* Emergency Summary */}
        <Card className="bg-blue-50 border-blue-300" data-testid="emergency-summary-card">
          <CardContent className="pt-4">
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Emergency ID:</span>
                <span className="font-medium">{emergency?.id}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Patient:</span>
                <span className="font-medium">{emergency?.patientName}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Category:</span>
                <span className="font-medium">{emergency?.category}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Duration:</span>
                <span className="font-bold text-blue-600">{calculateDuration()}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Arrival Details */}
        <Card data-testid="arrival-details-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Arrival Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2">
              <Label htmlFor="arrivalTime">Hospital Arrival Time *</Label>
              <Input
                id="arrivalTime"
                type="time"
                value={formData.arrivalTime}
                onChange={(e) => handleChange('arrivalTime', e.target.value)}
                required
                data-testid="arrival-time-input"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="hospitalContact">Hospital Staff Contact</Label>
              <Input
                id="hospitalContact"
                value={formData.hospitalContact}
                onChange={(e) => handleChange('hospitalContact', e.target.value)}
                placeholder="Dr. Name / Nurse Name"
                data-testid="hospital-contact-input"
              />
            </div>
          </CardContent>
        </Card>

        {/* Patient Handover */}
        <Card data-testid="patient-handover-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <User className="h-5 w-5" />
              Patient Handover
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2">
              <Label htmlFor="patientCondition">Patient Condition on Arrival</Label>
              <Textarea
                id="patientCondition"
                value={formData.patientCondition}
                onChange={(e) => handleChange('patientCondition', e.target.value)}
                placeholder="Describe patient condition when handed over to hospital"
                rows={3}
                data-testid="patient-condition-input"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="handoverNotes">Handover Notes *</Label>
              <Textarea
                id="handoverNotes"
                value={formData.handoverNotes}
                onChange={(e) => handleChange('handoverNotes', e.target.value)}
                placeholder="Treatment provided, vitals, medications administered, etc."
                rows={4}
                required
                data-testid="handover-notes-input"
              />
            </div>
          </CardContent>
        </Card>

        {/* Additional Notes */}
        <Card data-testid="additional-notes-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Additional Notes</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              value={formData.additionalNotes}
              onChange={(e) => handleChange('additionalNotes', e.target.value)}
              placeholder="Any other relevant information (delays, complications, observations)"
              rows={3}
              data-testid="additional-notes-input"
            />
          </CardContent>
        </Card>

        {/* Time Saved Estimate (Simulation) */}
        <Card className="bg-green-50 border-green-300" data-testid="time-saved-card">
          <CardContent className="pt-4">
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-2">Estimated Time Saved with AIMCRS</p>
              <p className="text-4xl font-bold text-green-600">12 minutes</p>
              <p className="text-xs text-gray-600 mt-2">~35% faster than normal traffic</p>
            </div>
          </CardContent>
        </Card>

        {/* Submit Button */}
        <div className="pb-4">
          <Button
            type="submit"
            className="w-full h-14 bg-green-600 hover:bg-green-700 text-white"
            disabled={!formData.arrivalTime || !formData.handoverNotes}
            data-testid="submit-close-emergency-btn"
          >
            <CheckCircle className="h-6 w-6 mr-2" />
            Complete & Close Emergency
          </Button>
        </div>
      </form>
    </div>
  );
};

export default CloseEmergencyScreen;