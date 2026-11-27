'use client';

import React from 'react';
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
  { id: 'education', label: 'Учёба', icon: BookOpen },
  { id: 'design', label: 'Дизайн', icon: Palette },
  { id: 'video', label: 'Видеомонтаж', icon: Video },
  { id: 'it', label: 'IT', icon: Code },
  { id: 'translation', label: 'Переводы', icon: Languages },
  { id: 'tutoring', label: 'Репетиторство', icon: GraduationCap },
  { id: 'photo', label: 'Фотография', icon: Camera },
  { id: 'smm', label: 'SMM', icon: Share2 },
  { id: 'other', label: 'Другое', icon: MoreHorizontal },
];

const locations = ['Бишкек', 'Ош', 'Онлайн', 'Жалал-Абад', 'Каракол'];

interface TaskFiltersProps {
  selectedCategories: string[];
  setSelectedCategories: React.Dispatch<React.SetStateAction<string[]>>;
  selectedLocations: string[];
  setSelectedLocations: React.Dispatch<React.SetStateAction<string[]>>;
  budgetMin: number;
  setBudgetMin: React.Dispatch<React.SetStateAction<number>>;
  budgetMax: number;
  setBudgetMax: React.Dispatch<React.SetStateAction<number>>;
}

export default function TaskFilters({
  selectedCategories,
  setSelectedCategories,
  selectedLocations,
  setSelectedLocations,
  budgetMin,
  setBudgetMin,
  budgetMax,
  setBudgetMax,
}: TaskFiltersProps) {
  const toggleCategory = (id: string) => {
    setSelectedCategories((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const toggleLocation = (loc: string) => {
    setSelectedLocations((prev) =>
      prev.includes(loc) ? prev.filter((l) => l !== loc) : [...prev, loc]
    );
  };

  return (
    <div className="space-y-6">
      {/* Categories */}
      <div className="card-base p-4">
        <h3 className="text-sm font-bold text-foreground mb-3">Категория</h3>
        <div className="space-y-1">
          {categories.map((cat) => (
            <button
              key={`filter-cat-${cat.id}`}
              onClick={() => toggleCategory(cat.id)}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-150 ${
                selectedCategories.includes(cat.id)
                  ? 'bg-secondary text-primary'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              <cat.icon size={15} />
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Budget */}
      <div className="card-base p-4">
        <h3 className="text-sm font-bold text-foreground mb-3">Бюджет (KGS)</h3>
        <div className="space-y-3">
          <div>
            <label className="text-xs text-muted-foreground font-medium mb-1 block">
              От:{' '}
              <span className="text-foreground font-bold tabular-nums">
                {budgetMin.toLocaleString('ru-RU')}
              </span>{' '}
              KGS
            </label>
            <input
              type="range"
              min={0}
              max={10000}
              step={100}
              value={budgetMin}
              onChange={(e) => setBudgetMin(Number(e.target.value))}
              className="w-full accent-primary"
            />
          </div>
          <div>
            <label className="text-xs text-muted-foreground font-medium mb-1 block">
              До:{' '}
              <span className="text-foreground font-bold tabular-nums">
                {budgetMax.toLocaleString('ru-RU')}
              </span>{' '}
              KGS
            </label>
            <input
              type="range"
              min={0}
              max={10000}
              step={100}
              value={budgetMax}
              onChange={(e) => setBudgetMax(Number(e.target.value))}
              className="w-full accent-primary"
            />
          </div>
          <div className="flex gap-2">
            <input
              type="number"
              value={budgetMin}
              onChange={(e) => setBudgetMin(Math.max(0, Number(e.target.value)))}
              placeholder="Мин"
              className="input-field text-xs py-2 text-center tabular-nums"
            />
            <span className="text-muted-foreground self-center">—</span>
            <input
              type="number"
              value={budgetMax}
              onChange={(e) => setBudgetMax(Math.min(10000, Number(e.target.value)))}
              placeholder="Макс"
              className="input-field text-xs py-2 text-center tabular-nums"
            />
          </div>
        </div>
      </div>

      {/* Location */}
      <div className="card-base p-4">
        <h3 className="text-sm font-bold text-foreground mb-3">Местоположение</h3>
        <div className="flex flex-wrap gap-2">
          {locations.map((loc) => (
            <button
              key={`filter-loc-${loc}`}
              onClick={() => toggleLocation(loc)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all duration-150 ${
                selectedLocations.includes(loc)
                  ? 'bg-primary text-white border-primary'
                  : 'border-border text-muted-foreground hover:border-primary/40 hover:text-primary'
              }`}
            >
              {loc}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
