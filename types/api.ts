export interface ApiResponse<T> {
  data: T;
  message?: string;
  statusCode: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ApiError {
  message: string;
  statusCode: number;
  error?: string;
}

export interface GpsPoint {
  lat: number;
  lng: number;
  speed: number;
  timestamp: string;
}

export interface OtpRequest {
  phoneNumber: string;
}

export interface OtpVerifyRequest {
  phoneNumber: string;
  otp: string;
}

export interface AuthResponse {
  token: string;
  user: {
    id: string;
    name: string;
    role: UserRole;
    assignedVehicleId?: string;
    phone: string;
  };
}

export type UserRole = 'DRIVER' | 'MANAGER' | 'ADMIN' | 'SUPER_ADMIN' | 'ACCOUNTANT';

export interface DeviceRegistration {
  token: string;
  platform: 'android' | 'ios';
  userId: string;
}
