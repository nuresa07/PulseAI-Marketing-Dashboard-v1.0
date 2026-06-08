'use client';

import { useState } from 'react';
import { Sidebar } from '@/components/sidebar';
import { Header } from '@/components/header';
import { MetricsCards } from '@/components/metrics-cards';
import { PerformanceChart } from '@/components/performance-chart';
import { CampaignTable } from '@/components/campaign-table';
import { AIInsights } from '@/components/ai-insights';
import { Chatbot } from '@/components/chatbot';

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

      {/* Main Content */}
      <main className="flex-1 lg:ml-60 p-4 md:p-6 overflow-auto">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2 text-foreground">Welcome back</h1>
            <p className="text-muted-foreground">Here&apos;s your marketing performance overview</p>
          </div>

          {/* Metrics Grid */}
          <MetricsCards />

          {/* Charts and Table */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Performance Chart - Takes 2 columns on larger screens */}
            <div className="lg:col-span-2">
              <PerformanceChart />
            </div>

            {/* AI Insights - Takes 1 column */}
            <AIInsights />
          </div>

          {/* Campaign Table */}
          <CampaignTable />
        </div>
      </main>

      {/* Chatbot */}
      <Chatbot />
    </div>
  );
}
