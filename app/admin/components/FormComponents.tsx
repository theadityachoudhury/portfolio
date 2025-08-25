"use client";
import React from 'react';
import { X, Plus } from 'lucide-react';

// Input Field Component
export function Field({ 
  label, 
  children, 
  error,
  required = false 
}: { 
  label: string; 
  children: React.ReactNode; 
  error?: string;
  required?: boolean;
}) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-[var(--color-text)]">
        {label}
        {required && <span className="text-red-400 ml-1">*</span>}
      </label>
      {children}
      {error && (
        <p className="text-sm text-red-400">{error}</p>
      )}
    </div>
  );
}

// Text Input Component
export function Input({ 
  className = '', 
  ...props 
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={`
        w-full px-4 py-3 
        bg-[var(--color-surface)] 
        border border-[var(--color-border)] 
        rounded-lg text-sm 
        placeholder:text-[var(--color-text-dim)]
        focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:border-[var(--color-accent)] 
        transition-all duration-300
        ${className}
      `}
      {...props}
    />
  );
}

// Textarea Component
export function Textarea({ 
  className = '', 
  ...props 
}: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={`
        w-full px-4 py-3 
        bg-[var(--color-surface)] 
        border border-[var(--color-border)] 
        rounded-lg text-sm 
        placeholder:text-[var(--color-text-dim)]
        focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:border-[var(--color-accent)] 
        transition-all duration-300
        resize-vertical
        ${className}
      `}
      {...props}
    />
  );
}

// Select Component
export function Select({ 
  className = '', 
  children,
  ...props 
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={`
        w-full px-4 py-3 
        bg-[var(--color-surface)] 
        border border-[var(--color-border)] 
        rounded-lg text-sm 
        focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:border-[var(--color-accent)] 
        transition-all duration-300
        ${className}
      `}
      {...props}
    >
      {children}
    </select>
  );
}

// Checkbox Component
export function Checkbox({ 
  label,
  className = '', 
  ...props 
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="flex items-center gap-3 cursor-pointer group">
      <div className="relative">
        <input
          type="checkbox"
          className={`
            w-5 h-5 
            bg-[var(--color-surface)] 
            border-2 border-[var(--color-border)] 
            rounded 
            checked:bg-[var(--color-accent)] 
            checked:border-[var(--color-accent)]
            focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/50
            transition-all duration-200
            ${className}
          `}
          {...props}
        />
      </div>
      <span className="text-sm font-medium group-hover:text-[var(--color-text)] transition-colors">
        {label}
      </span>
    </label>
  );
}

// Button Component
export function Button({ 
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  disabled = false,
  ...props 
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}) {
  const baseClasses = `
    inline-flex items-center justify-center gap-2 font-medium rounded-lg
    transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed
  `;
  
  const sizeClasses = {
    sm: 'px-3 py-2 text-xs',
    md: 'px-4 py-3 text-sm',
    lg: 'px-6 py-4 text-base'
  };
  
  const variantClasses = {
    primary: 'btn-primary',
    secondary: 'btn-secondary', 
    danger: 'bg-red-600 hover:bg-red-500 text-white border-red-600',
    ghost: 'text-[var(--color-text-dim)] hover:text-[var(--color-text)] hover:bg-[var(--color-surface)]'
  };

  return (
    <button
      className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}

// Tag Input Component
export function TagInput({ 
  tags, 
  onAdd, 
  onRemove,
  placeholder = "Add tag..."
}: {
  tags: string[];
  onAdd: (tag: string) => void;
  onRemove: (tag: string) => void;
  placeholder?: string;
}) {
  const [input, setInput] = React.useState('');

  const handleAdd = () => {
    const trimmedInput = input.trim();
    if (trimmedInput && !tags.includes(trimmedInput)) {
      onAdd(trimmedInput);
      setInput('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAdd();
    }
  };

  return (
    <div className="space-y-3">
      {/* Tags display */}
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {tags.map(tag => (
            <span 
              key={tag} 
              className="inline-flex items-center gap-2 px-3 py-1.5 bg-[var(--color-accent)]/10 border border-[var(--color-accent)]/30 rounded-full text-sm"
            >
              {tag}
              <button
                type="button"
                onClick={() => onRemove(tag)}
                className="text-[var(--color-text-dim)] hover:text-red-400 transition-colors"
              >
                <X size={14} />
              </button>
            </span>
          ))}
        </div>
      )}
      
      {/* Input */}
      <div className="flex gap-2">
        <Input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="flex-1"
        />
        <Button
          type="button"
          onClick={handleAdd}
          disabled={!input.trim() || tags.includes(input.trim())}
          variant="secondary"
          size="sm"
        >
          <Plus size={16} />
          Add
        </Button>
      </div>
    </div>
  );
}

// Array Input Component (for features, highlights, etc.)
export function ArrayInput({
  items,
  onAdd,
  onRemove,
  placeholder = "Add item...",
  itemRender
}: {
  items: any[];
  onAdd: (item: any) => void;
  onRemove: (index: number) => void;
  placeholder?: string;
  itemRender: (item: any, index: number) => React.ReactNode;
}) {
  return (
    <div className="space-y-4">
      {/* Items display */}
      {items.length > 0 && (
        <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
          {items.map((item, index) => (
            <div key={index} className="card p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  {itemRender(item, index)}
                </div>
                <Button
                  type="button"
                  onClick={() => onRemove(index)}
                  variant="danger"
                  size="sm"
                >
                  <X size={14} />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
      
      {items.length === 0 && (
        <p className="text-sm text-[var(--color-text-dim)] text-center py-8 border-2 border-dashed border-[var(--color-border)] rounded-lg">
          No items yet. Add one below.
        </p>
      )}
    </div>
  );
}
