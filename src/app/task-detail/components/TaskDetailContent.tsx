'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Clock,
  MapPin,
  CheckCircle,
  Share2,
  Heart,
  Flag,
  Calendar,
  Briefcase,
  ChevronRight,
} from 'lucide-react';
import { getSupabaseClient } from '@/lib/supabase';
import Badge from '@/components/ui/Badge';
import ApplyModal from './ApplyModal';
import OwnerCard from './OwnerCard';
import SimilarTasks from './SimilarTasks';
import ApplicantsList from './ApplicantsList';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';

const task = {
  id: 'task-001',
  title: 'Помощь с курсовой работой по экономике',
  description:
    'Добрый день! Мне нужна консультация по структуре курсовой работы по дисциплине "Экономика малого бизнеса". Тема: "Развитие малого и среднего бизнеса в Кыргызстане: проблемы и перспективы". Требуется помощь с планом, поиском источников и оформлением материала.',
  category: 'Образование',
  budget: 3000,
  deadline: '2026-09-20',
  deadlineDays: 3,
  location: 'Бишкек',
  status: 'open',
  views: 24,
  applicants: 3,
  postedAt: '2 часа назад',
  owner: {
    name: 'Айбек',
    avatar: 'А',
    rating: 4.9,
    reviewCount: 12,
    tasksPosted: 5,
    memberSince: 'Янв 2025',
    responseTime: '~15 мин',
    verified: true,
  },
  skills: ['Экономика', 'Аналитика', 'Поиск информации'],
};

export default function TaskDetailContent() {
  const { user } = useAuth();
  const router = useRouter();

  const [mode, setMode] = useState<'detail' | 'create'>('detail');

  const [applyOpen, setApplyOpen] = useState(false);
  const [saved, setSaved] = useState(false);
  const [applied, setApplied] = useState(false);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Дизайн');
  const [budget, setBudget] = useState('');
  const [deadline, setDeadline] = useState('');

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user) {
      router.push('/login-registration');
      return;
    }

    if (!title.trim() || !description.trim() || !budget || !deadline) {
      alert('Заполни все поля');
      return;
    }

    const supabase = getSupabaseClient();
    if (!supabase) {
      alert('Supabase не настроен. Укажите NEXT_PUBLIC_SUPABASE_URL и NEXT_PUBLIC_SUPABASE_ANON_KEY в .env.local.');
      return;
    }

    const { error } = await supabase.from('tasks').insert({
      user_id: user.id,
      title: title.trim(),
      description: description.trim(),
      category: category,
      budget: Number(budget),
      deadline: deadline,
      location: 'Бишкек',
      status: 'open',
    });

    if (error) {
      console.error('Ошибка создания задания:', error);
      alert(`Ошибка: ${error.message}`);
      return;
    }

    alert('Задание успешно опубликовано!');

    setTitle('');
    setDescription('');
    setBudget('');
    setDeadline('');
    setMode('detail');

    router.push('/browse-tasks');
  };

  if (mode === 'create') {
    return (
      <div className="max-w-3xl mx-auto space-y-6 pb-12">
        <button
          onClick={() => setMode('detail')}
          className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowLeft size={16} />
          Назад
        </button>

        <div>
          <h1 className="text-2xl font-extrabold text-foreground">Создать задание</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Опишите задачу и укажите бюджет, чтобы найти исполнителя.
          </p>
        </div>

        <form onSubmit={handleCreateTask} className="card-base p-6 space-y-5">
          <div>
            <label className="block text-sm font-semibold mb-2">Название задания</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Например: Сделать логотип для магазина"
              required
              className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Описание задания</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Подробно опишите, что нужно сделать..."
              required
              rows={7}
              className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Категория</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
            >
              <option>Дизайн</option>
              <option>Образование</option>
              <option>Видео</option>
              <option>IT</option>
              <option>Перевод</option>
              <option>Репетиторство</option>
              <option>Фотография</option>
              <option>Социальные сети</option>
              <option>Другое</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-2">Бюджет (сом)</label>
              <input
                type="number"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                placeholder="1000"
                min="1"
                required
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Срок выполнения</label>
              <input
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                required
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
              />
            </div>
          </div>

          <button type="submit" className="btn-primary w-full justify-center py-3">
            Опубликовать задание
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-12">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-primary transition-colors">
          Главная
        </Link>
        <ChevronRight size={14} />
        <Link href="/browse-tasks" className="hover:text-primary transition-colors">
          Задания
        </Link>
        <ChevronRight size={14} />
        <span className="text-foreground font-medium truncate max-w-xs">{task.title}</span>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/browse-tasks"
          className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowLeft size={16} />
          Назад к заданиям
        </Link>

        <button
          onClick={() => {
            if (!user) {
              router.push('/login-registration');
              return;
            }
            setMode('create');
          }}
          className="btn-primary text-sm px-5 py-2.5 ml-auto"
        >
          Создать задание
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-5">
          <div className="card-base p-6">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <Badge variant="category">{task.category}</Badge>
              <Badge variant="open">
                <span className="w-1.5 h-1.5 rounded-full bg-success inline-block"></span>
                Открыто
              </Badge>
              <span className="text-xs text-muted-foreground ml-auto">{task.views} просмотров</span>
            </div>

            <h1 className="text-xl md:text-2xl font-extrabold text-foreground mb-4 leading-tight">
              {task.title}
            </h1>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
              <div className="bg-muted rounded-xl p-3 text-center">
                <div className="text-lg font-extrabold text-primary">
                  {task.budget.toLocaleString('ru-RU')}
                </div>
                <div className="text-xs text-muted-foreground font-medium mt-0.5">KGS / бюджет</div>
              </div>

              <div className="bg-muted rounded-xl p-3 text-center">
                <div className="text-lg font-extrabold text-foreground">{task.deadlineDays}</div>
                <div className="text-xs text-muted-foreground font-medium mt-0.5">дня осталось</div>
              </div>

              <div className="bg-muted rounded-xl p-3 text-center">
                <div className="text-lg font-extrabold text-foreground">{task.applicants}</div>
                <div className="text-xs text-muted-foreground font-medium mt-0.5">откликов</div>
              </div>

              <div className="bg-muted rounded-xl p-3 text-center">
                <div className="text-lg font-extrabold text-foreground flex items-center justify-center gap-1">
                  <MapPin size={15} className="text-primary" />
                  <span className="text-sm">{task.location}</span>
                </div>
                <div className="text-xs text-muted-foreground font-medium mt-0.5">место</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {applied ? (
                <div className="flex items-center gap-2 px-6 py-3 rounded-xl bg-success/10 text-success font-semibold text-sm border border-success/20">
                  <CheckCircle size={16} />
                  Отклик отправлен
                </div>
              ) : (
                <button onClick={() => setApplyOpen(true)} className="btn-primary px-6 py-3 text-sm">
                  Откликнуться на задание
                </button>
              )}

              <button
                onClick={() => setSaved(!saved)}
                className="flex items-center gap-2 px-4 py-3 rounded-xl border border-border text-sm font-semibold text-muted-foreground hover:border-primary/40 hover:text-primary"
              >
                <Heart size={16} className={saved ? 'fill-red-500' : ''} />
                {saved ? 'Сохранено' : 'Сохранить'}
              </button>

              <button className="flex items-center gap-2 px-4 py-3 rounded-xl border border-border text-sm font-semibold text-muted-foreground hover:border-primary/40 hover:text-primary">
                <Share2 size={16} />
                Поделиться
              </button>
            </div>
          </div>

          <div className="card-base p-6">
            <h2 className="text-base font-bold text-foreground mb-4">Описание задания</h2>
            <div className="text-sm text-foreground leading-relaxed whitespace-pre-line">
              {task.description}
            </div>
          </div>

          <div className="card-base p-6">
            <h2 className="text-base font-bold text-foreground mb-4">Необходимые навыки</h2>

            <div className="flex flex-wrap gap-2">
              {task.skills.map((skill) => (
                <span
                  key={`skill-detail-${skill}`}
                  className="px-3 py-1.5 rounded-xl bg-secondary text-primary text-sm font-semibold"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="card-base p-6">
            <h2 className="text-base font-bold text-foreground mb-4">Детали</h2>

            <div className="space-y-3">
              {[
                { icon: Calendar, label: 'Дедлайн', value: task.deadline },
                { icon: Clock, label: 'Опубликовано', value: task.postedAt },
                { icon: MapPin, label: 'Место', value: task.location },
                { icon: Briefcase, label: 'Категория', value: task.category },
              ].map((item) => (
                <div key={`detail-${item.label}`} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-secondary flex items-center justify-center">
                    <item.icon size={15} className="text-primary" />
                  </div>

                  <div className="flex-1">
                    <span className="text-xs text-muted-foreground font-medium">{item.label}</span>
                    <p className="text-sm font-semibold text-foreground">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <ApplicantsList taskId={task.id} applicantCount={task.applicants} />

          <div className="flex items-center justify-center">
            <button className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-danger">
              <Flag size={13} />
              Пожаловаться на задание
            </button>
          </div>
        </div>

        <div className="space-y-5">
          <OwnerCard owner={task.owner} />
          <SimilarTasks currentTaskId={task.id} />
        </div>
      </div>

      <ApplyModal
        isOpen={applyOpen}
        onClose={() => setApplyOpen(false)}
        taskTitle={task.title}
        budget={task.budget}
        onSuccess={() => {
          setApplyOpen(false);
          setApplied(true);
        }}
      />
    </div>
  );
}
