import React from 'react';
import Link from 'next/link';
import { Clock, Users } from 'lucide-react';
import Badge from '@/components/ui/Badge';

const similarTasks = [
  {
    id: 'task-009',
    title: 'Написать реферат по истории Кыргызстана',
    category: 'Учёба',
    budget: 700,
    deadline: '2 дня',
    applicants: 8,
  },
  {
    id: 'task-005',
    title: 'Репетитор по математике для 10 класса',
    category: 'Репетиторство',
    budget: 2000,
    deadline: '7 дней',
    applicants: 2,
  },
  {
    id: 'task-012',
    title: 'Дизайн презентации для стартапа (20 слайдов)',
    category: 'Дизайн',
    budget: 1800,
    deadline: '3 дня',
    applicants: 6,
  },
];

export default function SimilarTasks({ currentTaskId }: { currentTaskId: string }) {
  const tasks = similarTasks.filter((t) => t.id !== currentTaskId);

  return (
    <div className="card-base p-5">
      <h3 className="text-sm font-bold text-foreground mb-4">Похожие задания</h3>
      <div className="space-y-3">
        {tasks.map((task) => (
          <Link
            key={task.id}
            href="/task-detail"
            className="block p-3 rounded-xl border border-border hover:border-primary/30 hover:bg-secondary/30 transition-all duration-150 group"
          >
            <div className="flex items-start justify-between gap-2 mb-1.5">
              <Badge variant="category">{task.category}</Badge>
              <span className="text-xs font-extrabold text-primary tabular-nums flex-shrink-0">
                {task.budget.toLocaleString('ru-RU')} KGS
              </span>
            </div>
            <p className="text-xs font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-1.5">
              {task.title}
            </p>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Clock size={10} />
                {task.deadline}
              </span>
              <span className="flex items-center gap-1">
                <Users size={10} />
                {task.applicants}
              </span>
            </div>
          </Link>
        ))}
      </div>
      <Link
        href="/browse-tasks"
        className="block text-center text-xs text-primary font-semibold mt-4 hover:underline"
      >
        Смотреть все задания →
      </Link>
    </div>
  );
}
