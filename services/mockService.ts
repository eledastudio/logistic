
import { Shipment, ShipmentStatus, User, UserRole, LOCATIONS } from '../types';
import { SYSTEM_USERS } from '../config/authCredentials';

const STORAGE_KEY = 'babtee_logistics_real_db';

// Initial Empty State
const INITIAL_DATA: { shipments: Shipment[] } = {
  shipments: []
};

// Helper to get data
const getData = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : INITIAL_DATA;
};

// Helper to save data
const saveData = (data: any) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

export const getShipments = (): Shipment[] => {
  return getData().shipments;
};

export const getShipmentByTracking = (trackingNumber: string): Shipment | undefined => {
  const shipments = getShipments();
  // Case insensitive search
  return shipments.find(s => s.trackingNumber.toUpperCase() === trackingNumber.toUpperCase());
};

export const addShipment = (shipment: Omit<Shipment, 'id' | 'trackingNumber' | 'history' | 'status' | 'entryDate' | 'isPaid' | 'currentLocation'>): Shipment => {
  // 1. Retrieve existing data
  const data = getData();
  
  const newId = Date.now().toString();
  
  // Generate Tracking like BAB-{RANDOM 6 DIGIT}
  const trackingNumber = `BAB-${Math.floor(100000 + Math.random() * 900000)}`;
  
  const newShipment: Shipment = {
    ...shipment,
    id: newId,
    trackingNumber,
    status: ShipmentStatus.RECEIVED,
    currentLocation: LOCATIONS[0], // Defaults to Lagos
    entryDate: new Date().toISOString(),
    isPaid: false,
    history: [
      {
        status: ShipmentStatus.RECEIVED,
        timestamp: new Date().toISOString(),
        location: LOCATIONS[0],
        note: 'Items received at warehouse'
      }
    ]
  };

  // 2. Add new shipment to array
  data.shipments.push(newShipment);
  
  // 3. Persist back to localStorage
  saveData(data);
  
  console.log(`[SYSTEM] Shipment ${newShipment.trackingNumber} saved to database.`);
  
  return newShipment;
};

export const updateShipmentStatus = (id: string, status: ShipmentStatus, location: string, note?: string) => {
  const data = getData();
  const idx = data.shipments.findIndex((s: Shipment) => s.id === id);
  if (idx !== -1) {
    const shipment = data.shipments[idx];
    shipment.status = status;
    shipment.currentLocation = location;
    shipment.history.unshift({
      status,
      timestamp: new Date().toISOString(),
      location,
      note
    });
    
    data.shipments[idx] = shipment;
    saveData(data);
  }
};

export const updatePaymentStatus = (id: string, isPaid: boolean) => {
    const data = getData();
    const idx = data.shipments.findIndex((s: Shipment) => s.id === id);
    if (idx !== -1) {
      data.shipments[idx].isPaid = isPaid;
      if (isPaid) {
         // Log for finance
         data.shipments[idx].history.unshift({
            status: ShipmentStatus.COLLECTED,
            timestamp: new Date().toISOString(),
            location: 'Freetown, Sierra Leone',
            note: 'Payment Collected'
         });
         data.shipments[idx].status = ShipmentStatus.COLLECTED;
      }
      saveData(data);
    }
}

// Exporting MOCK_USERS mapped to new credentials
export const MOCK_USERS: User[] = SYSTEM_USERS.map((u, index) => ({
    id: String(index + 1),
    name: u.name,
    role: u.role
}));
