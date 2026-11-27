'use client';

import React, { useState } from 'react';
import { Star, ChevronDown, ChevronUp, CheckCircle, MessageSquare } from 'lucide-react';
import Link from 'next/link';

const applicants = [
  {
    id: 'applicant-001',
    name: 'Данияр Исаков',
    avatar: 'ДИ',
    rating: 4.9,
    reviewCount: 23,
    completedTasks: 31,
    proposedBudget: 1100,
    proposedDays: 2,
    coverLetter:
      'Здравствуйте! Я студент 4-го курса КРСУ по специальности "Экономика". Писал курсовые для одногруппников, есть опыт оформления по ГОСТ. Готов выполнить за 2 дня.',
    skills: ['Экономика', 'ГОСТ', 'Word'],
    appliedAgo: '1 час назад',
  },
  {
    id: 'applicant-002',
    name: 'Айнур Токтосунова',
    avatar: 'АТ',
    rating: 4.7,
    reviewCount: 11,
    completedTasks: 14,
    proposedBudget: 1200,
    proposedDays: 3,
    coverLetter:
      'Привет! Я магистрант по экономике, специализируюсь на МСБ. Тема мне хорошо знакома, есть готовые материалы по данной теме. Антиплагиат гарантирую.',
    skills: ['Экономика', 'Научные статьи', 'Антиплагиат'],
    appliedAgo: '2 часа назад',
  },
  {
    id: 'applicant-003',
    name: 'Бакыт Жолдошев',
    avatar: 'БЖ',
    rating: 4.5,
    reviewCount: 7,
    completedTasks: 9,
    proposedBudget: 950,
    proposedDays: 3,
    coverLetter:
      'Добрый день! Я преподаватель экономики в колледже, пишу академические работы уже 3 года. Могу выполнить качественно и в срок.',
    skills: ['Экономика', 'Написание текстов'],
    appliedAgo: '4 часа назад',
  },
  {
    id: 'applicant-004',
    name: 'Жылдыз Мамытова',
    avatar: 'ЖМ',
    rating: 4.6,
    reviewCount: 18,
    completedTasks: 22,
    proposedBudget: 1300,
    proposedDays: 2,
    coverLetter:
      'Здравствуйте! Опыт написания курсовых и дипломных работ — 5 лет. Работаю быстро и качественно. Оригинальность 75%+ гарантирую.',
    skills: ['Экономика', 'ГОСТ', 'Антиплагиат', 'Word'],
    appliedAgo: '5 часов назад',
  },
];

interface ApplicantsListProps {
  taskId: string;
  applicantCount: number;
}

export default function ApplicantsList({
  taskId: _taskId,
  applicantCount,
}: ApplicantsListProps) {
  const [expanded, setExpanded] = useState(false);
  const [selectedApplicant, setSelectedApplicant] = useState<string | null>(null);
  const visible = expanded ? applicants : applicants.slice(0, 2);

  return (
    <div className="card-base p-6">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-base font-bold text-foreground">
          Отклики
          <span className="ml-2 text-sm font-semibold text-muted-foreground tabular-nums">
            ({applicantCount})
          </span>
        </h2>
        <Link href="/login-registration" className="text-xs text-primary font-semibold hover:underline">
          Войти чтобы видеть все
        </Link>
      </div>

      <div className="space-y-4">
        {visible.map((applicant) => (
          <div
            key={applicant.id}
            className={`border rounded-2xl p-4 transition-all duration-200 ${
              selectedApplicant === applicant.id
                ? 'border-primary bg-secondary/40'
                : 'border-border hover:border-primary/30'
            }`}
          >
            <div className="flex items-start gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                {applicant.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold text-foreground">{applicant.name}</p>
                    <div className="flex items-center gap-1 mt-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={`app-star-${applicant.id}-${s}`}
                          size={10}
                          className={
                            s <= Math.round(applicant.rating)
                              ? 'text-accent fill-accent'
                              : 'text-border'
                          }
                        />
                      ))}
                      <span className="text-xs text-muted-foreground ml-1 tabular-nums">
                        {applicant.rating} · {applicant.reviewCount} отзывов
                      </span>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="text-sm font-extrabold text-primary tabular-nums">
                      {applicant.proposedBudget.toLocaleString('ru-RU')} KGS
                    </div>
                    <div className="text-xs text-muted-foreground">{applicant.proposedDays} дня</div>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-xs text-muted-foreground leading-relaxed mb-3 line-clamp-3">
              {applicant.coverLetter}
            </p>

            <div className="flex flex-wrap gap-1 mb-3">
              {applicant.skills.map((skill) => (
                <span
                  key={`app-skill-${applicant.id}-${skill}`}
                  className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-lg font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">{applicant.appliedAgo}</span>
              <div className="flex items-center gap-2">
                <Link
                  href="/login-registration"
                  className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground border border-border px-3 py-1.5 rounded-xl hover:border-primary/40 hover:text-primary transition-all duration-150"
                >
                  <MessageSquare size={12} />
                  Написать
                </Link>
                <button
                  onClick={() =>
                    setSelectedApplicant(selectedApplicant === applicant.id ? null : applicant.id)
                  }
                  className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl transition-all duration-150 ${
                    selectedApplicant === applicant.id
                      ? 'bg-success/10 text-success border border-success/20'
                      : 'bg-primary text-white hover:opacity-90'
                  }`}
                >
                  <CheckCircle size={12} />
                  {selectedApplicant === applicant.id ? 'Выбран' : 'Выбрать'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {applicants.length > 2 && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="w-full mt-4 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-border text-sm font-semibold text-muted-foreground hover:border-primary/40 hover:text-primary transition-all duration-150"
        >
          {expanded ? (
            <>
              Скрыть <ChevronUp size={15} />
            </>
          ) : (
            <>
              Показать все {applicants.length} отклика <ChevronDown size={15} />
            </>
          )}
        </button>
      )}
    </div>
  );
}
