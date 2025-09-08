'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  TrendingUp, 
  Building, 
  DollarSign, 
  ArrowUpIcon, 
  ArrowDownIcon,
  Eye,
  Clock
} from 'lucide-react';

interface StatsCardsProps {
  data: {
    totalWaitlistEntries: number;
    userTypeBreakdown: {
      clients: number;
      salesReps: number;
      investors: number;
    };
    recentActivity: {
      today: number;
      thisWeek: number;
      thisMonth: number;
    };
    growthMetrics: {
      weekOverWeek: number;
      monthOverMonth: number;
    };
  };
  pageViews?: {
    totalViews: number;
    uniqueVisitors: number;
    bounceRate: number;
    avgSessionDuration: number;
  };
}

export default function StatsCards({ data, pageViews }: StatsCardsProps) {
  const stats = [
    {
      title: 'Total Waitlist',
      value: data.totalWaitlistEntries.toLocaleString(),
      change: data.growthMetrics.weekOverWeek,
      changeLabel: 'from last week',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Clients',
      value: data.userTypeBreakdown.clients.toLocaleString(),
      change: ((data.userTypeBreakdown.clients / data.totalWaitlistEntries) * 100),
      changeLabel: 'of total',
      icon: Building,
      color: 'text-brand-dark-teal',
      bgColor: 'bg-teal-50',
      isPercentage: true
    },
    {
      title: 'Sales Reps',
      value: data.userTypeBreakdown.salesReps.toLocaleString(),
      change: ((data.userTypeBreakdown.salesReps / data.totalWaitlistEntries) * 100),
      changeLabel: 'of total',
      icon: TrendingUp,
      color: 'text-brand-light-green',
      bgColor: 'bg-green-50',
      isPercentage: true
    },
    {
      title: 'Investors',
      value: data.userTypeBreakdown.investors.toLocaleString(),
      change: ((data.userTypeBreakdown.investors / data.totalWaitlistEntries) * 100),
      changeLabel: 'of total',
      icon: DollarSign,
      color: 'text-brand-light-brown',
      bgColor: 'bg-amber-50',
      isPercentage: true
    }
  ];

  if (pageViews) {
    stats.push(
      {
        title: 'Page Views',
        value: pageViews.totalViews.toLocaleString(),
        change: 12.5,
        changeLabel: 'from last month',
        icon: Eye,
        color: 'text-purple-600',
        bgColor: 'bg-purple-50'
      },
      {
        title: 'Avg. Session',
        value: `${Math.floor(pageViews.avgSessionDuration / 60)}:${(pageViews.avgSessionDuration % 60).toString().padStart(2, '0')}`,
        change: -5.2,
        changeLabel: 'from last month',
        icon: Clock,
        color: 'text-orange-600',
        bgColor: 'bg-orange-50'
      }
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <Card key={index} className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              {stat.title}
            </CardTitle>
            <div className={`p-2 rounded-lg ${stat.bgColor}`}>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900 mb-1">
              {stat.value}
            </div>
            <div className="flex items-center text-sm">
              {stat.change !== undefined && (
                <>
                  {stat.change > 0 ? (
                    <ArrowUpIcon className="h-4 w-4 text-green-500 mr-1" />
                  ) : (
                    <ArrowDownIcon className="h-4 w-4 text-red-500 mr-1" />
                  )}
                  <span className={stat.change > 0 ? 'text-green-600' : 'text-red-600'}>
                    {stat.isPercentage ? stat.change.toFixed(1) : Math.abs(stat.change).toFixed(1)}%
                  </span>
                  <span className="text-gray-500 ml-1">{stat.changeLabel}</span>
                </>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}