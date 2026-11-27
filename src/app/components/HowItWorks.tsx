import React from 'react';
import { PlusCircle, Search, MessageSquare, Star } from 'lucide-react';

const steps = [
  {
    id: 'step-1',
    icon: PlusCircle,
    color: 'bg-primary/10 text-primary',
    title: 'Создай задание',
    description: 'Опиши что нужно сделать, укажи бюджет в KGS и срок.',
  },
  {
    id: 'step-2',
    icon: Search,
    color: 'bg-accent/15 text-accent',
    title: 'Выбери исполнителя',
    description: 'Получи отклики, посмотри профили и выбери лучшего.',
  },
  {
    id: 'step-3',
    icon: MessageSquare,
    color: 'bg-green-50 text-green-600',
    title: 'Общайся в чате',
    description: 'Обсуди детали напрямую через встроенный мессенджер.',
  },
  {
    id: 'step-4',
    icon: Star,
    color: 'bg-purple-50 text-purple-600',
    title: 'Оцени работу',
    description: 'После завершения оставь отзыв и рейтинг исполнителю.',
  },
];

export default function HowItWorks() {
  return (
    <section className="card-base p-8">
      <h2 className="text-xl font-bold text-foreground mb-8 text-center">Как это работает</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps?.map((step, index) => (
          <div key={step?.id} className="relative flex flex-col items-center text-center">
            {index < steps?.length - 1 && (
              <div className="hidden lg:block absolute top-6 left-[60%] w-full h-px border-t-2 border-dashed border-border" />
            )}
            <div
              className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${step?.color} z-10 relative`}
            >
              <step.icon size={22} />
            </div>
            <div className="text-xs font-bold text-muted-foreground mb-1">Шаг {index + 1}</div>
            <h3 className="text-sm font-bold text-foreground mb-2">{step?.title}</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">{step?.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
