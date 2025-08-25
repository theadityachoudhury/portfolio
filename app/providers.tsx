"use client";
import { SessionProvider } from 'next-auth/react';
import React from 'react';
import { ThemeProvider } from '@/components/ThemeProvider';
import ThemeToggle from './theme-toggle';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <ThemeProvider>
        <ThemeToggle />
        {children}
      </ThemeProvider>
    </SessionProvider>
  );
}
