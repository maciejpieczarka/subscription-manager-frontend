import { api } from '@/lib/api/client';
import type { Subscription } from '../types';

export async function getSubscriptions(): Promise<Subscription[]> {
  const { data } = await api.get<Subscription[]>('/subscriptions');
  return data;
}
