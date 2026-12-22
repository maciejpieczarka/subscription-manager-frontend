import { useMutation } from '@tanstack/react-query';
import { useAuthStore } from '@/lib/auth-store';
import { loginRequest } from './login';

export function useLogin() {
  const setToken = useAuthStore(state => state.setToken);
  return useMutation({
    mutationFn: loginRequest,
    onSuccess: data => {
      setToken(data.accessToken);
    }
  });
}
