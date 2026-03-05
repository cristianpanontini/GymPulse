import api from './api';
import { ApiResponse, User, UpdateProfileDto } from '@gymtracker/types';

export const getProfile = async (): Promise<ApiResponse<User>> => {
  const response = await api.get<ApiResponse<User>>('/users/profile');
  return response.data;
};

export const updateProfile = async (data: UpdateProfileDto): Promise<ApiResponse<User>> => {
  const response = await api.put<ApiResponse<User>>('/users/profile', data);
  return response.data;
};
