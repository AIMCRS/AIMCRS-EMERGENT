import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, AlertCircle, Wrench, Battery, Droplet } from 'lucide-react';
import { toast } from 'sonner';

const ChecklistScreen = ({ user, emergency, onComplete, onBack }) => {
  const [checklist, setChecklist] = useState({
    // Vehicle Checks
    fuelLevel: false,
    tyreCondition: false,
    cleanlinessCheck: false,
    // Equipment Checks
    oxygenCylinder: false,
    defibrillator: false,
    firstAidKit: false,
    stretcher: false,
    medicalSupplies: false,
    // Communication Checks
    radioWorking: false,
    gpsWorking: false,
    phoneCharged: false
  });

  const handleCheckboxChange = (field) => {
    setChecklist(prev => ({ ...prev, [field]: !prev[field] }));
  };

  const isAllChecked = Object.values(checklist).every(val => val === true);
  const completedCount = Object.values(checklist).filter(val => val === true).length;
  const totalCount = Object.keys(checklist).length;

  const handleSubmit = () => {
    const missingItems = Object.entries(checklist)
      .filter(([key, value]) => !value)
      .map(([key]) => key.replace(/([A-Z])/g, ' $1').trim());
    
    if (missingItems.length > 0) {
      toast.warning(`Proceeding with ${missingItems.length} unchecked items. Monitor for maintenance.`);
      // Log missing items for maintenance tracking
      console.log('Missing checklist items:', missingItems);
    } else {
      toast.success('All checks complete! Starting journey...');
    }
    
    // Always allow to proceed - track missing items for maintenance
    onComplete();
  };

  return (
    <div className="min-h-screen bg-gray-50" data-testid="checklist-screen">
      {/* Header */}
      <div className="bg-blue-600 text-white p-4">
        <h1 className="text-xl font-bold">Pre-Departure Checklist</h1>
        <p className="text-sm opacity-90 mt-1">Emergency: {emergency?.category}</p>
        <div className="mt-3">
          <div className="flex items-center justify-between text-sm">
            <span>Progress</span>
            <span className="font-bold">{completedCount} / {totalCount}</span>
          </div>
          <div className="w-full bg-blue-500 rounded-full h-2 mt-2">
            <div
              className="bg-white h-2 rounded-full transition-all duration-300"
              style={{ width: `${(completedCount / totalCount) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Checklist Items */}
      <div className="p-4 space-y-4">
        {/* Vehicle Status */}
        <Card data-testid="vehicle-checks-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Droplet className="h-5 w-5 text-blue-600" />
              Vehicle Status
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center space-x-3">
              <Checkbox
                id="fuelLevel"
                checked={checklist.fuelLevel}
                onCheckedChange={() => handleCheckboxChange('fuelLevel')}
                data-testid="check-fuel"
              />
              <label htmlFor="fuelLevel" className="text-sm font-medium cursor-pointer">
                Fuel level sufficient (>50%)
              </label>
            </div>
            <div className="flex items-center space-x-3">
              <Checkbox
                id="tyreCondition"
                checked={checklist.tyreCondition}
                onCheckedChange={() => handleCheckboxChange('tyreCondition')}
                data-testid="check-tyre"
              />
              <label htmlFor="tyreCondition" className="text-sm font-medium cursor-pointer">
                Tyre condition good
              </label>
            </div>
            <div className="flex items-center space-x-3">
              <Checkbox
                id="cleanlinessCheck"
                checked={checklist.cleanlinessCheck}
                onCheckedChange={() => handleCheckboxChange('cleanlinessCheck')}
                data-testid="check-cleanliness"
              />
              <label htmlFor="cleanlinessCheck" className="text-sm font-medium cursor-pointer">
                Ambulance cleaned and sanitized
              </label>
            </div>
          </CardContent>
        </Card>

        {/* Equipment Status */}
        <Card data-testid="equipment-checks-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Wrench className="h-5 w-5 text-orange-600" />
              Medical Equipment
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center space-x-3">
              <Checkbox
                id="oxygenCylinder"
                checked={checklist.oxygenCylinder}
                onCheckedChange={() => handleCheckboxChange('oxygenCylinder')}
                data-testid="check-oxygen"
              />
              <label htmlFor="oxygenCylinder" className="text-sm font-medium cursor-pointer">
                Oxygen cylinder (full)
              </label>
            </div>
            <div className="flex items-center space-x-3">
              <Checkbox
                id="defibrillator"
                checked={checklist.defibrillator}
                onCheckedChange={() => handleCheckboxChange('defibrillator')}
                data-testid="check-defibrillator"
              />
              <label htmlFor="defibrillator" className="text-sm font-medium cursor-pointer">
                Defibrillator (working & charged)
              </label>
            </div>
            <div className="flex items-center space-x-3">
              <Checkbox
                id="firstAidKit"
                checked={checklist.firstAidKit}
                onCheckedChange={() => handleCheckboxChange('firstAidKit')}
                data-testid="check-firstaid"
              />
              <label htmlFor="firstAidKit" className="text-sm font-medium cursor-pointer">
                First aid kit (complete)
              </label>
            </div>
            <div className="flex items-center space-x-3">
              <Checkbox
                id="stretcher"
                checked={checklist.stretcher}
                onCheckedChange={() => handleCheckboxChange('stretcher')}
                data-testid="check-stretcher"
              />
              <label htmlFor="stretcher" className="text-sm font-medium cursor-pointer">
                Stretcher (clean & functional)
              </label>
            </div>
            <div className="flex items-center space-x-3">
              <Checkbox
                id="medicalSupplies"
                checked={checklist.medicalSupplies}
                onCheckedChange={() => handleCheckboxChange('medicalSupplies')}
                data-testid="check-supplies"
              />
              <label htmlFor="medicalSupplies" className="text-sm font-medium cursor-pointer">
                Medical supplies (IV, bandages, etc.)
              </label>
            </div>
          </CardContent>
        </Card>

        {/* Communication Status */}
        <Card data-testid="communication-checks-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Battery className="h-5 w-5 text-green-600" />
              Communication & Navigation
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center space-x-3">
              <Checkbox
                id="radioWorking"
                checked={checklist.radioWorking}
                onCheckedChange={() => handleCheckboxChange('radioWorking')}
                data-testid="check-radio"
              />
              <label htmlFor="radioWorking" className="text-sm font-medium cursor-pointer">
                Radio communication working
              </label>
            </div>
            <div className="flex items-center space-x-3">
              <Checkbox
                id="gpsWorking"
                checked={checklist.gpsWorking}
                onCheckedChange={() => handleCheckboxChange('gpsWorking')}
                data-testid="check-gps"
              />
              <label htmlFor="gpsWorking" className="text-sm font-medium cursor-pointer">
                GPS navigation active
              </label>
            </div>
            <div className="flex items-center space-x-3">
              <Checkbox
                id="phoneCharged"
                checked={checklist.phoneCharged}
                onCheckedChange={() => handleCheckboxChange('phoneCharged')}
                data-testid="check-phone"
              />
              <label htmlFor="phoneCharged" className="text-sm font-medium cursor-pointer">
                Mobile phone charged (>80%)
              </label>
            </div>
          </CardContent>
        </Card>

        {/* Status Message */}
        {!isAllChecked && (
          <div className="bg-orange-50 p-4 rounded-lg border border-orange-300">
            <div className="flex items-start gap-2">
              <AlertCircle className="h-5 w-5 text-orange-600 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-orange-800">
                  {completedCount}/{totalCount} Items Checked
                </p>
                <p className="text-xs text-orange-700 mt-1">
                  You can proceed. Unchecked items will be flagged for maintenance monitoring.
                </p>
              </div>
            </div>
          </div>
        )}

        {isAllChecked && (
          <div className="bg-green-50 p-4 rounded-lg border border-green-300">
            <div className="flex items-start gap-2">
              <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-green-800">All Systems Ready!</p>
                <p className="text-xs text-green-700 mt-1">
                  Full checklist complete. Ambulance in optimal condition.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3 pb-4">
          <Button
            variant="outline"
            onClick={onBack}
            className="h-12"
            data-testid="checklist-back-btn"
          >
            Back
          </Button>
          <Button
            onClick={handleSubmit}
            className={`h-12 ${isAllChecked ? 'bg-green-600 hover:bg-green-700' : 'bg-orange-600 hover:bg-orange-700'}`}
            data-testid="checklist-complete-btn"
          >
            <CheckCircle className="h-5 w-5 mr-2" />
            {isAllChecked ? 'Start Journey' : `Proceed (${completedCount}/${totalCount})`}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ChecklistScreen;