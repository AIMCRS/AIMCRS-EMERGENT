import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Ambulance, User, Users } from 'lucide-react';

const LoginScreen = ({ onLogin }) => {
  const [userId, setUserId] = useState('');
  const [selectedRole, setSelectedRole] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (userId && selectedRole) {
      onLogin({
        id: userId,
        role: selectedRole,
        name: userId === 'DRV-001' ? 'Amit Sharma' : userId === 'PMD-001' ? 'Dr. Priya Desai' : 'User',
        phone: '+91-9876543210'
      });
    }
  };

  const quickLogin = (role, id) => {
    setUserId(id);
    setSelectedRole(role);
    setTimeout(() => {
      onLogin({
        id: id,
        role: role,
        name: role === 'driver' ? 'Amit Sharma' : role === 'paramedic' ? 'Dr. Priya Desai' : 'Corridor Rider',
        phone: '+91-9876543210'
      });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center p-4" data-testid="login-screen">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <Ambulance className="h-16 w-16 text-blue-600" />
          </div>
          <CardTitle className="text-2xl">AIMCRS Mobile</CardTitle>
          <p className="text-sm text-gray-600 mt-2">Emergency Response System</p>
          <Badge variant="outline" className="mt-2 bg-yellow-50 text-yellow-700 border-yellow-300">
            DEMO MODE
          </Badge>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="userId">User ID</Label>
              <Input
                id="userId"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                placeholder="Enter your ID (e.g., DRV-001)"
                required
                data-testid="user-id-input"
              />
            </div>

            <div className="space-y-2">
              <Label>Select Role</Label>
              <div className="grid grid-cols-3 gap-2">
                <Button
                  type="button"
                  variant={selectedRole === 'driver' ? 'default' : 'outline'}
                  onClick={() => setSelectedRole('driver')}
                  className="flex flex-col h-20"
                  data-testid="role-driver"
                >
                  <User className="h-6 w-6 mb-1" />
                  <span className="text-xs">Driver</span>
                </Button>
                <Button
                  type="button"
                  variant={selectedRole === 'paramedic' ? 'default' : 'outline'}
                  onClick={() => setSelectedRole('paramedic')}
                  className="flex flex-col h-20"
                  data-testid="role-paramedic"
                >
                  <User className="h-6 w-6 mb-1" />
                  <span className="text-xs">Paramedic</span>
                </Button>
                <Button
                  type="button"
                  variant={selectedRole === 'rider' ? 'default' : 'outline'}
                  onClick={() => setSelectedRole('rider')}
                  className="flex flex-col h-20"
                  data-testid="role-rider"
                >
                  <Users className="h-6 w-6 mb-1" />
                  <span className="text-xs">Rider</span>
                </Button>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full"
              disabled={!userId || !selectedRole}
              data-testid="login-submit-btn"
            >
              Login
            </Button>
          </form>

          <div className="border-t pt-4">
            <p className="text-xs text-gray-600 mb-2 text-center">Quick Login (Demo)</p>
            <div className="space-y-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => quickLogin('driver', 'DRV-001')}
                className="w-full"
                data-testid="quick-login-driver"
              >
                Login as Driver (DRV-001)
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => quickLogin('paramedic', 'PMD-001')}
                className="w-full"
                data-testid="quick-login-paramedic"
              >
                Login as Paramedic (PMD-001)
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => quickLogin('rider', 'RDR-001')}
                className="w-full"
                data-testid="quick-login-rider"
              >
                Login as Corridor Rider (RDR-001)
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default LoginScreen;