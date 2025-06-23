// utils/apiClient.js
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_API_URL,
  headers: {
    'X-Partner-Key': import.meta.env.VITE_PARTNER_KEY,
  },
  withCredentials: true,
});

export const apiClient = {
  get: async (url, config = {}) => {
    const { data } = await api.get(url, config);
    return data;
  },
  post: async (url, body, config = {}) => {
    const { data } = await api.post(url, body, config);
    return data;
  },
};
