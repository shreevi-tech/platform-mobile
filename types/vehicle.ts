export type VehicleStatus = 'ACTIVE' | 'IDLE' | 'MAINTENANCE' | 'INACTIVE';

export interface Vehicle {
  id: string;
  registrationNumber: string;
  make: string;
  model: string;
  year?: number;
  status: VehicleStatus;
  currentTemperature?: number;
  currentLat?: number;
  currentLng?: number;
  currentSpeed?: number;
  fuelLevel?: number;
  assignedDriverId?: string;
  lastLocationUpdate?: string;
  insuranceExpiry?: string;
  fitnessExpiry?: string;
  pucExpiry?: string;
  permitExpiry?: string;
  createdAt: string;
  updatedAt: string;
  assignedDriver?: {
    id: string;
    name: string;
    phone: string;
  };
}

export interface VehicleLocation {
  vehicleId: string;
  lat: number;
  lng: number;
  speed: number;
  temperature: number;
  timestamp: string;
}
