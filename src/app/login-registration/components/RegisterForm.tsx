'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import {
  Eye,
  EyeOff,
  Loader2,
  User,
  Mail,
  Lock,
  CheckCircle,
  Briefcase,
  Search,
} from 'lucide-react';

interface RegisterFormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: 'owner' | 'performer';
  agreeTerms: boolean;
}

interface RegisterFormProps {
  onSwitchToLogin: () => void;
}

export default function RegisterForm({ onSwitchToLogin }: RegisterFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<RegisterFormData>({
    defaultValues: { role: 'performer' },
  });

  const selectedRole = watch('role');
  const passwordValue = watch('password');

  const onSubmit = async (_data: RegisterFormData) => {
    setIsLoading(true);
    // TODO: Backend — POST /api/auth/register with { name, email, password, role }
    await new Promise((r) => setTimeout(r, 1400));
    setIsLoading(false);
    setSuccess(true);
  };

  if (success) {
    return (
      <div className="text-center py-8 fade-in">
        <div className="w-16 h-16 rounded-full bg-success/15 flex items-center justify-center mx-auto mb-4">
          <CheckCircle size={32} className="text-success" />
        </div>
        <h2 className="text-xl font-bold text-foreground mb-2">Добро пожаловать!</h2>
        <p className="text-sm text-muted-foreground mb-6">
          Аккаунт создан. Теперь ты можешь искать задания и зарабатывать.
        </p>
        <Link href="/browse-tasks" className="btn-primary w-full justify-center py-3">
          Перейти к заданиям
        </Link>
      </div>
    );
  }

  return (
    <div className="fade-in">
      <div className="mb-7">
        <h1 className="text-2xl font-bold text-foreground mb-1">Создай аккаунт</h1>
        <p className="text-sm text-muted-foreground">Регистрация бесплатна и занимает 1 минуту</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        {/* Role selector */}
        <div>
          <label className="block text-sm font-semibold text-foreground mb-2">Кто ты?</label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setValue('role', 'performer')}
              className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all duration-150 ${
                selectedRole === 'performer'
                  ? 'border-primary bg-secondary text-primary'
                  : 'border-border bg-card text-muted-foreground hover:border-primary/40'
              }`}
            >
              <Search size={22} />
              <span className="text-xs font-bold">Исполнитель</span>
              <span className="text-xs opacity-70">Ищу задания</span>
            </button>
            <button
              type="button"
              onClick={() => setValue('role', 'owner')}
              className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all duration-150 ${
                selectedRole === 'owner'
                  ? 'border-primary bg-secondary text-primary'
                  : 'border-border bg-card text-muted-foreground hover:border-primary/40'
              }`}
            >
              <Briefcase size={22} />
              <span className="text-xs font-bold">Заказчик</span>
              <span className="text-xs opacity-70">Публикую задания</span>
            </button>
          </div>
          <input type="hidden" {...register('role')} />
        </div>

        {/* Name */}
        <div>
          <label htmlFor="reg-name" className="block text-sm font-semibold text-foreground mb-1.5">
            Имя и фамилия
          </label>
          <div className="relative">
            <User
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              id="reg-name"
              type="text"
              autoComplete="name"
              placeholder="Айгерим Сейткали"
              className={`input-field pl-10 ${errors.name ? 'border-danger focus:border-danger' : ''}`}
              {...register('name', {
                required: 'Введи своё имя',
                minLength: { value: 2, message: 'Минимум 2 символа' },
              })}
            />
          </div>
          {errors.name && (
            <p className="text-xs text-danger mt-1.5 font-medium">{errors.name.message}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="reg-email" className="block text-sm font-semibold text-foreground mb-1.5">
            Email
          </label>
          <div className="relative">
            <Mail
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              id="reg-email"
              type="email"
              autoComplete="email"
              placeholder="твой@email.com"
              className={`input-field pl-10 ${errors.email ? 'border-danger focus:border-danger' : ''}`}
              {...register('email', {
                required: 'Введи email',
                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Некорректный email' },
              })}
            />
          </div>
          {errors.email && (
            <p className="text-xs text-danger mt-1.5 font-medium">{errors.email.message}</p>
          )}
        </div>

        {/* Password */}
        <div>
          <label
            htmlFor="reg-password"
            className="block text-sm font-semibold text-foreground mb-1.5"
          >
            Пароль
          </label>
          <p className="text-xs text-muted-foreground mb-1.5">
            Минимум 8 символов, лучше с цифрами
          </p>
          <div className="relative">
            <Lock
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              id="reg-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              placeholder="Создай надёжный пароль"
              className={`input-field pl-10 pr-11 ${errors.password ? 'border-danger focus:border-danger' : ''}`}
              {...register('password', {
                required: 'Придумай пароль',
                minLength: { value: 8, message: 'Минимум 8 символов' },
              })}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label={showPassword ? 'Скрыть пароль' : 'Показать пароль'}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {errors.password && (
            <p className="text-xs text-danger mt-1.5 font-medium">{errors.password.message}</p>
          )}
        </div>

        {/* Confirm password */}
        <div>
          <label
            htmlFor="reg-confirm"
            className="block text-sm font-semibold text-foreground mb-1.5"
          >
            Подтверди пароль
          </label>
          <div className="relative">
            <Lock
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              id="reg-confirm"
              type={showConfirm ? 'text' : 'password'}
              autoComplete="new-password"
              placeholder="Повтори пароль"
              className={`input-field pl-10 pr-11 ${errors.confirmPassword ? 'border-danger focus:border-danger' : ''}`}
              {...register('confirmPassword', {
                required: 'Подтверди пароль',
                validate: (val) => val === passwordValue || 'Пароли не совпадают',
              })}
            />
            <button
              type="button"
              onClick={() => setShowConfirm(!showConfirm)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label={showConfirm ? 'Скрыть пароль' : 'Показать пароль'}
            >
              {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {errors.confirmPassword && (
            <p className="text-xs text-danger mt-1.5 font-medium">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        {/* Terms */}
        <div>
          <div className="flex items-start gap-2">
            <input
              id="agreeTerms"
              type="checkbox"
              className="mt-0.5 w-4 h-4 rounded border-border accent-primary flex-shrink-0"
              {...register('agreeTerms', { required: 'Необходимо принять условия' })}
            />
            <label
              htmlFor="agreeTerms"
              className="text-xs text-muted-foreground cursor-pointer leading-relaxed"
            >
              Я согласен с{' '}
              <a href="#" className="text-primary font-semibold hover:underline">
                условиями использования
              </a>{' '}
              и{' '}
              <a href="#" className="text-primary font-semibold hover:underline">
                политикой конфиденциальности
              </a>
            </label>
          </div>
          {errors.agreeTerms && (
            <p className="text-xs text-danger mt-1.5 font-medium">{errors.agreeTerms.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="btn-primary w-full py-3 text-sm justify-center"
          style={{ minHeight: '48px' }}
        >
          {isLoading ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Создаём аккаунт...
            </>
          ) : (
            'Создать аккаунт'
          )}
        </button>
      </form>

      <div className="mt-4 text-center text-sm text-muted-foreground">
        Уже есть аккаунт?{' '}
        <button onClick={onSwitchToLogin} className="text-primary font-semibold hover:underline">
          Войти
        </button>
      </div>
    </div>
  );
}
