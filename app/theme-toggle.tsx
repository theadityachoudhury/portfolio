"use client";
import { useEffect, useState } from 'react';
import { Moon, Sun, Monitor } from 'lucide-react';

type Mode = 'light' | 'dark' | 'system';

export default function ThemeToggle() {
  const [mode, setMode] = useState<Mode>('system');

  useEffect(() => {
    const stored = localStorage.getItem('theme-mode') as Mode | null;
    if (stored) applyMode(stored);
    else applyMode('system');
  }, []);

  function applyMode(m: Mode) {
    setMode(m);
    if (m === 'system') {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      document.documentElement.dataset.theme = prefersDark ? 'dark' : 'light';
    } else {
      document.documentElement.dataset.theme = m;
    }
    localStorage.setItem('theme-mode', m);
  }

  return (
    <div className="flex items-center gap-2">
      <button aria-label="Light mode" onClick={() => applyMode('light')} className={btnCls(mode === 'light')}>{<Sun size={16} />}</button>
      <button aria-label="Dark mode" onClick={() => applyMode('dark')} className={btnCls(mode === 'dark')}>{<Moon size={16} />}</button>
      <button aria-label="System mode" onClick={() => applyMode('system')} className={btnCls(mode === 'system')}>{<Monitor size={16} />}</button>
    </div>
  );
}

function btnCls(active: boolean) {
  return `p-2 rounded border ${active ? 'bg-indigo-600 border-indigo-500' : 'border-neutral-700 hover:bg-neutral-800'}`;
}
