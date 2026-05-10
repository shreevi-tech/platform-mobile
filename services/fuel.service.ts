import api from './api';
import type { FuelEntry, FuelEntryCreate, TollEntry } from '../types/driver';
import type { PaginatedResponse } from '../types/api';

export const fuelService = {
  async getFuelEntries(params?: {
    page?: number;
    limit?: number;
    driverId?: string;
    vehicleId?: string;
    fromDate?: string;
    toDate?: string;
  }): Promise<PaginatedResponse<FuelEntry>> {
    const response = await api.get('/fuel', { params });
    return response.data;
  },

  async addFuelEntry(data: FuelEntryCreate): Promise<FuelEntry> {
    const response = await api.post('/fuel', data);
    return response.data;
  },

  async uploadFuelReceipt(entryId: string, formData: FormData): Promise<{ url: string }> {
    const response = await api.post(`/fuel/${entryId}/receipt`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  async getTollEntries(params?: {
    page?: number;
    limit?: number;
    driverId?: string;
    tripId?: string;
  }): Promise<PaginatedResponse<TollEntry>> {
    const response = await api.get('/tolls', { params });
    return response.data;
  },

  async addTollEntry(data: {
    vehicleId: string;
    tripId?: string;
    amount: number;
    tollName: string;
  }): Promise<TollEntry> {
    const response = await api.post('/tolls', data);
    return response.data;
  },

  async uploadTollReceipt(entryId: string, formData: FormData): Promise<{ url: string }> {
    const response = await api.post(`/tolls/${entryId}/receipt`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },
};
