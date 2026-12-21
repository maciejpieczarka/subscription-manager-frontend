import { useAuthStore } from '@/lib/auth-store';
import React from 'react';
import { Navigate, Outlet } from 'react-router';

const ProtectedRoute = () => {
  const token = useAuthStore(state => state.token);
  if (!token) return <Navigate to="/login" replace />;
  return <Outlet />;
};

export default ProtectedRoute;
