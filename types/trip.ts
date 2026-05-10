export type TripStatus = 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';

export interface Trip {
  id: string;
  driverId: string;
  vehicleId: string;
  clientName: string;
  pickupLocation: string;
  dropoffLocation: string;
  status: TripStatus;
  startTime?: string;
  endTime?: string;
  distanceKm?: number;
  durationMinutes?: number;
  fuelUsedLitres?: number;
  tollAmount?: number;
  notes?: string;
  gpsPoints?: GpsPointRecord[];
  createdAt: string;
  updatedAt: string;
  driver?: {
    id: string;
    name: string;
  };
  vehicle?: {
    id: string;
    registrationNumber: string;
  };
}

export interface GpsPointRecord {
  id: string;
  tripId: string;
  lat: number;
  lng: number;
  speed: number;
  timestamp: string;
}

export interface TripCreateRequest {
  vehicleId: string;
  clientName: string;
  pickupLocation: string;
  dropoffLocation: string;
  driverId?: string;
}

export interface TripStats {
  totalTrips: number;
  totalDistanceKm: number;
  onDutyHours: number;
  activeTrips: number;
}
