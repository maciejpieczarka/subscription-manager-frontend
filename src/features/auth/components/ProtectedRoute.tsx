import { Navigate, Outlet, useLocation } from 'react-router';
import { useAuthStore } from '@/lib/auth-store';

const ProtectedRoute = () => {
  const token = useAuthStore(s => s.token);
  const location = useLocation();

  if (!token) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
