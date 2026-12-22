import { useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '@/lib/auth-store';

export function useLogout() {
  const logout = useAuthStore(s => s.logout);
  const qc = useQueryClient();

  return () => {
    logout();
    qc.clear();
  };
}
