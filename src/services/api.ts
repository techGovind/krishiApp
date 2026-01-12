import axios from 'axios';

const api = axios.create({
  baseURL: 'https://api.krishidunia.com/apps/production/',
  timeout: 15000,
  headers: {
    'Content-Type': 'multipart/form-data',
  },
});

export default api;
