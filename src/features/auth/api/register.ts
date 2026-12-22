import { api } from '@/lib/api/client';
import type { RegisterRequest, RegisterResponse } from '../types';

export async function registerRequest(
  payload: RegisterRequest
): Promise<RegisterResponse> {
  const { data } = await api.post<RegisterResponse>('/auth/register', payload);
  return data;
}
