import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/lib/auth-store';
import { useUiStore } from '@/lib/ui-store';
import { useQueryClient } from '@tanstack/react-query';
import { Moon, Sun } from 'lucide-react';
import React from 'react';
import { Link, Outlet } from 'react-router';

const AppLayout = () => {
  const qc = useQueryClient();
  const logout = useAuthStore(state => state.logout);
  const theme = useUiStore(state => state.theme);
  const setTheme = useUiStore(state => state.setTheme);

  const handleLogout = () => {
    logout();
    qc.clear();
  };

  return (
    <div className="min-h-screen">
      <header className="flex items-center justify-between border-b px-6 py-3">
        <nav className="flex gap-4">
          <Link to="/">Dashboard</Link>
          <Link to="/services">Services</Link>
        </nav>
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          >
            <Sun className="size-4 dark:hidden" />
            <Moon className="hidden size-4 dark:block" />
          </Button>
          <Button variant="outline" onClick={handleLogout}>
            Wyloguj
          </Button>
        </div>
      </header>
      <main className="p-6">
        <Outlet />
      </main>
    </div>
  );
};

export default AppLayout;
