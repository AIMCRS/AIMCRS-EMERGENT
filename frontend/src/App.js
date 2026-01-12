import React from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ControlDashboard from "@/pages/ControlDashboard";
import MobileApp from "@/pages/MobileApp";
import { Toaster } from "@/components/ui/sonner";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Monitor, Smartphone } from "lucide-react";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const navigate = useNavigate();
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl">
        <CardContent className="pt-8 pb-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">AIMCRS V7</h1>
            <p className="text-gray-600">Emergency Response Orchestration System</p>
            <div className="mt-4 inline-block bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-medium">
              🎭 DEMO MODE
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4">
            <Button
              onClick={() => navigate('/dashboard')}
              className="h-32 flex flex-col items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700"
              data-testid="nav-dashboard"
            >
              <Monitor className="h-12 w-12" />
              <div>
                <p className="font-bold text-lg">Control Dashboard</p>
                <p className="text-xs opacity-90">For control room operators</p>
              </div>
            </Button>
            
            <Button
              onClick={() => navigate('/mobile')}
              className="h-32 flex flex-col items-center justify-center gap-3 bg-green-600 hover:bg-green-700"
              data-testid="nav-mobile"
            >
              <Smartphone className="h-12 w-12" />
              <div>
                <p className="font-bold text-lg">Mobile App</p>
                <p className="text-xs opacity-90">For drivers & paramedics</p>
              </div>
            </Button>
          </div>
          
          <div className="mt-8 text-center text-sm text-gray-600">
            <p>Built with FastAPI, React, MongoDB & Google Maps</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/dashboard" element={<ControlDashboard />} />
          <Route path="/mobile" element={<MobileApp />} />
        </Routes>
      </BrowserRouter>
      <Toaster />
    </div>
  );
}

export default App;
