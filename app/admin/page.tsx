'use client';

import { useEffect, useState, useCallback } from 'react';
import AdminLayout from '@/components/admin/layout/admin-layout';
import StatsCards from '@/components/admin/dashboard/stats-cards';
import Charts from '@/components/admin/dashboard/charts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AnalyticsService } from '@/lib/cms/analytics';
import { Calendar, Mail, Phone, ExternalLink } from 'lucide-react';

export default function AdminDashboard() {
  const [analyticsData, setAnalyticsData] = useState<any>(null);
  const [pageViews, setPageViews] = useState<any>(null);
  const [recentEntries, setRecentEntries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Load analytics data
      const analytics = await AnalyticsService.getWaitlistAnalytics();
      const pageViewsData = await AnalyticsService.getPageViews();

      setAnalyticsData(analytics);
      setPageViews(pageViewsData);

      // Generate mock activity data for charts
      const activityData = generateActivityData();

      setRecentEntries(activityData);
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
      setError(error?.message || 'Failed to load dashboard data. Please check your configuration.');
    } finally {
      setLoading(false);
    }
  }, []);

  const generateActivityData = () => {
    const data = [];
    for (let i = 29; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      data.push({
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        signups: Math.floor(Math.random() * 20) + 5
      });
    }
    return data;
  };

  // Default data structure to prevent null reference errors
  const defaultAnalyticsData = {
    totalWaitlistEntries: 0,
    userTypeBreakdown: {
      clients: 0,
      salesReps: 0,
      investors: 0
    },
    recentActivity: {
      today: 0,
      thisWeek: 0,
      thisMonth: 0
    },
    topInterests: [],
    growthMetrics: {
      weekOverWeek: 0,
      monthOverMonth: 0
    }
  };

  const defaultPageViews = {
    totalViews: 0,
    uniqueVisitors: 0,
    bounceRate: 0,
    avgSessionDuration: 0
  };

  const currentAnalyticsData = analyticsData || defaultAnalyticsData;
  const currentPageViews = pageViews || defaultPageViews;

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex flex-col items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-dark-teal mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </AdminLayout>
    );
  }

  if (error) {
    return (
      <AdminLayout>
        <div className="flex flex-col items-center justify-center h-64">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md text-center">
            <h3 className="text-lg font-semibold text-red-800 mb-2">Configuration Error</h3>
            <p className="text-red-600 mb-4">{error}</p>
            <div className="text-sm text-red-500">
              <p>To fix this:</p>
              <ol className="list-decimal list-inside mt-2 space-y-1">
                <li>Create a <code className="bg-red-100 px-1 rounded">.env.local</code> file</li>
                <li>Add your Supabase URL and anon key</li>
                <li>Restart the development server</li>
              </ol>
            </div>
            <Button 
              onClick={loadDashboardData} 
              className="mt-4 bg-red-600 hover:bg-red-700"
            >
              Retry
            </Button>
          </div>
        </div>
      </AdminLayout>
    );
  }

  const userTypeData = [
    { type: 'Clients', count: currentAnalyticsData.userTypeBreakdown.clients, color: '#213F4A' },
    { type: 'Sales Reps', count: currentAnalyticsData.userTypeBreakdown.salesReps, color: '#92C74A' },
    { type: 'Investors', count: currentAnalyticsData.userTypeBreakdown.investors, color: '#A8926A' }
  ];

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600 mt-1">Welcome back! Here's what's happening with your platform.</p>
          </div>
          <div className="mt-4 sm:mt-0">
            <Button className="bg-brand-dark-teal hover:bg-brand-dark-teal/90">
              <ExternalLink className="h-4 w-4 mr-2" />
              View Live Site
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <StatsCards data={currentAnalyticsData} pageViews={currentPageViews} />

        {/* Charts */}
        <Charts 
          userTypeData={userTypeData}
          interestsData={currentAnalyticsData.topInterests}
          activityData={recentEntries}
        />

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Signups</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* This would show actual recent entries */}
                {currentAnalyticsData.totalWaitlistEntries > 0 ? (
                  <div className="space-y-3">
                    <div className="text-sm text-gray-600">
                      Latest activity from your waitlist
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                        <span className="text-sm">Today</span>
                        <Badge variant="secondary">{currentAnalyticsData.recentActivity.today}</Badge>
                      </div>
                      <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                        <span className="text-sm">This Week</span>
                        <Badge variant="secondary">{currentAnalyticsData.recentActivity.thisWeek}</Badge>
                      </div>
                      <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                        <span className="text-sm">This Month</span>
                        <Badge variant="secondary">{currentAnalyticsData.recentActivity.thisMonth}</Badge>
                      </div>
                    </div>
                    <Button variant="outline" className="w-full mt-4" onClick={() => window.location.href = '/admin/waitlist'}>
                      View All Entries
                    </Button>
                  </div>
                ) : (
                  <div className="text-center text-gray-500 py-8">
                    <Mail className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                    <p>No signups yet</p>
                    <p className="text-sm">Recent signups will appear here</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start" onClick={() => window.location.href = '/admin/waitlist'}>
                  <Mail className="h-4 w-4 mr-2" />
                  Export Waitlist Data
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={() => window.location.href = '/admin/content'}>
                  <Calendar className="h-4 w-4 mr-2" />
                  Manage Content
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={() => window.location.href = '/admin/settings'}>
                  <Phone className="h-4 w-4 mr-2" />
                  Site Settings
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}