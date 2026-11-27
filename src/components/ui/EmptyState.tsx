import React from 'react';
import { SearchX, ClipboardList } from 'lucide-react';

interface EmptyStateProps {
  icon?: 'search' | 'tasks';
  title: string;
  description: string;
  action?: React.ReactNode;
}

export default function EmptyState({
  icon = 'tasks',
  title,
  description,
  action,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center px-4">
      <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mb-4">
        {icon === 'search' ? (
          <SearchX size={28} className="text-primary" />
        ) : (
          <ClipboardList size={28} className="text-primary" />
        )}
      </div>
      <h3 className="text-lg font-bold text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground max-w-xs mb-6">{description}</p>
      {action}
    </div>
  );
}
