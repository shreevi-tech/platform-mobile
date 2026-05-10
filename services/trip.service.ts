import api from './api';
import type { Trip, TripCreateRequest, TripStats, GpsPointRecord } from '../types/trip';
import type { GpsPoint, PaginatedResponse } from '../types/api';

export const tripService = {
  async getTrips(params?: {
    page?: number;
    limit?: number;
    status?: string;
    driverId?: string;
    vehicleId?: string;
    clientName?: string;
    fromDate?: string;
    toDate?: string;
  }): Promise<PaginatedResponse<Trip>> {
    const response = await api.get('/trips', { params });
    return response.data;
  },

  async getTripById(id: string): Promise<Trip> {
    const response = await api.get(`/trips/${id}`);
    return response.data;
  },

  async createTrip(data: TripCreateRequest): Promise<Trip> {
    const response = await api.post('/trips', data);
    return response.data;
  },

  async startTrip(id: string): Promise<Trip> {
    const response = await api.patch(`/trips/${id}/start`);
    return response.data;
  },

  async endTrip(id: string): Promise<Trip> {
    const response = await api.patch(`/trips/${id}/end`);
    return response.data;
  },

  async cancelTrip(id: string): Promise<Trip> {
    const response = await api.patch(`/trips/${id}/cancel`);
    return response.data;
  },

  async uploadGpsPoints(tripId: string, points: GpsPoint[]): Promise<void> {
    await api.post(`/trips/${tripId}/gps-points`, { points });
  },

  async getGpsPoints(tripId: string): Promise<GpsPointRecord[]> {
    const response = await api.get(`/trips/${tripId}/gps-points`);
    return response.data;
  },

  async getMyTrips(params?: {
    page?: number;
    limit?: number;
    status?: string;
  }): Promise<PaginatedResponse<Trip>> {
    const response = await api.get('/trips/my-trips', { params });
    return response.data;
  },

  async getTodayStats(): Promise<TripStats> {
    const response = await api.get('/trips/today-stats');
    return response.data;
  },

  async getActiveTrip(): Promise<Trip | null> {
    const response = await api.get('/trips/active');
    return response.data;
  },
};
