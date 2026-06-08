'use client';

import { useState } from 'react';
import { ArrowUpDown, ChevronDown } from 'lucide-react';

interface Campaign {
  id: string;
  name: string;
  platform: string;
  status: 'active' | 'paused' | 'completed';
  budget: number;
  spent: number;
  impressions: number;
  clicks: number;
}

const campaignsData: Campaign[] = [
  {
    id: '1',
    name: 'Summer Sale Campaign',
    platform: 'Google Ads',
    status: 'active',
    budget: 5000,
    spent: 3200,
    impressions: 125000,
    clicks: 4800,
  },
  {
    id: '2',
    name: 'Brand Awareness Q2',
    platform: 'Facebook',
    status: 'active',
    budget: 3000,
    spent: 2100,
    impressions: 89000,
    clicks: 2100,
  },
  {
    id: '3',
    name: 'LinkedIn B2B Outreach',
    platform: 'LinkedIn',
    status: 'paused',
    budget: 2000,
    spent: 1500,
    impressions: 45000,
    clicks: 890,
  },
  {
    id: '4',
    name: 'Retargeting - Cart Abandoners',
    platform: 'Google Ads',
    status: 'active',
    budget: 1500,
    spent: 1200,
    impressions: 34000,
    clicks: 1560,
  },
  {
    id: '5',
    name: 'Holiday Season Promo',
    platform: 'Facebook',
    status: 'completed',
    budget: 4000,
    spent: 4000,
    impressions: 156000,
    clicks: 6200,
  },
];

export function CampaignTable() {
  const [sortBy, setSortBy] = useState<keyof Campaign>('name');

  const statusColors = {
    active: 'bg-success/20 text-success border border-success/30',
    paused: 'bg-warning/20 text-warning border border-warning/30',
    completed: 'bg-muted/20 text-muted border border-muted/30',
  };

  const platformColors = {
    'Google Ads': 'text-blue-400',
    'Facebook': 'text-blue-500',
    'LinkedIn': 'text-blue-600',
  };

  const sortedData = [...campaignsData].sort((a, b) => {
    const aVal = a[sortBy];
    const bVal = b[sortBy];
    if (typeof aVal === 'string') {
      return aVal.localeCompare(bVal as string);
    }
    return (aVal as number) - (bVal as number);
  });

  const formatCurrency = (value: number) => `$${value.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
  const formatNumber = (value: number) => value.toLocaleString('en-US');

  return (
    <div className="card-glass p-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-foreground">Active Campaigns</h2>
        <p className="text-sm text-muted-foreground mt-1">Manage and monitor your marketing campaigns</p>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10">
              <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                <button
                  onClick={() => setSortBy('name')}
                  className="flex items-center gap-2 hover:text-foreground transition-colors"
                >
                  Campaign <ArrowUpDown size={14} />
                </button>
              </th>
              <th className="text-left px-4 py-3 font-semibold text-muted-foreground">Platform</th>
              <th className="text-left px-4 py-3 font-semibold text-muted-foreground">Status</th>
              <th className="text-right px-4 py-3 font-semibold text-muted-foreground">Budget</th>
              <th className="text-right px-4 py-3 font-semibold text-muted-foreground">Impressions</th>
              <th className="text-right px-4 py-3 font-semibold text-muted-foreground">Clicks</th>
            </tr>
          </thead>
          <tbody>
            {sortedData.map((campaign) => (
              <tr
                key={campaign.id}
                className="border-b border-white/5 hover:bg-white/5 transition-colors"
              >
                <td className="px-4 py-4 font-medium text-foreground">{campaign.name}</td>
                <td className={`px-4 py-4 ${platformColors[campaign.platform as keyof typeof platformColors]}`}>
                  {campaign.platform}
                </td>
                <td className="px-4 py-4">
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${statusColors[campaign.status]
                      }`}
                  >
                    {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
                  </span>
                </td>
                <td className="px-4 py-4 text-right text-foreground">
                  {formatCurrency(campaign.budget)}
                </td>
                <td className="px-4 py-4 text-right text-foreground">
                  {formatNumber(campaign.impressions)}
                </td>
                <td className="px-4 py-4 text-right">
                  <span className="text-accent font-semibold">{formatNumber(campaign.clicks)}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
