'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Loader2, Copy, Check, Mail, Lock } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

interface LoginFormData {
  email: string;
  password: string;
  remember: boolean;
}

const demoCredentials = [
  { role: 'Заказчик', email: 'aigerim@tasklykg.com', password: 'Taskly2026!' },
  { role: 'Исполнитель', email: 'temirlan@tasklykg.com', password: 'Taskly2026!' },
];

interface LoginFormProps {
  onSwitchToRegister: () => void;
}

export default function LoginForm({ onSwitchToRegister }: LoginFormProps) {
  const { signIn } = useAuth();
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [loginError, setLoginError] = useState('');

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginFormData>({ defaultValues: { remember: false } });

  const onSubmit = async (data: LoginFormData) => {
    setLoginError('');
    setIsLoading(true);

    try {
      await signIn(data.email, data.password);
      router.push('/browse-tasks');
    } catch (error: unknown) {
      setLoginError(error instanceof Error ? error.message : 'Неверный email или пароль');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = async (text: string, key: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedField(key);
    setTimeout(() => setCopiedField(null), 1500);
  };

  const handleUseCredentials = (cred: (typeof demoCredentials)[0]) => {
    setValue('email', cred.email);
    setValue('password', cred.password);
    setLoginError('');
  };

  return (
    <div className="fade-in">
      <div className="mb-7">
        <h1 className="text-2xl font-bold text-foreground mb-1">С возвращением!</h1>
        <p className="text-sm text-muted-foreground">Войди в свой аккаунт Taskly KG</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        {/* Email */}
        <div>
          <label htmlFor="login-email" className="block text-sm font-semibold text-foreground mb-1.5">
            Email
          </label>
          <div className="relative">
            <Mail
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              placeholder="твой@email.com"
              className={`input-field pl-10 ${errors.email ? 'border-danger focus:border-danger focus:ring-danger/30' : ''}`}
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
          <div className="flex items-center justify-between mb-1.5">
            <label
              htmlFor="login-password"
              className="block text-sm font-semibold text-foreground"
            >
              Пароль
            </label>
            <a href="#" className="text-xs text-primary font-medium hover:underline">
              Забыл пароль?
            </a>
          </div>
          <div className="relative">
            <Lock
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="Минимум 8 символов"
              className={`input-field pl-10 pr-11 ${errors.password ? 'border-danger focus:border-danger focus:ring-danger/30' : ''}`}
              {...register('password', {
                required: 'Введи пароль',
                minLength: { value: 6, message: 'Минимум 6 символов' },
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

        {/* Remember me */}
        <div className="flex items-center gap-2">
          <input
            id="remember"
            type="checkbox"
            className="w-4 h-4 rounded border-border accent-primary"
            {...register('remember')}
          />
          <label
            htmlFor="remember"
            className="text-sm text-muted-foreground font-medium cursor-pointer"
          >
            Запомнить меня
          </label>
        </div>

        {/* Error */}
        {loginError && (
          <div className="bg-danger/10 border border-danger/20 rounded-xl px-4 py-3">
            <p className="text-xs text-danger font-medium">{loginError}</p>
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={isLoading}
          className="btn-primary w-full py-3 text-sm justify-center"
          style={{ minHeight: '48px' }}
        >
          {isLoading ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Входим...
            </>
          ) : (
            'Войти'
          )}
        </button>
      </form>

      <div className="mt-4 text-center text-sm text-muted-foreground">
        Нет аккаунта?{' '}
        <button onClick={onSwitchToRegister} className="text-primary font-semibold hover:underline">
          Зарегистрируйся
        </button>
      </div>

      {/* Demo credentials */}
      <div className="mt-8 border border-border rounded-2xl overflow-hidden">
        <div className="bg-muted px-4 py-2.5 border-b border-border">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wide">
            Демо-аккаунты для входа
          </p>
        </div>
        <div className="divide-y divide-border">
          {demoCredentials.map((cred) => (
            <div
              key={`demo-${cred.role}`}
              className="px-4 py-3 flex items-center justify-between gap-3"
            >
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-foreground mb-0.5">{cred.role}</p>
                <p className="text-xs text-muted-foreground truncate">{cred.email}</p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  type="button"
                  onClick={() => handleCopy(cred.email, `email-${cred.role}`)}
                  className="p-1.5 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-all"
                  aria-label={`Скопировать email ${cred.role}`}
                  title="Скопировать email"
                >
                  {copiedField === `email-${cred.role}` ? (
                    <Check size={13} className="text-success" />
                  ) : (
                    <Copy size={13} />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => handleUseCredentials(cred)}
                  className="text-xs font-semibold text-primary bg-secondary px-3 py-1.5 rounded-lg hover:bg-primary hover:text-white transition-all duration-150"
                >
                  Использовать
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
