import api from './api';
import type { Vehicle, VehicleLocation } from '../types/vehicle';

export const vehicleService = {
  async getVehicles(): Promise<Vehicle[]> {
    const response = await api.get('/vehicles');
    return response.data;
  },

  async getVehicleById(id: string): Promise<Vehicle> {
    const response = await api.get(`/vehicles/${id}`);
    return response.data;
  },

  async getVehicleLocation(id: string): Promise<VehicleLocation> {
    const response = await api.get(`/vehicles/${id}/location`);
    return response.data;
  },

  async getAllVehicleLocations(): Promise<VehicleLocation[]> {
    const response = await api.get('/vehicles/locations');
    return response.data;
  },

  async getMyVehicle(): Promise<Vehicle> {
    const response = await api.get('/vehicles/my-vehicle');
    return response.data;
  },
};
