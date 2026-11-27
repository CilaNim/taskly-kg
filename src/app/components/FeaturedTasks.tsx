import React from 'react';
import Link from 'next/link';
import { Clock, Users, MapPin, ArrowRight } from 'lucide-react';
import Badge from '@/components/ui/Badge';

const featuredTasks = [
  {
    id: 'task-001',
    title: 'Помощь с курсовой работой по экономике',
    category: 'Учёба',
    categoryId: 'education',
    budget: 1200,
    deadline: '3 дня',
    applicants: 4,
    location: 'Бишкек',
    owner: { name: 'Айгерим С.', avatar: 'АС' },
    status: 'open' as const,
  },
  {
    id: 'task-002',
    title: 'Создать логотип для студенческого клуба',
    category: 'Дизайн',
    categoryId: 'design',
    budget: 800,
    deadline: '5 дней',
    applicants: 7,
    location: 'Онлайн',
    owner: { name: 'Темирлан А.', avatar: 'ТА' },
    status: 'open' as const,
  },
  {
    id: 'task-003',
    title: 'Смонтировать видео для Instagram (2 мин)',
    category: 'Видеомонтаж',
    categoryId: 'video',
    budget: 1500,
    deadline: '2 дня',
    applicants: 3,
    location: 'Онлайн',
    owner: { name: 'Нурзат К.', avatar: 'НК' },
    status: 'open' as const,
  },
  {
    id: 'task-004',
    title: 'Перевод документа с русского на английский',
    category: 'Переводы',
    categoryId: 'translation',
    budget: 600,
    deadline: '1 день',
    applicants: 9,
    location: 'Ош',
    owner: { name: 'Бекзат У.', avatar: 'БУ' },
    status: 'open' as const,
  },
  {
    id: 'task-005',
    title: 'Репетитор по математике для 10 класса',
    category: 'Репетиторство',
    categoryId: 'tutoring',
    budget: 2000,
    deadline: '7 дней',
    applicants: 2,
    location: 'Бишкек',
    owner: { name: 'Малика Д.', avatar: 'МД' },
    status: 'open' as const,
  },
  {
    id: 'task-006',
    title: 'Настроить сайт на WordPress',
    category: 'IT',
    categoryId: 'it',
    budget: 3500,
    deadline: '10 дней',
    applicants: 5,
    location: 'Онлайн',
    owner: { name: 'Эрлан Ж.', avatar: 'ЭЖ' },
    status: 'open' as const,
  },
];

export default function FeaturedTasks() {
  return (
    <section>
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl font-bold text-foreground">Свежие задания</h2>
        <Link
          href="/browse-tasks"
          className="text-sm text-primary font-semibold hover:underline flex items-center gap-1"
        >
          Смотреть все <ArrowRight size={14} />
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {featuredTasks.map((task) => (
          <Link key={task.id} href="/task-detail" className="card-base p-5 card-hover block group">
            <div className="flex items-start justify-between gap-2 mb-3">
              <Badge variant="category">{task.category}</Badge>
              <Badge variant="open">Открыто</Badge>
            </div>
            <h3 className="text-sm font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
              {task.title}
            </h3>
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
            <div className="flex items-center justify-between pt-3 border-t border-border">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full gradient-primary flex items-center justify-center text-white text-xs font-bold">
                  {task.owner.avatar}
                </div>
                <span className="text-xs text-muted-foreground font-medium">{task.owner.name}</span>
              </div>
              <div className="text-sm font-extrabold text-primary tabular-nums">
                {task.budget.toLocaleString('ru-RU')}{' '}
                <span className="text-xs font-semibold">KGS</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
