import { Navigate, Outlet, useLocation } from 'react-router';
import { useAuthStore } from '@/lib/auth-store';
import type { LocationState } from '../types';

const GuestRoute = () => {
  const token = useAuthStore(state => state.token);
  const location = useLocation();

  if (token) {
    const from =
      (location.state as LocationState | null)?.from?.pathname ?? '/';
    return <Navigate to={from} replace />;
  }

  return <Outlet />;
};

export default GuestRoute;
