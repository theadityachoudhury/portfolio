"use client";
import { useState, useEffect } from 'react';
import { ChevronRight } from 'lucide-react';

export default function AboutMeDynamic({ initialRoles }: { initialRoles: string[] }) {
  const [idx, setIdx] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setIdx(i => (i + 1) % initialRoles.length);
        setIsAnimating(false);
      }, 150);
    }, 3000);

    return () => clearInterval(interval);
  }, [initialRoles.length]);

  if (initialRoles.length === 0) return null;

  return (
    <div className="flex items-center gap-3 text-xl lg:text-2xl font-medium">
      <span className="text-[var(--color-text-dim)]">I'm a</span>
      <div className="relative">
        <span 
          className={`gradient-text-primary transition-all duration-300 ${
            isAnimating ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'
          }`}
        >
          {initialRoles[idx]}
        </span>
        <div className="absolute -right-8 top-1/2 -translate-y-1/2">
          <ChevronRight 
            size={20} 
            className="text-[var(--color-accent)] animate-pulse cursor-pointer hover:scale-110 transition-transform"
            onClick={() => {
              setIsAnimating(true);
              setTimeout(() => {
                setIdx(i => (i + 1) % initialRoles.length);
                setIsAnimating(false);
              }, 150);
            }}
          />
        </div>
      </div>
    </div>
  );
}
