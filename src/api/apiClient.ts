import axios from 'axios';
import { CONFIG } from '../constants/config';
import { getToken } from '../utils/storage';

const apiClient = axios.create({
  baseURL: CONFIG.BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 🔐 Attach token automatically
apiClient.interceptors.request.use(async (config) => {
  const token = await getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default apiClient;
