'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AppLogo from '@/components/ui/AppLogo';
import { useAuth } from '@/contexts/AuthContext';
import { Menu, X, Bell, Search, LogIn, PlusCircle } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'Главная', icon: null },
  { href: '/browse-tasks', label: 'Задания', icon: null },
  { href: '/task-detail', label: 'Мои заказы', icon: null },
];

export default function Topbar() {
  const pathname = usePathname();
  const { user, signOut } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-card/95 backdrop-blur-sm border-b border-border shadow-sm">
      <div className="max-w-screen-2xl mx-auto px-4 lg:px-8 xl:px-10 2xl:px-16 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 flex-shrink-0">
          <AppLogo size={36} />
          <span className="font-extrabold text-lg text-foreground tracking-tight hidden sm:block">
            Taskly <span className="text-primary">KG</span>
          </span>
        </Link>

        {/* Desktop Search */}
        <div className="hidden md:flex flex-1 max-w-md mx-4">
          <div className="relative w-full">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="text"
              placeholder="Поиск заданий..."
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-border bg-muted text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 focus:border-primary transition-all duration-150"
            />
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks?.map((link) => (
            <Link
              key={`nav-${link?.href}`}
              href={link?.href}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-150 ${
                pathname === link?.href
                  ? 'bg-secondary text-primary'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              {link?.label}
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <button
            className="hidden md:flex items-center justify-center w-9 h-9 rounded-xl text-muted-foreground hover:bg-muted hover:text-foreground transition-all duration-150 relative"
            aria-label="Уведомления"
          >
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-accent"></span>
          </button>

          <Link href="/task-detail" className="hidden md:flex btn-primary text-xs px-4 py-2">
            <PlusCircle size={15} />
            Создать задание
          </Link>

          {user ? (
            <button
              onClick={() => void signOut()}
              className="hidden md:flex btn-outline text-xs px-4 py-2"
            >
              Выйти
            </button>
          ) : (
            <Link
              href="/login-registration"
              className="hidden md:flex btn-outline text-xs px-4 py-2"
            >
              <LogIn size={15} />
              Войти
            </Link>
          )}

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden flex items-center justify-center w-9 h-9 rounded-xl text-muted-foreground hover:bg-muted transition-all duration-150"
            aria-label="Меню"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-border bg-card px-4 py-4 space-y-1 fade-in">
          <div className="relative mb-3">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="text"
              placeholder="Поиск заданий..."
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-border bg-muted text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 focus:border-primary"
            />
          </div>
          {navLinks?.map((link) => (
            <Link
              key={`mobile-nav-${link?.href}`}
              href={link?.href}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-150 ${
                pathname === link?.href
                  ? 'bg-secondary text-primary'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              {link?.label}
            </Link>
          ))}
          <div className="pt-2 flex flex-col gap-2">
            <Link
              href="/task-detail"
              onClick={() => setMobileOpen(false)}
              className="btn-primary justify-center"
            >
              <PlusCircle size={16} />
              Создать задание
            </Link>
            {user ? (
              <button
                onClick={() => {
                  setMobileOpen(false);
                  void signOut();
                }}
                className="btn-outline justify-center"
              >
                Выйти
              </button>
            ) : (
              <Link
                href="/login-registration"
                onClick={() => setMobileOpen(false)}
                className="btn-outline justify-center"
              >
                <LogIn size={16} />
                Войти / Зарегистрироваться
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
