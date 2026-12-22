import { Button } from '@/components/ui/button';
import { useUiStore } from '@/lib/ui-store';
import { Moon, Sun } from 'lucide-react';
import { Link, Outlet } from 'react-router';
import { useLogout } from '@/features/auth/api/use-logout';
import { useMe } from '@/features/auth/api/use-me';

const AppLayout = () => {
  const theme = useUiStore(state => state.theme);
  const setTheme = useUiStore(state => state.setTheme);

  const { data: user } = useMe();
  const handleLogout = useLogout();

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
          <span className="text-sm text-muted-foreground">
            {user?.username}
          </span>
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
