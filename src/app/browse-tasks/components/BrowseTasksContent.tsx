'use client';

import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { Search, SlidersHorizontal, X, ChevronDown, Grid3X3, List } from 'lucide-react';
import Link from 'next/link';
import { getSupabaseClient } from '@/lib/supabase';

import TaskCard from './TaskCard';
import TaskFilters from './TaskFilters';
import EmptyState from '@/components/ui/EmptyState';
import { TaskCardSkeleton } from '@/components/ui/LoadingSkeleton';

export interface Task {
  id: string;
  title: string;
  description: string;
  category: string;
  categoryId: string;
  budget: number;
  deadline: string;
  deadlineDays: number;
  applicants: number;
  location: string;
  status: 'open' | 'progress' | 'completed';
  owner: {
    name: string;
    avatar: string;
    rating: number;
  };
  skills: string[];
  postedAgo: string;
}

interface SupabaseTaskRow {
  id: string;
  title: string;
  description: string;
  category: string;
  budget: number | string;
  deadline: string;
  location?: string | null;
  status?: 'open' | 'progress' | 'completed' | null;
  created_at: string;
}

const sortOptions = [
  { value: 'newest', label: 'Сначала новые' },
  { value: 'budget-high', label: 'Бюджет: высокий' },
  { value: 'budget-low', label: 'Бюджет: низкий' },
  { value: 'deadline', label: 'Срок: скоро' },
  { value: 'applicants', label: 'Мало откликов' },
];

const categoryNames: Record<string, string> = {
  education: 'Учёба',
  design: 'Дизайн',
  video: 'Видеомонтаж',
  translation: 'Переводы',
  tutoring: 'Репетиторство',
  it: 'IT',
  photo: 'Фотография',
  smm: 'SMM',
  other: 'Другое',
};

function getDeadlineDays(deadline: string) {
  const today = new Date();
  const target = new Date(deadline);

  const difference = target.getTime() - today.getTime();
  const days = Math.ceil(difference / (1000 * 60 * 60 * 24));

  return Math.max(days, 0);
}

function getPostedAgo(createdAt: string) {
  const created = new Date(createdAt).getTime();
  const now = Date.now();

  const minutes = Math.floor((now - created) / (1000 * 60));

  if (minutes < 1) return 'только что';
  if (minutes < 60) return `${minutes} мин назад`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} ч назад`;

  const days = Math.floor(hours / 24);
  return `${days} дн назад`;
}

function getInitials(name: string) {
  if (!name) return 'П';

  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();
}

export default function BrowseTasksContent() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [search, setSearch] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const [budgetMin, setBudgetMin] = useState(0);
  const [budgetMax, setBudgetMax] = useState(10000);
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const loadTasks = useCallback(async () => {
    setIsLoading(true);
    const supabase = getSupabaseClient();

    if (!supabase) {
      setTasks([]);
      setIsLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .eq('status', 'open')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Ошибка загрузки заданий:', error);
      setTasks([]);
      setIsLoading(false);
      return;
    }

    const formattedTasks: Task[] = ((data as SupabaseTaskRow[]) || []).map((task) => {
      const deadlineDays = getDeadlineDays(task.deadline);
      const ownerName = 'Пользователь';

      return {
        id: task.id,
        title: task.title,
        description: task.description,
        category: categoryNames[task.category] || task.category,
        categoryId: task.category,
        budget: Number(task.budget),
        deadline: task.deadline,
        deadlineDays,
        applicants: 0,
        location: task.location || 'Бишкек',
        status: task.status || 'open',
        owner: {
          name: ownerName,
          avatar: getInitials(ownerName),
          rating: 5,
        },
        skills: [],
        postedAgo: getPostedAgo(task.created_at),
      };
    });

    setTasks(formattedTasks);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    void loadTasks();
  }, [loadTasks]);

  const filteredTasks = useMemo(() => {
    let result = [...tasks];

    if (search.trim()) {
      const q = search.toLowerCase();

      result = result.filter(
        (task) =>
          task.title.toLowerCase().includes(q) ||
          task.description.toLowerCase().includes(q) ||
          task.category.toLowerCase().includes(q)
      );
    }

    if (selectedCategories.length > 0) {
      result = result.filter((task) => selectedCategories.includes(task.categoryId));
    }

    if (selectedLocations.length > 0) {
      result = result.filter((task) => selectedLocations.includes(task.location));
    }

    result = result.filter((task) => task.budget >= budgetMin && task.budget <= budgetMax);

    switch (sortBy) {
      case 'budget-high':
        result.sort((a, b) => b.budget - a.budget);
        break;

      case 'budget-low':
        result.sort((a, b) => a.budget - b.budget);
        break;

      case 'deadline':
        result.sort((a, b) => a.deadlineDays - b.deadlineDays);
        break;

      case 'applicants':
        result.sort((a, b) => a.applicants - b.applicants);
        break;

      default:
        break;
    }

    return result;
  }, [tasks, search, selectedCategories, selectedLocations, budgetMin, budgetMax, sortBy]);

  const activeFilterCount =
    selectedCategories.length +
    selectedLocations.length +
    (budgetMin > 0 || budgetMax < 10000 ? 1 : 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Все задания</h1>

          <p className="text-sm text-muted-foreground mt-0.5">
            {filteredTasks.length} заданий доступно прямо сейчас
          </p>
        </div>

        <Link href="/task-detail" className="btn-primary self-start sm:self-auto">
          + Создать задание
        </Link>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
          />

          <input
            type="text"
            placeholder="Поиск по названию, категории..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-10"
          />

          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X size={14} />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="input-field pr-8 appearance-none cursor-pointer text-sm py-2.5 min-w-[160px]"
            >
              {sortOptions.map((option) => (
                <option key={`sort-${option.value}`} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            <ChevronDown
              size={14}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
            />
          </div>

          <button
            onClick={() => setFiltersOpen(!filtersOpen)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-semibold transition-all duration-150 ${
              filtersOpen || activeFilterCount > 0
                ? 'border-primary bg-secondary text-primary'
                : 'border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground'
            }`}
          >
            <SlidersHorizontal size={16} />
            Фильтры
            {activeFilterCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </button>

          <div className="hidden sm:flex items-center border border-border rounded-xl overflow-hidden">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2.5 transition-colors ${
                viewMode === 'grid'
                  ? 'bg-secondary text-primary'
                  : 'text-muted-foreground hover:bg-muted'
              }`}
              aria-label="Сетка"
            >
              <Grid3X3 size={16} />
            </button>

            <button
              onClick={() => setViewMode('list')}
              className={`p-2.5 transition-colors ${
                viewMode === 'list'
                  ? 'bg-secondary text-primary'
                  : 'text-muted-foreground hover:bg-muted'
              }`}
              aria-label="Список"
            >
              <List size={16} />
            </button>
          </div>
        </div>
      </div>

      {activeFilterCount > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-muted-foreground font-medium">Фильтры:</span>

          {selectedCategories.map((category) => (
            <button
              key={`chip-cat-${category}`}
              onClick={() => setSelectedCategories((prev) => prev.filter((c) => c !== category))}
              className="flex items-center gap-1 text-xs font-semibold bg-secondary text-primary px-3 py-1 rounded-full"
            >
              {categoryNames[category] || category}
              <X size={11} />
            </button>
          ))}

          {selectedLocations.map((location) => (
            <button
              key={`chip-loc-${location}`}
              onClick={() => setSelectedLocations((prev) => prev.filter((l) => l !== location))}
              className="flex items-center gap-1 text-xs font-semibold bg-secondary text-primary px-3 py-1 rounded-full"
            >
              {location}
              <X size={11} />
            </button>
          ))}

          {(budgetMin > 0 || budgetMax < 10000) && (
            <button
              onClick={() => {
                setBudgetMin(0);
                setBudgetMax(10000);
              }}
              className="flex items-center gap-1 text-xs font-semibold bg-secondary text-primary px-3 py-1 rounded-full"
            >
              {budgetMin}–{budgetMax} KGS
              <X size={11} />
            </button>
          )}

          <button
            onClick={() => {
              setSelectedCategories([]);
              setSelectedLocations([]);
              setBudgetMin(0);
              setBudgetMax(10000);
            }}
            className="text-xs text-danger font-semibold hover:underline"
          >
            Сбросить всё
          </button>
        </div>
      )}

      <div className="flex gap-6">
        {filtersOpen && (
          <div className="hidden lg:block w-64 flex-shrink-0">
            <TaskFilters
              selectedCategories={selectedCategories}
              setSelectedCategories={setSelectedCategories}
              selectedLocations={selectedLocations}
              setSelectedLocations={setSelectedLocations}
              budgetMin={budgetMin}
              setBudgetMin={setBudgetMin}
              budgetMax={budgetMax}
              setBudgetMax={setBudgetMax}
            />
          </div>
        )}

        {filtersOpen && (
          <div className="lg:hidden fixed inset-0 z-40 flex">
            <div
              className="absolute inset-0 bg-foreground/40"
              onClick={() => setFiltersOpen(false)}
            />

            <div className="relative ml-auto w-80 max-w-full h-full bg-card overflow-y-auto p-5 shadow-modal slide-up">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-bold text-foreground">Фильтры</h3>

                <button
                  onClick={() => setFiltersOpen(false)}
                  className="p-1.5 rounded-xl text-muted-foreground hover:bg-muted"
                >
                  <X size={18} />
                </button>
              </div>

              <TaskFilters
                selectedCategories={selectedCategories}
                setSelectedCategories={setSelectedCategories}
                selectedLocations={selectedLocations}
                setSelectedLocations={setSelectedLocations}
                budgetMin={budgetMin}
                setBudgetMin={setBudgetMin}
                budgetMax={budgetMax}
                setBudgetMax={setBudgetMax}
              />

              <button
                onClick={() => setFiltersOpen(false)}
                className="btn-primary w-full justify-center mt-6"
              >
                Применить ({filteredTasks.length})
              </button>
            </div>
          </div>
        )}

        <div className="flex-1 min-w-0">
          {isLoading ? (
            <div
              className={`grid gap-4 ${
                viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'
              }`}
            >
              {Array.from({ length: 6 }).map((_, index) => (
                <TaskCardSkeleton key={`skel-${index + 1}`} />
              ))}
            </div>
          ) : filteredTasks.length === 0 ? (
            <EmptyState
              icon="search"
              title="Заданий не найдено"
              description="Новые задания появятся здесь после публикации."
              action={
                <Link href="/task-detail" className="btn-primary">
                  Создать задание
                </Link>
              }
            />
          ) : (
            <div
              className={`grid gap-4 ${
                viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'
              }`}
            >
              {filteredTasks.map((task) => (
                <TaskCard key={task.id} task={task} viewMode={viewMode} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
