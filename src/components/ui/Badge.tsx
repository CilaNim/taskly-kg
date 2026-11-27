import React from 'react';

type BadgeVariant = 'open' | 'progress' | 'completed' | 'category' | 'accent' | 'muted';

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  open: 'status-open',
  progress: 'status-progress',
  completed: 'status-completed',
  category: 'category-badge',
  accent: 'bg-accent/15 text-accent font-semibold text-xs px-2.5 py-0.5 rounded-full',
  muted: 'bg-muted text-muted-foreground font-medium text-xs px-2.5 py-0.5 rounded-full',
};

export default function Badge({ variant = 'muted', children, className = '' }: BadgeProps) {
  const base = 'inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full';
  return <span className={`${base} ${variantClasses[variant]} ${className}`}>{children}</span>;
}
