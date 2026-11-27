'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import LoginForm from './LoginForm';
import RegisterForm from './RegisterForm';
import AppLogo from '@/components/ui/AppLogo';
import { Star, CheckCircle } from 'lucide-react';

export default function AuthScreen() {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left brand panel */}
      <div className="hidden lg:flex flex-col justify-between w-[480px] xl:w-[540px] flex-shrink-0 gradient-primary p-10 xl:p-14 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 blob-primary opacity-30 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 blob-primary opacity-20 pointer-events-none" />

        <div className="relative z-10">
          <Link href="/" className="flex items-center gap-3">
            <AppLogo size={44} />
            <span className="text-2xl font-extrabold text-white tracking-tight">Taskly KG</span>
          </Link>
        </div>

        <div className="relative z-10 space-y-8">
          <div>
            <h2 className="text-3xl xl:text-4xl font-extrabold text-white leading-tight mb-4">
              Зарабатывай на своих навыках
            </h2>
            <p className="text-white/75 text-base leading-relaxed">
              Присоединяйся к тысячам студентов Кыргызстана, которые находят задания и зарабатывают в
              свободное время.
            </p>
          </div>

          <div className="space-y-4">
            {[
              { icon: CheckCircle, text: 'Более 2 400 зарегистрированных студентов' },
              { icon: CheckCircle, text: 'Оплата в сомах (KGS) без комиссии' },
              { icon: CheckCircle, text: '9 категорий заданий' },
              { icon: CheckCircle, text: 'Встроенный чат с заказчиком' },
            ]?.map((item) => (
              <div key={`benefit-${item?.text}`} className="flex items-start gap-3">
                <item.icon size={18} className="text-accent mt-0.5 flex-shrink-0" />
                <span className="text-white/85 text-sm">{item?.text}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-4 pt-2">
            <div className="flex -space-x-2">
              {['АС', 'ТА', 'НК', 'БУ', 'МД']?.map((initials, i) => (
                <div
                  key={`avatar-${initials}`}
                  className="w-9 h-9 rounded-full border-2 border-white/30 bg-white/20 flex items-center justify-center text-white text-xs font-bold"
                  style={{ zIndex: 5 - i }}
                >
                  {initials}
                </div>
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5]?.map((s) => (
                  <Star key={`star-${s}`} size={12} className="text-accent fill-accent" />
                ))}
              </div>
              <p className="text-white/70 text-xs mt-0.5">4.8 средний рейтинг исполнителей</p>
            </div>
          </div>
        </div>

        <div className="relative z-10 text-white/50 text-xs">
          © 2026 Taskly KG — Для студентов Кыргызстана
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-10 lg:px-12 xl:px-16 overflow-y-auto">
        {/* Mobile logo */}
        <div className="lg:hidden flex items-center gap-2 mb-8">
          <AppLogo size={36} />
          <span className="text-xl font-extrabold text-foreground">
            Taskly <span className="text-primary">KG</span>
          </span>
        </div>

        <div className="w-full max-w-md">
          {/* Tab switcher */}
          <div className="flex bg-muted rounded-2xl p-1 mb-8">
            <button
              onClick={() => setActiveTab('login')}
              className={`flex-1 py-2.5 text-sm font-semibold rounded-xl transition-all duration-200 ${
                activeTab === 'login'
                  ? 'bg-card text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Войти
            </button>
            <button
              onClick={() => setActiveTab('register')}
              className={`flex-1 py-2.5 text-sm font-semibold rounded-xl transition-all duration-200 ${
                activeTab === 'register'
                  ? 'bg-card text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Регистрация
            </button>
          </div>

          {activeTab === 'login' ? (
            <LoginForm onSwitchToRegister={() => setActiveTab('register')} />
          ) : (
            <RegisterForm onSwitchToLogin={() => setActiveTab('login')} />
          )}
        </div>
      </div>
    </div>
  );
}
