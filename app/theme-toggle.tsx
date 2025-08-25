'use client';

import { Sun, Moon, Monitor } from 'lucide-react';
import { useTheme } from '@/components/ThemeProvider';

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  const themes = [
    { key: 'light', icon: Sun, label: 'Light' },
    { key: 'dark', icon: Moon, label: 'Dark' },
    { key: 'system', icon: Monitor, label: 'System' },
  ];

  return (
    <div className="fixed top-4 right-4 z-50">
      <div className="flex items-center bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-xl p-1 shadow-lg">
        {themes.map(({ key, icon: Icon, label }) => (
          <button
            key={key}
            onClick={() => setTheme(key as any)}
            className={`p-2.5 rounded-lg transition-all duration-200 ${
              theme === key
                ? 'bg-indigo-500 text-white shadow-sm scale-105'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
            title={label}
            aria-label={`Switch to ${label.toLowerCase()} theme`}
          >
            <Icon size={16} />
          </button>
        ))}
      </div>
    </div>
  );
}
