'use client';

import { Lightbulb, TrendingUp, AlertCircle } from 'lucide-react';

interface Insight {
  id: string;
  title: string;
  description: string;
  confidence: number;
  type: 'positive' | 'warning' | 'info';
  icon: React.ReactNode;
}

const insights: Insight[] = [
  {
    id: '1',
    title: 'High Performer Alert',
    description:
      'Your LinkedIn B2B campaign is underperforming. Consider increasing budget on Google Ads campaigns.',
    confidence: 94,
    type: 'warning',
    icon: <AlertCircle className="text-warning" />,
  },
  {
    id: '2',
    title: 'Optimization Opportunity',
    description:
      'CTR improved 15% this week. Consider scaling up successful ad creatives across other platforms.',
    confidence: 87,
    type: 'positive',
    icon: <TrendingUp className="text-success" />,
  },
  {
    id: '3',
    title: 'Budget Recommendation',
    description:
      'Reallocate $200 from paused campaigns to active high-ROI campaigns for better returns.',
    confidence: 76,
    type: 'info',
    icon: <Lightbulb className="text-accent" />,
  },
];

function InsightCard({ insight }: { insight: Insight }) {
  const bgColors = {
    positive: 'bg-success/10 border-success/30',
    warning: 'bg-warning/10 border-warning/30',
    info: 'bg-accent/10 border-accent/30',
  };

  return (
    <div className={`p-4 rounded-lg border glass-effect ${bgColors[insight.type]}`}>
      <div className="flex items-start gap-3 mb-3">
        <div className="mt-1">{insight.icon}</div>
        <div className="flex-1">
          <h4 className="font-semibold text-foreground">{insight.title}</h4>
          <div className="flex items-center gap-2 mt-1">
            <div className="h-1 flex-1 bg-white/10 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all ${
                  insight.type === 'positive'
                    ? 'bg-success'
                    : insight.type === 'warning'
                      ? 'bg-warning'
                      : 'bg-accent'
                }`}
                style={{ width: `${insight.confidence}%` }}
              />
            </div>
            <span className="text-xs font-semibold text-muted-foreground">{insight.confidence}%</span>
          </div>
        </div>
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed">{insight.description}</p>
    </div>
  );
}

export function AIInsights() {
  return (
    <div className="card-glass p-6 h-full">
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
          <h2 className="text-xl font-bold text-foreground">AI Insights</h2>
        </div>
        <p className="text-sm text-muted-foreground">Smart recommendations powered by machine learning</p>
      </div>

      {/* Insights Grid */}
      <div className="space-y-4">
        {insights.map((insight) => (
          <InsightCard key={insight.id} insight={insight} />
        ))}
      </div>

      {/* Footer */}
      <button className="w-full mt-6 px-4 py-2 rounded-lg bg-primary/20 hover:bg-primary/30 text-primary font-semibold transition-colors text-sm">
        View All Recommendations →
      </button>
    </div>
  );
}
