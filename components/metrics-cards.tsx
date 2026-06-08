'use client';

import { TrendingUp, TrendingDown } from 'lucide-react';

interface MetricCardProps {
  label: string;
  value: string;
  trend: number;
  icon: React.ReactNode;
}

function MetricCard({ label, value, trend, icon }: MetricCardProps) {
  const isPositive = trend >= 0;

  return (
    <div className="metric-card group">
      <div className="flex items-start justify-between mb-4">
        <div className="p-2 rounded-lg bg-primary/20 group-hover:bg-primary/30 transition-colors">
          {icon}
        </div>
        <div className={`flex items-center gap-1 text-sm font-semibold ${isPositive ? 'text-success' : 'text-error'}`}>
          {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
          {Math.abs(trend)}%
        </div>
      </div>
      <h3 className="text-muted-foreground text-sm mb-2">{label}</h3>
      <p className="text-2xl font-bold text-foreground">{value}</p>
    </div>
  );
}

export function MetricsCards() {
  const metrics = [
    {
      label: 'Impressions',
      value: '2.4M',
      trend: 12,
      icon: <span className="text-primary text-xl">📊</span>,
    },
    {
      label: 'Click-Through Rate',
      value: '3.8%',
      trend: 8,
      icon: <span className="text-accent text-xl">🎯</span>,
    },
    {
      label: 'Cost Per Click',
      value: '$0.42',
      trend: -5,
      icon: <span className="text-primary text-xl">💰</span>,
    },
    {
      label: 'Conversion Rate',
      value: '2.1%',
      trend: 15,
      icon: <span className="text-accent text-xl">✨</span>,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric) => (
        <MetricCard key={metric.label} {...metric} />
      ))}
    </div>
  );
}
