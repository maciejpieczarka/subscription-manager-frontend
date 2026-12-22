import { api } from '@/lib/api/client';
import type { User } from '../types';

export async function meRequest(): Promise<User> {
  const { data } = await api.get<User>('/auth/me');
  return data;
}
