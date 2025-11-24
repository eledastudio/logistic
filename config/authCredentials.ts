
import { UserRole } from '../types';

// In a real production app, passwords would be hashed and stored in a database.
// For this client-side application, we store them here as requested.

export const SYSTEM_USERS = [
  { 
    username: 'admin', 
    password: 'password123', 
    name: 'System Administrator', 
    role: UserRole.ADMIN 
  },
  { 
    username: 'store', 
    password: 'password123', 
    name: 'Musa (Store Manager)', 
    role: UserRole.STORE_KEEPER 
  },
  { 
    username: 'loader', 
    password: 'password123', 
    name: 'Emmanuel (Logistics)', 
    role: UserRole.LOADER 
  },
  { 
    username: 'driver', 
    password: 'password123', 
    name: 'Chinedu (Transit)', 
    role: UserRole.DRIVER 
  },
  { 
    username: 'finance', 
    password: 'password123', 
    name: 'Grace (Accounts)', 
    role: UserRole.FINANCE 
  }
];