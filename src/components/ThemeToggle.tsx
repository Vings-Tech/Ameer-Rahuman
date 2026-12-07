import { Moon, Sun } from 'lucide-react';
import type { ThemeMode } from '../hooks/useTheme';

interface ThemeToggleProps {
  theme: ThemeMode;
  onToggle: () => void;
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/70 dark:bg-white/10 border border-[#202438]/10 dark:border-white/15 text-[#202438] dark:text-[#F4F5FA] hover:bg-white dark:hover:bg-white/15 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6558F5] shrink-0 cursor-pointer"
    >
      {isDark ? <Sun className="w-4 h-4 text-[#FFD166]" aria-hidden="true" /> : <Moon className="w-4 h-4 text-[#5144DB]" aria-hidden="true" />}
    </button>
  );
}
