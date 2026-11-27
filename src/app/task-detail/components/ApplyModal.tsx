'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import Modal from '@/components/ui/Modal';

interface ApplyFormData {
  coverLetter: string;
  proposedBudget: string;
  proposedDeadline: string;
}

interface ApplyModalProps {
  isOpen: boolean;
  onClose: () => void;
  taskTitle: string;
  budget: number;
  onSuccess: () => void;
}

export default function ApplyModal({
  isOpen,
  onClose,
  taskTitle,
  budget,
  onSuccess,
}: ApplyModalProps) {
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ApplyFormData>({
    defaultValues: { proposedBudget: String(budget) },
  });

  const onSubmit = async (_data: ApplyFormData) => {
    setIsLoading(true);
    // TODO: Backend — POST /api/tasks/{taskId}/apply with { coverLetter, proposedBudget, proposedDeadline }
    await new Promise((r) => setTimeout(r, 1200));
    setIsLoading(false);
    reset();
    onSuccess();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Откликнуться на задание" size="md">
      <div className="space-y-5">
        {/* Task reference */}
        <div className="bg-secondary rounded-xl px-4 py-3">
          <p className="text-xs text-muted-foreground font-medium mb-0.5">Задание</p>
          <p className="text-sm font-bold text-foreground line-clamp-2">{taskTitle}</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
          {/* Cover letter */}
          <div>
            <label
              htmlFor="cover-letter"
              className="block text-sm font-semibold text-foreground mb-1.5"
            >
              Сопроводительное письмо
            </label>
            <p className="text-xs text-muted-foreground mb-2">
              Расскажи почему ты подходишь для этого задания. Чем конкретнее, тем лучше.
            </p>
            <textarea
              id="cover-letter"
              rows={5}
              placeholder="Здравствуйте! Я готов взяться за вашу курсовую работу. У меня есть опыт в написании академических текстов по экономике..."
              className={`input-field resize-none ${errors.coverLetter ? 'border-danger' : ''}`}
              {...register('coverLetter', {
                required: 'Напиши сопроводительное письмо',
                minLength: { value: 50, message: 'Минимум 50 символов — расскажи о себе подробнее' },
              })}
            />
            {errors.coverLetter && (
              <p className="text-xs text-danger mt-1.5 font-medium flex items-center gap-1">
                <AlertCircle size={12} />
                {errors.coverLetter.message}
              </p>
            )}
          </div>

          {/* Proposed budget */}
          <div>
            <label
              htmlFor="proposed-budget"
              className="block text-sm font-semibold text-foreground mb-1.5"
            >
              Твоя цена (KGS)
            </label>
            <p className="text-xs text-muted-foreground mb-2">
              Бюджет заказчика:{' '}
              <span className="font-bold text-foreground tabular-nums">
                {budget.toLocaleString('ru-RU')} KGS
              </span>
              . Можешь предложить свою цену.
            </p>
            <div className="relative">
              <input
                id="proposed-budget"
                type="number"
                placeholder="1200"
                className={`input-field pr-16 tabular-nums ${errors.proposedBudget ? 'border-danger' : ''}`}
                {...register('proposedBudget', {
                  required: 'Укажи цену',
                  min: { value: 100, message: 'Минимум 100 KGS' },
                })}
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-muted-foreground">
                KGS
              </span>
            </div>
            {errors.proposedBudget && (
              <p className="text-xs text-danger mt-1.5 font-medium flex items-center gap-1">
                <AlertCircle size={12} />
                {errors.proposedBudget.message}
              </p>
            )}
          </div>

          {/* Proposed deadline */}
          <div>
            <label
              htmlFor="proposed-deadline"
              className="block text-sm font-semibold text-foreground mb-1.5"
            >
              Срок выполнения
            </label>
            <p className="text-xs text-muted-foreground mb-2">
              Укажи за сколько дней ты готов выполнить задание.
            </p>
            <div className="relative">
              <input
                id="proposed-deadline"
                type="number"
                placeholder="3"
                className={`input-field pr-16 tabular-nums ${errors.proposedDeadline ? 'border-danger' : ''}`}
                {...register('proposedDeadline', {
                  required: 'Укажи срок',
                  min: { value: 1, message: 'Минимум 1 день' },
                })}
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-muted-foreground">
                дней
              </span>
            </div>
            {errors.proposedDeadline && (
              <p className="text-xs text-danger mt-1.5 font-medium flex items-center gap-1">
                <AlertCircle size={12} />
                {errors.proposedDeadline.message}
              </p>
            )}
          </div>

          {/* Commission notice (prototype) */}
          <div className="bg-accent/10 border border-accent/20 rounded-xl px-4 py-3">
            <p className="text-xs text-amber-700 font-medium">
              💡 <span className="font-bold">Комиссия платформы:</span> 10% от суммы заказа —
              оплачивается после завершения задания. Оплата через платформу пока в разработке.
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-1">
            <button type="button" onClick={onClose} className="btn-outline flex-1 py-3 justify-center">
              Отмена
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary flex-1 py-3 justify-center"
              style={{ minHeight: '48px' }}
            >
              {isLoading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Отправляем...
                </>
              ) : (
                <>
                  <CheckCircle size={16} />
                  Отправить отклик
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
}
