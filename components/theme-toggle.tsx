'use client';

import { Button } from '@/components/ui/button';
import { useTheme } from '@/components/theme-provider';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    if (theme === 'light') {
      setTheme('dark');
    } else if (theme === 'dark') {
      setTheme('system');
    } else {
      setTheme('light');
    }
  };

  const getLabel = () => {
    if (theme === 'light') return 'Switch to dark mode';
    if (theme === 'dark') return 'Switch to system theme';
    return 'Switch to light mode';
  };

  return (
    <Button
      asChild
      variant="link"
      onClick={toggleTheme}
      aria-label={getLabel()}
      className="h-auto p-0 font-normal text-muted-foreground hover:text-primary transition-colors duration-200 text-lg"
    >
      <button type="button">
        {theme === 'light' ? 'dark mode' : 'light mode'}
      </button>
    </Button>
  );
}
