# Taskly KG

**Taskly KG** — веб-платформа (маркетплейс) небольших задач и подработки для студентов и молодёжи Кыргызстана. Заказчики могут публиковать задания с бюджетом в сомах (KGS) и сроками выполнения, а исполнители — находить заказы, фильтровать их по категориям и городам, а также отправлять отклики.

## Стек технологий

- **Фреймворк:** Next.js 15 (App Router)
- **Библиотека UI:** React 19, TypeScript
- **Стилизация:** Tailwind CSS 3.4, `@tailwindcss/typography`
- **Бэкенд и аутентификация:** Supabase (`@supabase/supabase-js`)
- **Формы и иконки:** React Hook Form, Lucide React, Heroicons

## Структура проекта

```text
src/
├── app/
│   ├── browse-tasks/         # Каталог заданий с поиском и фильтрацией
│   ├── login-registration/   # Экран входа и регистрации
│   ├── task-detail/          # Детальная страница задания и форма создания
│   ├── components/           # Секции главной страницы
│   ├── layout.tsx            # Корневой layout и подключение AuthProvider
│   ├── not-found.tsx         # Страница 404
│   └── page.tsx              # Главная страница
├── components/
│   ├── ui/                   # Базовые UI-компоненты (Badge, Modal, Skeleton и др.)
│   ├── AppLayout.tsx         # Общий каркас страниц с шапкой и футером
│   └── Topbar.tsx            # Навигационная панель
├── contexts/
│   └── AuthContext.tsx       # Контекст аутентификации Supabase
├── lib/
│   └── supabase.ts           # Клиент Supabase
└── styles/
    └── tailwind.css          # Глобальные стили, CSS-переменные и утилиты Tailwind
```

## Быстрый старт

### 1. Установка зависимостей

```bash
npm install
```

### 2. Настройка переменных окружения

Скопируйте шаблон `.env.example` в `.env.local`:

```bash
cp .env.example .env.local
```

Откройте `.env.local` и укажите реальные ключи вашего проекта Supabase:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

> Файл `.env.local` добавлен в `.gitignore` и не попадает в Git.

### 3. Запуск в режиме разработки

```bash
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000) в браузере.

## Доступные команды

- `npm run dev` — запуск сервера разработки
- `npm run build` — сборка production-версии
- `npm run start` — запуск собранного production-сервера
- `npm run lint` — проверка кода ESLint + Prettier
- `npm run type-check` — проверка типов TypeScript (`tsc --noEmit`)
