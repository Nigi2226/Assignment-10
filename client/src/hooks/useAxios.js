import axios from 'axios';
import { useMemo } from 'react';
import useAuthContext from './useAuth';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5000/api';

export default function useAxios() {
  const { user } = useAuthContext();

  const instance = useMemo(() => {
    const client = axios.create({
      baseURL: API_BASE_URL,
      withCredentials: false,
    });

    client.interceptors.request.use(async (config) => {
      const token = localStorage.getItem('access-token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      if (user?.email) {
        config.headers['x-user-email'] = user.email;
      }
      return config;
    });

    return client;
  }, [user?.email]);

  return instance;
}

