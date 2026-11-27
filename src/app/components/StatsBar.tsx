import React from 'react';

const stats = [
  { label: 'Активных заданий', value: '318', suffix: '' },
  { label: 'Зарегистрировано', value: '2 430', suffix: ' чел.' },
  { label: 'Заданий выполнено', value: '1 190', suffix: '' },
  { label: 'Средний бюджет', value: '850', suffix: ' KGS' },
];

export default function StatsBar() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats?.map((stat) => (
        <div key={`stat-${stat?.label}`} className="card-base p-5 text-center">
          <div className="text-2xl font-extrabold text-primary tabular-nums">
            {stat?.value}
            <span className="text-sm font-semibold text-muted-foreground">{stat?.suffix}</span>
          </div>
          <div className="text-xs text-muted-foreground mt-1 font-medium">{stat?.label}</div>
        </div>
      ))}
    </div>
  );
}
