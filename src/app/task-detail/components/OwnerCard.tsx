'use client';

import React from 'react';
import { Star, CheckCircle, Clock, Briefcase, MessageSquare } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

interface Owner {
  id?: string;
  name: string;
  avatar: string;
  rating: number;
  reviewCount: number;
  tasksPosted: number;
  memberSince: string;
  responseTime: string;
  verified: boolean;
}

export default function OwnerCard({ owner }: { owner: Owner }) {
  const router = useRouter();
  const { user } = useAuth();

  const handleMessage = () => {
    if (!user) {
      router.push('/login-registration');
      return;
    }

    router.push('/messages');
  };

  return (
    <div className="card-base p-5">
      <h3 className="text-sm font-bold text-foreground mb-4">О заказчике</h3>

      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 rounded-2xl gradient-primary flex items-center justify-center text-white font-bold text-base flex-shrink-0">
          {owner.avatar}
        </div>

        <div>
          <div className="flex items-center gap-1.5">
            <span className="text-sm font-bold text-foreground">{owner.name}</span>

            {owner.verified && <CheckCircle size={14} className="text-primary fill-primary/20" />}
          </div>

          <div className="flex items-center gap-1 mt-0.5">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={`owner-star-${s}`}
                size={11}
                className={
                  s <= Math.round(owner.rating) ? 'text-accent fill-accent' : 'text-border'
                }
              />
            ))}

            <span className="text-xs text-muted-foreground ml-1 tabular-nums">
              {owner.rating} ({owner.reviewCount} отзывов)
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-2.5 mb-4">
        {[
          {
            icon: Briefcase,
            label: 'Заданий опубликовано',
            value: `${owner.tasksPosted}`,
          },
          {
            icon: Clock,
            label: 'Время ответа',
            value: owner.responseTime,
          },
          {
            icon: CheckCircle,
            label: 'На платформе с',
            value: owner.memberSince,
          },
        ].map((item) => (
          <div
            key={`owner-stat-${item.label}`}
            className="flex items-center justify-between text-xs"
          >
            <span className="flex items-center gap-1.5 text-muted-foreground font-medium">
              <item.icon size={12} />
              {item.label}
            </span>

            <span className="font-semibold text-foreground">{item.value}</span>
          </div>
        ))}
      </div>

      <button onClick={handleMessage} className="btn-primary w-full justify-center text-sm py-2.5">
        <MessageSquare size={15} />
        Написать сообщение
      </button>
    </div>
  );
}
