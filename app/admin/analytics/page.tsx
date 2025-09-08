'use client';

import { useEffect, useState } from 'react';
import AdminLayout from '@/components/admin/layout/admin-layout';
import Charts from '@/components/admin/dashboard/charts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { WaitlistService } from '@/lib/services/waitlist';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Eye, 
  Clock,
  Globe,
  Smartphone,
  Monitor
} from 'lucide-react';

export default function AnalyticsPage() {
  const [analyticsData, setAnalyticsData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAnalyticsData();
  }, []);

  const loadAnalyticsData = async () => {
    try {
      const data = await WaitlistService.getAnalytics();
      setAnalyticsData(data);
    } catch (error) {
      console.error('Failed to load analytics data:', error);
    } finally {
      setLoading(false);
    }
  };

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

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-dark-teal"></div>
        </div>
      </AdminLayout>
    );
  }

  const userTypeData = [
    { type: 'Clients', count: analyticsData.userTypeBreakdown.clients, color: '#213F4A' },
    { type: 'Sales Reps', count: analyticsData.userTypeBreakdown.salesReps, color: '#92C74A' },
    { type: 'Investors', count: analyticsData.userTypeBreakdown.investors, color: '#A8926A' }
  ];

  const activityData = generateActivityData();

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Analytics & Reports</h1>
          <p className="text-gray-600 mt-1">Detailed insights into your platform performance</p>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="audience">Audience</TabsTrigger>
            <TabsTrigger value="behavior">Behavior</TabsTrigger>
            <TabsTrigger value="conversion">Conversion</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Signups</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{analyticsData.totalWaitlistEntries}</div>
                  <p className="text-xs text-muted-foreground">
                    +{analyticsData.growthMetrics.weekOverWeek.toFixed(1)}% from last week
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Page Views</CardTitle>
                  <Eye className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">15,420</div>
                  <p className="text-xs text-muted-foreground">
                    +12.5% from last month
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">3.2%</div>
                  <p className="text-xs text-muted-foreground">
                    +0.5% from last month
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Avg. Session</CardTitle>
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">4:05</div>
                  <p className="text-xs text-muted-foreground">
                    -5.2% from last month
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Charts */}
            <Charts 
              userTypeData={userTypeData}
              interestsData={analyticsData.topInterests}
              activityData={activityData}
            />
          </TabsContent>

          <TabsContent value="audience" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>User Demographics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>Clients</span>
                      <div className="flex items-center gap-2">
                        <div className="w-32 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-brand-dark-teal h-2 rounded-full" 
                            style={{ width: `${(analyticsData.userTypeBreakdown.clients / analyticsData.totalWaitlistEntries) * 100}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium">{analyticsData.userTypeBreakdown.clients}</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Sales Reps</span>
                      <div className="flex items-center gap-2">
                        <div className="w-32 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-brand-light-green h-2 rounded-full" 
                            style={{ width: `${(analyticsData.userTypeBreakdown.salesReps / analyticsData.totalWaitlistEntries) * 100}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium">{analyticsData.userTypeBreakdown.salesReps}</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Investors</span>
                      <div className="flex items-center gap-2">
                        <div className="w-32 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-brand-light-brown h-2 rounded-full" 
                            style={{ width: `${(analyticsData.userTypeBreakdown.investors / analyticsData.totalWaitlistEntries) * 100}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium">{analyticsData.userTypeBreakdown.investors}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Device Types</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Monitor className="h-4 w-4" />
                        <span>Desktop</span>
                      </div>
                      <span className="font-semibold">65%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Smartphone className="h-4 w-4" />
                        <span>Mobile</span>
                      </div>
                      <span className="font-semibold">32%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Globe className="h-4 w-4" />
                        <span>Tablet</span>
                      </div>
                      <span className="font-semibold">3%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="behavior" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Top Interests by User Type</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <h4 className="font-semibold text-brand-dark-teal mb-3">Clients</h4>
                    <div className="space-y-2">
                      {analyticsData.topInterests.slice(0, 4).map((interest: any, index: number) => (
                        <div key={index} className="flex justify-between text-sm">
                          <span>{interest.interest}</span>
                          <span className="font-medium">{interest.count}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-brand-light-green mb-3">Sales Reps</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Lead generation</span>
                        <span className="font-medium">45</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Training</span>
                        <span className="font-medium">32</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Marketing tools</span>
                        <span className="font-medium">28</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-brand-light-brown mb-3">Investors</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Residential</span>
                        <span className="font-medium">38</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Commercial</span>
                        <span className="font-medium">25</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>REITs</span>
                        <span className="font-medium">18</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="conversion" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Conversion Funnel</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-blue-50 rounded">
                      <span>Page Views</span>
                      <span className="font-bold">15,420</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-green-50 rounded">
                      <span>Form Started</span>
                      <span className="font-bold">1,250 (8.1%)</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-brand-dark-teal/10 rounded">
                      <span>Form Completed</span>
                      <span className="font-bold">{analyticsData.totalWaitlistEntries} (3.2%)</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Growth Metrics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>Week over Week</span>
                      <Badge variant={analyticsData.growthMetrics.weekOverWeek > 0 ? 'default' : 'destructive'}>
                        {analyticsData.growthMetrics.weekOverWeek > 0 ? '+' : ''}{analyticsData.growthMetrics.weekOverWeek.toFixed(1)}%
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Month over Month</span>
                      <Badge variant={analyticsData.growthMetrics.monthOverMonth > 0 ? 'default' : 'destructive'}>
                        {analyticsData.growthMetrics.monthOverMonth > 0 ? '+' : ''}{analyticsData.growthMetrics.monthOverMonth.toFixed(1)}%
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>This Week</span>
                      <span className="font-semibold">{analyticsData.recentActivity.thisWeek}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>This Month</span>
                      <span className="font-semibold">{analyticsData.recentActivity.thisMonth}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  );
}