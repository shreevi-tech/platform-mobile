import api from './api';
import type { AuthResponse, OtpRequest, OtpVerifyRequest } from '../types/api';

export const authService = {
  async sendOtp(data: OtpRequest): Promise<{ message: string }> {
    const response = await api.post('/auth/mobile/send-otp', data);
    return response.data;
  },

  async verifyOtp(data: OtpVerifyRequest): Promise<AuthResponse> {
    const response = await api.post('/auth/mobile/verify-otp', data);
    return response.data;
  },

  async getProfile() {
    const response = await api.get('/auth/profile');
    return response.data;
  },

  async refreshToken(): Promise<{ token: string }> {
    const response = await api.post('/auth/refresh');
    return response.data;
  },
};
