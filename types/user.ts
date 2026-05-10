import { UserRole } from './api';

export interface User {
  id: string;
  name: string;
  phone: string;
  role: UserRole;
  email?: string;
  assignedVehicleId?: string;
  profileImage?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface DriverProfile extends User {
  role: 'DRIVER';
  licenseNumber?: string;
  licenseExpiry?: string;
  aadharNumber?: string;
  address?: string;
  emergencyContact?: string;
  joiningDate?: string;
  assignedVehicle?: {
    id: string;
    registrationNumber: string;
    make: string;
    model: string;
  };
}
