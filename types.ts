export enum UserRole {
  ADMIN = 'ADMIN',
  STORE_KEEPER = 'STORE_KEEPER',
  LOADER = 'LOADER',
  DRIVER = 'DRIVER',
  FINANCE = 'FINANCE',
  PUBLIC = 'PUBLIC' // For landing page view
}

export enum ShipmentStatus {
  RECEIVED = 'Received at Warehouse',
  PACKED = 'Packed/Ready',
  LOADED = 'Loaded on Truck',
  IN_TRANSIT = 'In Transit',
  ARRIVED_BORDER = 'Arrived at Border',
  PROCESSING_BORDER = 'Processing at Border',
  CUSTOMS_CLEARANCE = 'Awaiting Customs Clearance',
  HELD_INSPECTION = 'Held for Inspection',
  ARRIVED_DESTINATION = 'Arrived in Freetown',
  OFFLOADED = 'Offloaded',
  COLLECTED = 'Collected by Customer'
}

export interface Shipment {
  id: string;
  trackingNumber: string;
  senderName: string;
  recipientName: string;
  recipientPhone: string;
  description: string;
  imageUrl?: string;
  weightClass: 'Light' | 'Medium' | 'Heavy';
  quantity: number;
  status: ShipmentStatus;
  currentLocation: string;
  entryDate: string;
  fee: number;
  isPaid: boolean;
  history: {
    status: ShipmentStatus;
    timestamp: string;
    location: string;
    note?: string;
  }[];
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
}

export const LOCATIONS = [
  "Lagos, Nigeria",
  "Cotonou, Benin",
  "Lomé, Togo",
  "Accra, Ghana",
  "Abidjan, Ivory Coast",
  "Monrovia, Liberia",
  "Freetown, Sierra Leone"
];