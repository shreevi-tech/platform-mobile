import api from './api';
import type { DriverProfile } from '../types/user';
import type { LedgerEntry, SalaryBreakdown, DocumentAlert } from '../types/driver';
import type { PaginatedResponse } from '../types/api';

export const driverService = {
  async getDrivers(): Promise<DriverProfile[]> {
    const response = await api.get('/drivers');
    return response.data;
  },

  async getDriverById(id: string): Promise<DriverProfile> {
    const response = await api.get(`/drivers/${id}`);
    return response.data;
  },

  async getMyProfile(): Promise<DriverProfile> {
    const response = await api.get('/drivers/me');
    return response.data;
  },

  async getLedger(driverId: string, params?: {
    page?: number;
    limit?: number;
    fromDate?: string;
    toDate?: string;
  }): Promise<PaginatedResponse<LedgerEntry>> {
    const response = await api.get(`/drivers/${driverId}/ledger`, { params });
    return response.data;
  },

  async getMyLedger(params?: {
    page?: number;
    limit?: number;
  }): Promise<PaginatedResponse<LedgerEntry>> {
    const response = await api.get('/drivers/me/ledger', { params });
    return response.data;
  },

  async getSalary(driverId: string, month: number, year: number): Promise<SalaryBreakdown> {
    const response = await api.get(`/drivers/${driverId}/salary`, {
      params: { month, year },
    });
    return response.data;
  },

  async getMySalary(month: number, year: number): Promise<SalaryBreakdown> {
    const response = await api.get('/drivers/me/salary', {
      params: { month, year },
    });
    return response.data;
  },

  async processSalary(driverId: string, month: number, year: number): Promise<SalaryBreakdown> {
    const response = await api.post(`/drivers/${driverId}/salary/process`, { month, year });
    return response.data;
  },

  async markSalaryPaid(driverId: string, month: number, year: number): Promise<SalaryBreakdown> {
    const response = await api.patch(`/drivers/${driverId}/salary/mark-paid`, { month, year });
    return response.data;
  },

  async getDocumentAlerts(): Promise<DocumentAlert[]> {
    const response = await api.get('/documents/alerts');
    return response.data;
  },

  async getMyDocumentAlerts(): Promise<DocumentAlert[]> {
    const response = await api.get('/documents/my-alerts');
    return response.data;
  },

  async uploadDocument(formData: FormData): Promise<{ url: string }> {
    const response = await api.post('/documents/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },
};
