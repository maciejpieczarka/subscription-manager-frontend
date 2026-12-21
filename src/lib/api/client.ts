import axios, { isAxiosError } from 'axios';
import { useAuthStore } from '@/lib/auth-store';
import { queryClient } from '@/lib/query-client';
import type { AxiosInstance } from 'axios';

//Url do api zalezny od srodowiska [Dev/ Prod]
const API_URL = import.meta.env.DEV
  ? import.meta.env.VITE_API_URL_DEV
  : import.meta.env.API_URL_PRODUCTION;

export const api: AxiosInstance = axios.create({
  baseURL: `${API_URL}/api`,
  headers: { 'Content-Type': 'application/json' },
  timeout: 30_000
});

api.interceptors.request.use(config => {
  const token = useAuthStore.getState().token;

  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  res => res,
  error => {
    const isLogin = error.config?.url?.startsWith('/auth/login');
    if (isAxiosError(error) && error.response?.status === 401 && !isLogin) {
      useAuthStore.getState().logout();
      queryClient.clear();
    }
    return Promise.reject(error);
  }
);

export function getErrorMessage(error: unknown): string {
  if (isAxiosError(error)) {
    return error.response?.data?.message ?? error.message;
  }
  return 'Wystąpił nieoczekiwany błąd';
}
