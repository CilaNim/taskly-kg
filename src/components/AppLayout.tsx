import React from 'react';
import Topbar from './Topbar';

interface AppLayoutProps {
  children: React.ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Topbar />
      <main className="flex-1 w-full max-w-screen-2xl mx-auto px-4 lg:px-8 xl:px-10 2xl:px-16 py-6">
        {children}
      </main>
      <footer className="border-t border-border bg-card mt-auto">
        <div className="max-w-screen-2xl mx-auto px-4 lg:px-8 xl:px-10 2xl:px-16 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <span className="font-bold text-foreground">Taskly KG</span>
            <span>— Платформа для студентов Кыргызстана</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-primary transition-colors">
              О нас
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Поддержка
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Условия
            </a>
          </div>
          <span>© 2026 Taskly KG</span>
        </div>
      </footer>
    </div>
  );
}
