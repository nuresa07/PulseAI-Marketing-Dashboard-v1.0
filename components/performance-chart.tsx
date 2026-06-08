'use client';

import { useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const data = [
  { date: 'May 1', impressions: 45000, clicks: 2100 },
  { date: 'May 5', impressions: 52000, clicks: 2450 },
  { date: 'May 10', impressions: 48000, clicks: 2200 },
  { date: 'May 15', impressions: 61000, clicks: 2890 },
  { date: 'May 20', impressions: 55000, clicks: 2650 },
  { date: 'May 25', impressions: 68000, clicks: 3100 },
  { date: 'May 30', impressions: 72000, clicks: 3400 },
  { date: 'Jun 1', impressions: 75000, clicks: 3600 },
  { date: 'Jun 3', impressions: 78000, clicks: 3720 },
];

export function PerformanceChart() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'All Platforms' },
    { id: 'google', label: 'Google Ads' },
    { id: 'facebook', label: 'Facebook' },
    { id: 'linkedin', label: 'LinkedIn' },
  ];

  return (
    <div className="card-glass p-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        <div>
          <h2 className="text-xl font-bold text-foreground">Campaign Performance</h2>
          <p className="text-sm text-muted-foreground mt-1">30-day impressions and clicks trend</p>
        </div>

        {/* Platform Filters */}
        <div className="flex gap-2 flex-wrap">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeFilter === filter.id
                  ? 'bg-primary/30 text-primary border border-primary/50'
                  : 'bg-white/5 text-muted border border-white/10 hover:bg-white/10'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255, 255, 255, 0.1)"
              vertical={false}
            />
            <XAxis
              dataKey="date"
              stroke="rgba(255, 255, 255, 0.3)"
              style={{ fontSize: '12px' }}
            />
            <YAxis
              stroke="rgba(255, 255, 255, 0.3)"
              style={{ fontSize: '12px' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(12, 8, 40, 0.8)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '8px',
                boxShadow: '0 0 30px rgba(139, 92, 246, 0.2)',
              }}
              labelStyle={{ color: '#ffffff' }}
            />
            <Legend
              wrapperStyle={{ paddingTop: '20px' }}
              iconType="line"
            />
            <Line
              type="monotone"
              dataKey="impressions"
              stroke="#8B5CF6"
              dot={false}
              strokeWidth={2}
              isAnimationActive={true}
            />
            <Line
              type="monotone"
              dataKey="clicks"
              stroke="#06B6D4"
              dot={false}
              strokeWidth={2}
              isAnimationActive={true}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
