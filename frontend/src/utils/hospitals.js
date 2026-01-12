// Real Hospital Locations in Mumbai
export const REAL_HOSPITALS = [
  {
    id: 'HSP-001',
    name: 'Lilavati Hospital',
    address: 'A-791, Bandra Reclamation, Bandra West, Mumbai',
    lat: 19.0540,
    lng: 72.8300,
    specialties: ['Cardiac', 'Trauma', 'ICU'],
    emergency: true
  },
  {
    id: 'HSP-002',
    name: 'KEM Hospital',
    address: 'Acharya Donde Marg, Parel, Mumbai',
    lat: 19.0050,
    lng: 72.8400,
    specialties: ['General', 'Trauma', 'Burns'],
    emergency: true
  },
  {
    id: 'HSP-003',
    name: 'Bombay Hospital',
    address: '12, New Marine Lines, Mumbai',
    lat: 18.9560,
    lng: 72.8260,
    specialties: ['Cardiac', 'Neuro', 'Multi-specialty'],
    emergency: true
  },
  {
    id: 'HSP-004',
    name: 'Hinduja Hospital',
    address: 'Veer Savarkar Marg, Mahim, Mumbai',
    lat: 19.0433,
    lng: 72.8417,
    specialties: ['Cardiac', 'Orthopedic', 'ICU'],
    emergency: true
  },
  {
    id: 'HSP-005',
    name: 'Kokilaben Dhirubhai Ambani Hospital',
    address: 'Rao Saheb Achutrao Patwardhan Marg, Andheri West',
    lat: 19.1313,
    lng: 72.8367,
    specialties: ['Cardiac', 'Oncology', 'Multi-specialty'],
    emergency: true
  },
  {
    id: 'HSP-006',
    name: 'Jaslok Hospital',
    address: '15, Dr. G Deshmukh Marg, Pedder Road, Mumbai',
    lat: 18.9696,
    lng: 72.8081,
    specialties: ['General', 'Cardiac', 'Maternity'],
    emergency: true
  },
  {
    id: 'HSP-007',
    name: 'Nanavati Super Speciality Hospital',
    address: 'S.V. Road, Vile Parle West, Mumbai',
    lat: 19.1010,
    lng: 72.8350,
    specialties: ['Cardiac', 'Neuro', 'Trauma'],
    emergency: true
  },
  {
    id: 'HSP-008',
    name: 'Sir H.N. Reliance Foundation Hospital',
    address: 'Raja Ram Mohan Roy Road, Girgaon, Mumbai',
    lat: 18.9549,
    lng: 72.8119,
    specialties: ['Cardiac', 'Cancer', 'Multi-specialty'],
    emergency: true
  }
];

// Find nearest hospital based on patient location and emergency type
export const findNearestHospital = (patientLat, patientLng, emergencyCategory) => {
  const hospitals = REAL_HOSPITALS.filter(h => h.emergency);
  
  // Calculate distance for each hospital
  const hospitalsWithDistance = hospitals.map(hospital => {
    const distance = calculateDistance(patientLat, patientLng, hospital.lat, hospital.lng);
    return { ...hospital, distance };
  });
  
  // Sort by distance
  hospitalsWithDistance.sort((a, b) => a.distance - b.distance);
  
  // Return top 3 nearest
  return hospitalsWithDistance.slice(0, 3);
};

// Calculate distance using Haversine formula
const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Radius of Earth in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
};