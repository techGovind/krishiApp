import apiClient from './apiClient';

export const getRequest = async (url: string, params = {}) => {
  try {
    const response = await apiClient.get(url, { params });
    return response.data;
  } catch (error: any) {
    throw error.response?.data || error.message;
  }
};

export const postRequest = async (url: string, data = {}) => {
  try {
    const response = await apiClient.post(url, data);
    return response.data;
  } catch (error: any) {
    throw error.response?.data || error.message;
  }
};
