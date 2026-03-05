import api from './api';
import { ApiResponse, AuthResponse, LoginDto, RegisterDto } from '@gymtracker/types';

export const register = async (data: RegisterDto): Promise<ApiResponse<AuthResponse>> => {
  const response = await api.post<ApiResponse<AuthResponse>>('/auth/register', data);
  return response.data;
};

export const login = async (credentials: LoginDto): Promise<ApiResponse<AuthResponse>> => {
  const response = await api.post<ApiResponse<AuthResponse>>('/auth/login', credentials);
  return response.data;
};

export const getMe = async (): Promise<ApiResponse<AuthResponse['user']>> => {
  const response = await api.get<ApiResponse<AuthResponse['user']>>('/auth/me');
  return response.data;
};

export const forgotPassword = async (email: string): Promise<ApiResponse<void>> => {
  const response = await api.post<ApiResponse<void>>('/auth/forgot-password', { email });
  return response.data;
};

export const resetPassword = async (token: string, newPassword: string): Promise<ApiResponse<void>> => {
  const response = await api.post<ApiResponse<void>>('/auth/reset-password', {
    token,
    newPassword,
  });
  return response.data;
};
