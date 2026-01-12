import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Ambulance, Shield } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

const LoginPage = () => {
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    
    // Demo authentication - replace with real API call
    const demoUsers = {
      'admin': { role: 'admin', name: 'Admin User', type: 'dashboard' },
      'driver': { role: 'driver', name: 'Amit Sharma', id: 'DRV-001', type: 'mobile' },
      'paramedic': { role: 'paramedic', name: 'Dr. Priya Desai', id: 'PMD-001', type: 'mobile' },
      'rider': { role: 'rider', name: 'Corridor Rider', id: 'RDR-001', type: 'mobile' }
    };

    const user = demoUsers[credentials.username.toLowerCase()];
    
    if (user && credentials.password === 'demo123') {
      login(user);
      toast.success(`Welcome back, ${user.name}!`);
      
      // Redirect based on role
      if (user.type === 'dashboard') {
        navigate('/dashboard');
      } else {
        navigate('/mobile');
      }
    } else {
      toast.error('Invalid credentials. Try: admin/demo123 or driver/demo123');
    }
  };

  const quickLogin = (username) => {
    setCredentials({ username, password: 'demo123' });
    setTimeout(() => {
      const demoUsers = {
        'admin': { role: 'admin', name: 'Admin User', type: 'dashboard' },
        'driver': { role: 'driver', name: 'Amit Sharma', id: 'DRV-001', type: 'mobile' },
        'paramedic': { role: 'paramedic', name: 'Dr. Priya Desai', id: 'PMD-001', type: 'mobile' },
        'rider': { role: 'rider', name: 'Corridor Rider', id: 'RDR-001', type: 'mobile' }
      };
      
      const user = demoUsers[username];
      login(user);
      toast.success(`Welcome back, ${user.name}!`);
      
      if (user.type === 'dashboard') {
        navigate('/dashboard');
      } else {
        navigate('/mobile');
      }
    }, 100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center p-4" data-testid="login-page">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Ambulance className="h-12 w-12 text-blue-600" />
            <Shield className="h-8 w-8 text-green-600" />
          </div>
          <CardTitle className="text-2xl">AIMCRS V7</CardTitle>
          <p className="text-sm text-gray-600 mt-2">Emergency Response System - Secure Login</p>
          <Badge variant="outline" className="mt-3 bg-yellow-50 text-yellow-700 border-yellow-300">
            🔒 Private System - Demo Mode
          </Badge>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                value={credentials.username}
                onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                placeholder="Enter username"
                required
                data-testid="username-input"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={credentials.password}
                onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                placeholder="Enter password"
                required
                data-testid="password-input"
              />
            </div>

            <Button
              type="submit"
              className="w-full"
              data-testid="login-submit"
            >
              Login
            </Button>
          </form>

          <div className="border-t pt-4">
            <p className="text-xs text-gray-600 mb-3 text-center">Demo Accounts (Password: demo123)</p>
            <div className="space-y-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => quickLogin('admin')}
                className="w-full"
                data-testid="quick-login-admin"
              >
                🎛️ Control Dashboard (Admin)
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => quickLogin('driver')}
                className="w-full"
                data-testid="quick-login-driver"
              >
                🚗 Driver (DRV-001)
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => quickLogin('paramedic')}
                className="w-full"
                data-testid="quick-login-paramedic"
              >
                🏥 Paramedic (PMD-001)
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => quickLogin('rider')}
                className="w-full"
                data-testid="quick-login-rider"
              >
                🚦 Corridor Rider (RDR-001)
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default LoginPage;