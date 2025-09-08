import { supabase } from '@/lib/supabase';

export interface AnalyticsData {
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
  topInterests: Array<{
    interest: string;
    count: number;
  }>;
  growthMetrics: {
    weekOverWeek: number;
    monthOverMonth: number;
  };
  geographicData?: Array<{
    location: string;
    count: number;
  }>;
}

export class AnalyticsService {
  static async getWaitlistAnalytics(): Promise<AnalyticsData> {
    if (!supabase) throw new Error('Supabase not configured');

    const { data: waitlistData, error } = await supabase
      .from('waitlist')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const thisWeek = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const lastWeek = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000);
    const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);

    // Calculate metrics
    const totalWaitlistEntries = waitlistData.length;
    
    const userTypeBreakdown = {
      clients: waitlistData.filter(entry => entry.user_type === 'client').length,
      salesReps: waitlistData.filter(entry => entry.user_type === 'sales-rep').length,
      investors: waitlistData.filter(entry => entry.user_type === 'investor').length,
    };

    const recentActivity = {
      today: waitlistData.filter(entry => new Date(entry.created_at) >= today).length,
      thisWeek: waitlistData.filter(entry => new Date(entry.created_at) >= thisWeek).length,
      thisMonth: waitlistData.filter(entry => new Date(entry.created_at) >= thisMonth).length,
    };

    // Calculate interests
    const interestCounts: { [key: string]: number } = {};
    waitlistData.forEach(entry => {
      if (entry.interests) {
        entry.interests.forEach((interest: string) => {
          interestCounts[interest] = (interestCounts[interest] || 0) + 1;
        });
      }
    });

    const topInterests = Object.entries(interestCounts)
      .map(([interest, count]) => ({ interest, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);

    // Calculate growth metrics
    const thisWeekCount = waitlistData.filter(entry => 
      new Date(entry.created_at) >= thisWeek
    ).length;
    const lastWeekCount = waitlistData.filter(entry => 
      new Date(entry.created_at) >= lastWeek && new Date(entry.created_at) < thisWeek
    ).length;

    const thisMonthCount = waitlistData.filter(entry => 
      new Date(entry.created_at) >= thisMonth
    ).length;
    const lastMonthCount = waitlistData.filter(entry => 
      new Date(entry.created_at) >= lastMonth && new Date(entry.created_at) < thisMonth
    ).length;

    const weekOverWeek = lastWeekCount > 0 ? ((thisWeekCount - lastWeekCount) / lastWeekCount) * 100 : 0;
    const monthOverMonth = lastMonthCount > 0 ? ((thisMonthCount - lastMonthCount) / lastMonthCount) * 100 : 0;

    return {
      totalWaitlistEntries,
      userTypeBreakdown,
      recentActivity,
      topInterests,
      growthMetrics: {
        weekOverWeek,
        monthOverMonth
      }
    };
  }

  static async getPageViews() {
    // This would integrate with your analytics service (Google Analytics, etc.)
    // For now, return mock data
    return {
      totalViews: 15420,
      uniqueVisitors: 8930,
      bounceRate: 32.5,
      avgSessionDuration: 245
    };
  }
}