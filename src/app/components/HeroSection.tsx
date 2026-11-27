import React from 'react';
import Link from 'next/link';
import { ArrowRight, Star, CheckCircle } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-3xl gradient-primary px-8 py-14 md:py-20 lg:px-16">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 w-80 h-80 blob-primary opacity-40 pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 w-64 h-64 blob-primary opacity-30 pointer-events-none" />

      <div className="relative z-10 max-w-2xl">
        <div className="inline-flex items-center gap-2 bg-white/15 text-white text-xs font-semibold px-3 py-1.5 rounded-full mb-5 backdrop-blur-sm">
          <Star size={12} className="text-accent fill-accent" />
          Лучшая платформа для студентов Кыргызстана
        </div>
        <h1 className="text-hero-xl font-extrabold text-white leading-tight mb-4">
          Найди задание.
          <br />
          Заработай сегодня.
        </h1>
        <p className="text-white/80 text-base md:text-lg mb-8 max-w-lg">
          Taskly KG — маркетплейс небольших задач для студентов и молодёжи. Публикуй задания,
          откликайся и зарабатывай в сомах.
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            href="/browse-tasks"
            className="btn-primary bg-white text-primary hover:bg-white/90 text-sm px-6 py-3 shadow-lg"
          >
            Найти задание
            <ArrowRight size={16} />
          </Link>
          <Link
            href="/browse-tasks"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white border border-white/30 hover:bg-white/10 transition-all duration-150"
          >
            Опубликовать задание
          </Link>
        </div>

        <div className="flex flex-wrap items-center gap-4 mt-8">
          {[
            { label: '2 400+ студентов', icon: CheckCircle },
            { label: 'Бесплатная регистрация', icon: CheckCircle },
            { label: 'Оплата в KGS', icon: CheckCircle },
          ]?.map((item) => (
            <div
              key={`hero-badge-${item?.label}`}
              className="flex items-center gap-1.5 text-white/80 text-xs font-medium"
            >
              <item.icon size={14} className="text-accent" />
              {item?.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
