'use client';

import { Sun, Moon } from 'lucide-react';
import type { LocaleProps } from '@/config/profile';

export function ThemeToggle({ en }: LocaleProps) {
  return (
    <button
      aria-label={en ? 'Switch theme' : '切换主题'}
      onClick={() => {
        const dark = document.documentElement.classList.toggle('dark');
        try {
          localStorage.setItem('theme', dark ? 'dark' : 'light');
        } catch {
          /* Storage may be disabled. */
        }
      }}
    >
      <Sun className="hidden dark:block" />
      <Moon className="dark:hidden" />
    </button>
  );
}
