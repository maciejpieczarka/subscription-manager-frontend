import { queryOptions, useQuery } from '@tanstack/react-query';
import { useAuthStore } from '@/lib/auth-store';
import { meRequest } from './me';

export const authKeys = { me: ['auth', 'me'] as const };

export const meQueryOptions = () =>
  queryOptions({
    queryKey: authKeys.me,
    queryFn: meRequest
  });

export function useMe() {
  const token = useAuthStore(s => s.token);

  return useQuery({
    ...meQueryOptions(),
    enabled: !!token,
    retry: false
  });
}
