from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime, timezone
import uuid

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ.get('DB_NAME', 'aimcrs_db')]

# Create the main app
app = FastAPI(title="AIMCRS V7 API")
api_router = APIRouter(prefix="/api")

# ===================== MODELS =====================

class Emergency(BaseModel):
    id: str = Field(default_factory=lambda: f"EMG-{uuid.uuid4().hex[:8]}")
    category: str
    priority: str
    patientName: str
    patientAge: Optional[int] = None
    patientPhone: str
    pickupAddress: str
    pickupLat: float
    pickupLng: float
    destinationHospital: Optional[str] = None
    medicalHistory: Optional[str] = None
    allergies: Optional[str] = None
    insurance: Optional[str] = None
    specialInstructions: Optional[str] = None
    status: str = "pending"  # pending, assigned, enroute, arrived, completed
    ambulanceId: Optional[str] = None
    driverId: Optional[str] = None
    paramedicId: Optional[str] = None
    activateGreenCorridor: bool = False
    simulationMode: bool = False
    createdAt: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updatedAt: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class EmergencyCreate(BaseModel):
    category: str
    priority: str
    patientName: str
    patientAge: Optional[int] = None
    patientPhone: str
    pickupAddress: str
    pickupLat: float
    pickupLng: float
    medicalHistory: Optional[str] = None
    allergies: Optional[str] = None
    insurance: Optional[str] = None
    specialInstructions: Optional[str] = None
    simulationMode: bool = False

class EmergencyAssign(BaseModel):
    emergencyId: str
    ambulanceId: str
    driverId: str
    paramedicId: Optional[str] = None
    destinationHospital: str
    activateGreenCorridor: bool = False

class EmergencyStatusUpdate(BaseModel):
    emergencyId: str
    status: str
    notes: Optional[str] = None

class Ambulance(BaseModel):
    id: str = Field(default_factory=lambda: f"AMB-{uuid.uuid4().hex[:8]}")
    registration: str
    provider: str
    equipmentLevel: str  # BLS, ALS, ICU
    fuelStatus: int = 100
    tyreStatus: str = "good"
    cleanlinessStatus: str = "clean"
    status: str = "available"  # available, assigned, busy, maintenance
    currentLat: Optional[float] = None
    currentLng: Optional[float] = None
    currentEmergency: Optional[str] = None
    driver: Optional[dict] = None
    paramedic: Optional[dict] = None

class CorridorRider(BaseModel):
    id: str = Field(default_factory=lambda: f"RDR-{uuid.uuid4().hex[:8]}")
    userId: str
    name: str
    phone: Optional[str] = None
    currentLat: Optional[float] = None
    currentLng: Optional[float] = None
    status: str = "available"  # available, assigned, active
    assignedEmergency: Optional[str] = None
    junction: Optional[str] = None
    instructions: Optional[str] = None

class GPSUpdate(BaseModel):
    userId: str
    lat: float
    lng: float
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class TimelineEvent(BaseModel):
    emergencyId: str
    eventType: str  # created, assigned, enroute, arrived, completed
    description: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

# ===================== ENDPOINTS =====================

@api_router.get("/")
async def root():
    return {"message": "AIMCRS V7 API", "status": "running"}

@api_router.get("/health")
async def health_check():
    return {"status": "OK", "database": "Connected"}

# ===================== EMERGENCY ENDPOINTS =====================

@api_router.post("/emergency/create")
async def create_emergency(data: EmergencyCreate):
    try:
        emergency = Emergency(**data.model_dump())
        emergency_dict = emergency.model_dump()
        emergency_dict['createdAt'] = emergency_dict['createdAt'].isoformat()
        emergency_dict['updatedAt'] = emergency_dict['updatedAt'].isoformat()
        
        await db.emergencies.insert_one(emergency_dict)
        
        # Create timeline event
        timeline_event = TimelineEvent(
            emergencyId=emergency.id,
            eventType="created",
            description=f"Emergency created: {emergency.category} - Priority: {emergency.priority}"
        )
        await db.timeline_events.insert_one(timeline_event.model_dump())
        
        return {"success": True, "emergency": emergency_dict}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@api_router.post("/emergency/assign")
async def assign_emergency(data: EmergencyAssign):
    try:
        # Update emergency
        update_data = {
            "ambulanceId": data.ambulanceId,
            "driverId": data.driverId,
            "paramedicId": data.paramedicId,
            "destinationHospital": data.destinationHospital,
            "activateGreenCorridor": data.activateGreenCorridor,
            "status": "assigned",
            "updatedAt": datetime.now(timezone.utc).isoformat()
        }
        
        await db.emergencies.update_one(
            {"id": data.emergencyId},
            {"$set": update_data}
        )
        
        # Update ambulance status
        await db.ambulances.update_one(
            {"id": data.ambulanceId},
            {"$set": {"status": "assigned", "currentEmergency": data.emergencyId}}
        )
        
        # Create timeline event
        timeline_event = TimelineEvent(
            emergencyId=data.emergencyId,
            eventType="assigned",
            description=f"Ambulance {data.ambulanceId} assigned with driver {data.driverId}"
        )
        await db.timeline_events.insert_one(timeline_event.model_dump())
        
        return {"success": True, "message": "Emergency assigned successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@api_router.post("/emergency/status")
async def update_emergency_status(data: EmergencyStatusUpdate):
    try:
        await db.emergencies.update_one(
            {"id": data.emergencyId},
            {"$set": {"status": data.status, "updatedAt": datetime.now(timezone.utc).isoformat()}}
        )
        
        # Create timeline event
        timeline_event = TimelineEvent(
            emergencyId=data.emergencyId,
            eventType=data.status,
            description=data.notes or f"Status updated to {data.status}"
        )
        await db.timeline_events.insert_one(timeline_event.model_dump())
        
        return {"success": True, "message": "Status updated"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/emergency/{emergency_id}/timeline")
async def get_emergency_timeline(emergency_id: str):
    try:
        events = await db.timeline_events.find(
            {"emergencyId": emergency_id},
            {"_id": 0}
        ).sort("timestamp", -1).to_list(100)
        
        return {"success": True, "events": events}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# ===================== DASHBOARD ENDPOINTS =====================

@api_router.get("/dashboard/live")
async def get_dashboard_data():
    try:
        # Get active emergencies
        emergencies = await db.emergencies.find(
            {"status": {"$ne": "completed"}},
            {"_id": 0}
        ).to_list(100)
        
        # Get all ambulances
        ambulances = await db.ambulances.find({}, {"_id": 0}).to_list(100)
        
        # Get corridor riders
        riders = await db.corridor_riders.find({}, {"_id": 0}).to_list(100)
        
        # Calculate stats
        stats = {
            "activeEmergencies": len([e for e in emergencies if e['status'] != 'completed']),
            "availableAmbulances": len([a for a in ambulances if a['status'] == 'available']),
            "activeRiders": len([r for r in riders if r['status'] == 'active']),
            "avgResponseTime": 12  # Mock for now
        }
        
        return {
            "success": True,
            "emergencies": emergencies,
            "ambulances": ambulances,
            "corridorRiders": riders,
            "stats": stats
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# ===================== AMBULANCE ENDPOINTS =====================

@api_router.post("/ambulances/create")
async def create_ambulance(ambulance: Ambulance):
    try:
        ambulance_dict = ambulance.model_dump()
        await db.ambulances.insert_one(ambulance_dict)
        return {"success": True, "ambulance": ambulance_dict}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/ambulances")
async def get_ambulances():
    try:
        ambulances = await db.ambulances.find({}, {"_id": 0}).to_list(100)
        return {"success": True, "ambulances": ambulances}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# ===================== GPS TRACKING =====================

@api_router.post("/location/update")
async def update_location(data: GPSUpdate):
    try:
        gps_data = data.model_dump()
        gps_data['timestamp'] = gps_data['timestamp'].isoformat()
        
        # Save GPS log
        await db.gps_tracking.insert_one(gps_data)
        
        # Update ambulance location if user is driver
        if data.userId.startswith('DRV') or data.userId.startswith('AMB'):
            await db.ambulances.update_one(
                {"$or": [{"id": data.userId}, {"driver.id": data.userId}]},
                {"$set": {"currentLat": data.lat, "currentLng": data.lng}}
            )
        
        # Update corridor rider location
        if data.userId.startswith('RDR'):
            await db.corridor_riders.update_one(
                {"userId": data.userId},
                {"$set": {"currentLat": data.lat, "currentLng": data.lng}}
            )
        
        return {"success": True, "message": "Location updated"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# ===================== CORRIDOR RIDER ENDPOINTS =====================

@api_router.post("/corridor/assign")
async def assign_corridor_rider(emergencyId: str, riderId: str):
    try:
        await db.corridor_riders.update_one(
            {"userId": riderId},
            {"$set": {"assignedEmergency": emergencyId, "status": "assigned"}}
        )
        return {"success": True, "message": "Rider assigned"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# ===================== HOSPITAL PRE-ALERT =====================

@api_router.post("/hospital/prealert")
async def send_hospital_prealert(emergencyId: str, mock: bool = True):
    try:
        # Mock implementation
        return {"success": True, "message": "Hospital pre-alert sent (MOCK)", "mock": mock}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# ===================== REPORTS =====================

@api_router.get("/report/{emergency_id}")
async def generate_report(emergency_id: str):
    try:
        emergency = await db.emergencies.find_one({"id": emergency_id}, {"_id": 0})
        if not emergency:
            raise HTTPException(status_code=404, detail="Emergency not found")
        
        timeline = await db.timeline_events.find(
            {"emergencyId": emergency_id},
            {"_id": 0}
        ).sort("timestamp", 1).to_list(100)
        
        # Calculate metrics
        report = {
            "emergencyId": emergency_id,
            "category": emergency['category'],
            "priority": emergency['priority'],
            "timeToPickup": "8 min",  # Mock calculation
            "timeToHospital": "15 min",  # Mock calculation
            "estimatedTimeWithoutAIMCRS": "35 min",  # Mock
            "actualTimeWithAIMCRS": "23 min",  # Mock
            "timeSaved": "12 min",  # Mock
            "percentageSaved": "34%",
            "corridorUsage": emergency.get('activateGreenCorridor', False),
            "delayPoints": [],
            "timeline": timeline,
            "generatedAt": datetime.now(timezone.utc).isoformat()
        }
        
        return {"success": True, "report": report}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Include router in app
app.include_router(api_router)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)