import { api } from '@/lib/api/client';

import type { LoginRequest, LoginResponse } from '../types';

export async function loginRequest(
  payload: LoginRequest
): Promise<LoginResponse> {
  const { data } = await api.post<LoginResponse>('/auth/login', payload);
  return data;
}
