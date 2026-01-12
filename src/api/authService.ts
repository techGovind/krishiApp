import { postRequest } from './apiService';
import { storeToken, removeToken } from '../utils/storage';
import api from '../services/api';

// 🔹 Send OTP
export const sendOtpApi = async (phone: string) => {
  const formData = new FormData();
  formData.append('phone', phone);

  const response = await api.post('send-otp', formData);
  return response.data;
};

// 🔹 Verify OTP
export const verifyOtpApi = async (phone: string, otp: string) => {
  const formData = new FormData();
  formData.append('phone', phone);
  formData.append('otp', otp);

  const response = await api.post('verify-otp', formData);
  return response.data;
};
// 🔹 Logout
export const logoutApi = async () => {
  await removeToken();
};
