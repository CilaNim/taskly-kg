'use client';

import React from 'react';
import Link from 'next/link';
import { Clock, Users, MapPin, Star } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import type { Task } from './BrowseTasksContent';

interface TaskCardProps {
  task: Task;
  viewMode: 'grid' | 'list';
}

export default function TaskCard({ task, viewMode }: TaskCardProps) {
  if (viewMode === 'list') {
    return (
      <Link
        href="/task-detail"
        className="card-base p-4 flex items-start gap-4 card-hover block group"
      >
        <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
          {task.owner.avatar}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
            <h3 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors line-clamp-1 flex-1">
              {task.title}
            </h3>
            <div className="text-base font-extrabold text-primary tabular-nums flex-shrink-0">
              {task.budget.toLocaleString('ru-RU')}{' '}
              <span className="text-xs font-semibold">KGS</span>
            </div>
          </div>
          <p className="text-xs text-muted-foreground line-clamp-1 mb-2">{task.description}</p>
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            <Badge variant="category">{task.category}</Badge>
            <Badge variant="open">Открыто</Badge>
            <span className="flex items-center gap-1">
              <Clock size={11} />
              {task.deadline}
            </span>
            <span className="flex items-center gap-1">
              <Users size={11} />
              {task.applicants} откликов
            </span>
            <span className="flex items-center gap-1">
              <MapPin size={11} />
              {task.location}
            </span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href="/task-detail"
      className="card-base p-5 card-hover block group flex flex-col h-full"
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <Badge variant="category">{task.category}</Badge>
        <Badge variant="open">Открыто</Badge>
      </div>

      <h3 className="text-sm font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2 flex-1">
        {task.title}
      </h3>

      <p className="text-xs text-muted-foreground line-clamp-2 mb-3 leading-relaxed">
        {task.description}
      </p>

      {/* Skills */}
      <div className="flex flex-wrap gap-1 mb-3">
        {task.skills.slice(0, 3).map((skill) => (
          <span
            key={`skill-${task.id}-${skill}`}
            className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-lg font-medium"
          >
            {skill}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground mb-4">
        <span className="flex items-center gap-1">
          <Clock size={12} />
          {task.deadline}
        </span>
        <span className="flex items-center gap-1">
          <Users size={12} />
          {task.applicants} откликов
        </span>
        <span className="flex items-center gap-1">
          <MapPin size={12} />
          {task.location}
        </span>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-border mt-auto">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full gradient-primary flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
            {task.owner.avatar}
          </div>
          <div>
            <p className="text-xs font-semibold text-foreground">{task.owner.name}</p>
            <div className="flex items-center gap-0.5">
              <Star size={10} className="text-accent fill-accent" />
              <span className="text-xs text-muted-foreground tabular-nums">{task.owner.rating}</span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-base font-extrabold text-primary tabular-nums">
            {task.budget.toLocaleString('ru-RU')}
          </div>
          <div className="text-xs text-muted-foreground font-semibold">KGS</div>
        </div>
      </div>
    </Link>
  );
}
