import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, MapPin, User, Phone, Clock, CheckCircle, XCircle } from 'lucide-react';

const EmergencyJobScreen = ({ user, onAccept, onReject, onBack }) => {
  // Mock emergency data
  const emergency = {
    id: 'EMG-' + Date.now(),
    category: 'Cardiac Emergency',
    priority: 'critical',
    patientName: 'Rajesh Kumar',
    patientAge: 55,
    patientPhone: '+91-9876543210',
    location: 'Andheri West, Mumbai, Maharashtra',
    address: 'D.N. Nagar, Andheri West, Mumbai - 400053',
    pickupLat: 19.1353,
    pickupLng: 72.8267,
    hospital: 'Lilavati Hospital',
    hospitalAddress: 'A-791, Bandra Reclamation, Bandra West',
    distance: '3.2 km',
    eta: '8 min',
    medicalHistory: 'History of hypertension, diabetes',
    allergies: 'Penicillin',
    specialInstructions: 'Patient experiencing severe chest pain. Requires immediate cardiac care.',
    greenCorridor: true
  };

  return (
    <div className="min-h-screen bg-gray-50" data-testid="emergency-job-screen">
      {/* Header */}
      <div className="bg-red-600 text-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-6 w-6" />
            <h1 className="text-xl font-bold">Emergency Assignment</h1>
          </div>
          <Badge className="bg-white text-red-600">URGENT</Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-4">
        {/* Priority & Category */}
        <Card className="border-red-500 border-2">
          <CardContent className="pt-4">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h2 className="text-2xl font-bold">{emergency.category}</h2>
                <p className="text-sm text-gray-600">Emergency ID: {emergency.id}</p>
              </div>
              <Badge className="bg-red-600">{emergency.priority}</Badge>
            </div>
            {emergency.greenCorridor && (
              <div className="bg-green-50 p-2 rounded border border-green-300">
                <p className="text-sm font-medium text-green-700">🚦 Green Corridor Activated</p>
                <p className="text-xs text-green-600">Traffic priority enabled for this route</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Patient Information */}
        <Card data-testid="patient-info-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <User className="h-4 w-4" />
              Patient Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Name:</span>
              <span className="font-medium">{emergency.patientName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Age:</span>
              <span className="font-medium">{emergency.patientAge} years</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Contact:</span>
              <span className="font-medium flex items-center gap-1">
                <Phone className="h-3 w-3" />
                {emergency.patientPhone}
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Location Details */}
        <Card data-testid="location-info-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              Location Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div>
              <p className="text-gray-600 mb-1">Pickup Location</p>
              <p className="font-medium">{emergency.address}</p>
              <div className="flex gap-4 mt-2 text-xs text-gray-600">
                <span>📍 {emergency.pickupLat.toFixed(4)}, {emergency.pickupLng.toFixed(4)}</span>
              </div>
            </div>
            <div className="border-t pt-3">
              <p className="text-gray-600 mb-1">Destination Hospital</p>
              <p className="font-medium">{emergency.hospital}</p>
              <p className="text-xs text-gray-600 mt-1">{emergency.hospitalAddress}</p>
            </div>
            <div className="grid grid-cols-2 gap-2 bg-blue-50 p-2 rounded">
              <div>
                <p className="text-xs text-gray-600">Distance</p>
                <p className="font-bold text-blue-600">{emergency.distance}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600">ETA</p>
                <p className="font-bold text-blue-600">{emergency.eta}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Medical Information */}
        <Card data-testid="medical-info-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Medical Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div>
              <p className="text-gray-600 mb-1">Medical History</p>
              <p className="text-gray-800">{emergency.medicalHistory}</p>
            </div>
            <div>
              <p className="text-gray-600 mb-1">Allergies</p>
              <Badge variant="outline" className="text-red-600 border-red-300">{emergency.allergies}</Badge>
            </div>
            <div className="bg-yellow-50 p-3 rounded border border-yellow-300">
              <p className="text-xs font-medium text-yellow-800 mb-1">Special Instructions</p>
              <p className="text-sm text-yellow-900">{emergency.specialInstructions}</p>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3 pb-4">
          <Button
            variant="outline"
            onClick={onReject}
            className="h-14 border-2 border-red-600 text-red-600 hover:bg-red-50"
            data-testid="reject-emergency-btn"
          >
            <XCircle className="h-5 w-5 mr-2" />
            Reject
          </Button>
          <Button
            onClick={() => onAccept(emergency)}
            className="h-14 bg-green-600 hover:bg-green-700 text-white"
            data-testid="accept-emergency-btn"
          >
            <CheckCircle className="h-5 w-5 mr-2" />
            Accept
          </Button>
        </div>
      </div>
    </div>
  );
};

export default EmergencyJobScreen;