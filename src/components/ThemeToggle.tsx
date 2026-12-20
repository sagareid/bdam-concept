import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

const KEY = 'bdam-theme';
type Mode = 'light' | 'dark';

function initial(): Mode {
  const saved = localStorage.getItem(KEY);
  if (saved === 'light' || saved === 'dark') return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function ThemeToggle({ className }: { className?: string }) {
  const [mode, setMode] = useState<Mode>(() => (typeof window === 'undefined' ? 'light' : initial()));
  useEffect(() => {
    document.documentElement.classList.toggle('dark', mode === 'dark');
  }, [mode]);

  const next: Mode = mode === 'dark' ? 'light' : 'dark';
  return (
    <button
      type="button"
      className={cn('btn btn-quiet', className)}
      aria-pressed={mode === 'dark'}
      onClick={() => { localStorage.setItem(KEY, next); setMode(next); }}
    >
      Dark mode
    </button>
  );
}
