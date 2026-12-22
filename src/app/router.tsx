import { createBrowserRouter, Navigate } from 'react-router';
import AuthLayout from './layouts/AuthLayout';
import RouteError from '@/components/common/RouteError';
import AppLayout from './layouts/AppLayout';
import ProtectedRoute from '@/features/auth/components/ProtectedRoute';
import RegisterPage from '@/features/auth/pages/RegisterPage';
import LoginPage from '@/features/auth/pages/LoginPage';
import ServicesPage from '@/features/services/pages/ServicesPage';
import GuestRoute from '@/features/auth/components/GuestRoute';

export const router = createBrowserRouter([
  // Public routes
  {
    Component: GuestRoute,
    children: [
      {
        Component: AuthLayout,
        ErrorBoundary: RouteError,
        children: [
          { path: '/login', Component: LoginPage },
          { path: '/register', Component: RegisterPage }
        ]
      }
    ]
  },

  // Protected routes
  {
    Component: ProtectedRoute,
    ErrorBoundary: RouteError,
    children: [
      {
        Component: AppLayout,
        children: [
          {
            index: true,
            element: <div>Dashboard</div>
          },
          {
            path: 'services',
            Component: ServicesPage,
            ErrorBoundary: RouteError
          }
        ]
      }
    ]
  },

  // Fallback
  {
    path: '*',
    element: <Navigate to="/" replace />
  }
]);
