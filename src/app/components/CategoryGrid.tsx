import React from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Palette,
  Video,
  Code,
  Languages,
  GraduationCap,
  Camera,
  Share2,
  MoreHorizontal,
} from 'lucide-react';

const categories = [
  { id: 'education', label: 'Учёба', icon: BookOpen, count: 48, color: 'bg-blue-50 text-blue-600' },
  { id: 'design', label: 'Дизайн', icon: Palette, count: 35, color: 'bg-pink-50 text-pink-600' },
  { id: 'video', label: 'Видеомонтаж', icon: Video, count: 27, color: 'bg-red-50 text-red-600' },
  { id: 'it', label: 'IT', icon: Code, count: 62, color: 'bg-indigo-50 text-indigo-600' },
  {
    id: 'translation',
    label: 'Переводы',
    icon: Languages,
    count: 19,
    color: 'bg-green-50 text-green-600',
  },
  {
    id: 'tutoring',
    label: 'Репетиторство',
    icon: GraduationCap,
    count: 41,
    color: 'bg-orange-50 text-orange-600',
  },
  {
    id: 'photo',
    label: 'Фотография',
    icon: Camera,
    count: 22,
    color: 'bg-purple-50 text-purple-600',
  },
  { id: 'smm', label: 'SMM', icon: Share2, count: 31, color: 'bg-teal-50 text-teal-600' },
  {
    id: 'other',
    label: 'Другое',
    icon: MoreHorizontal,
    count: 33,
    color: 'bg-gray-50 text-gray-600',
  },
];

export default function CategoryGrid() {
  return (
    <section>
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl font-bold text-foreground">Категории заданий</h2>
        <Link href="/browse-tasks" className="text-sm text-primary font-semibold hover:underline">
          Все задания →
        </Link>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-9 gap-3">
        {categories?.map((cat) => (
          <Link
            key={`cat-${cat?.id}`}
            href={`/browse-tasks?category=${cat?.id}`}
            className="card-base p-3 flex flex-col items-center gap-2 text-center card-hover cursor-pointer group"
          >
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center ${cat?.color} group-hover:scale-110 transition-transform duration-150`}
            >
              <cat.icon size={20} />
            </div>
            <span className="text-xs font-semibold text-foreground leading-tight">
              {cat?.label}
            </span>
            <span className="text-xs text-muted-foreground tabular-nums">{cat?.count}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
