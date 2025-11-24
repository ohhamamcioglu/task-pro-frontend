import axiosInstance from './axios';
import { API_ENDPOINTS } from '../constants/api';

// TODO: Register and Login functions will be added by another team member

// Get current user
export const getCurrentUser = async () => {
  const response = await axiosInstance.get(API_ENDPOINTS.CURRENT_USER);
  return response.data;
};

// Update user profile
export const updateProfile = async (profileData) => {
  const response = await axiosInstance.put(API_ENDPOINTS.UPDATE_PROFILE, profileData);
  return response.data;
};

// Logout user
export const logout = async () => {
  const response = await axiosInstance.post(API_ENDPOINTS.LOGOUT);
  return response.data;
};
