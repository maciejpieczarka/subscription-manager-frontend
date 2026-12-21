import { createBrowserRouter, Navigate } from 'react-router';
import AuthLayout from './layouts/AuthLayout';
import RouteError from '@/components/common/RouteError';
import AppLayout from './layouts/AppLayout';

export const router = createBrowserRouter([
  // Public routes
  {
    Component: AuthLayout,
    ErrorBoundary: RouteError,
    children: [
      {
        path: '/login',
        Component: LoginPage
      },
      {
        path: '/register',
        Component: RegisterPage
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
            Component: DashboardPage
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
