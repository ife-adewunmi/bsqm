import { FeaturesData } from './types';

export const featuresData: FeaturesData = {
  badge: {
    icon: 'Building',
    text: 'Comprehensive Services'
  },
  title: 'Agricultural & Real Estate Solutions',
  description: 'From farmland management to urban property investment, we provide specialised services for every stakeholder in the agricultural and real estate ecosystem.',
  tabs: {
    clients: {
      title: 'For Clients',
      subtitle: 'Property Owners & Farmers',
      services: [
        {
          icon: 'Sprout',
          title: 'Agricultural Services',
          description: 'Complete farming solutions from land preparation to harvest management',
          features: [
            'Land valuation & due diligence',
            'Crop planning & management',
            'Harvest optimisation',
            'Soil analysis & testing'
          ]
        },
        {
          icon: 'FileText',
          title: 'Documentation & Legal',
          description: 'Comprehensive legal support and documentation services',
          features: [
            'Land status verification',
            'Legal documentation',
            'Compliance support',
            'Title deed processing'
          ]
        },
        {
          icon: 'Building',
          title: 'Property Services',
          description: 'End-to-end real estate solutions for buyers and sellers',
          features: [
            'Property search & listing',
            'Market analysis',
            'Transaction support',
            'Property management'
          ]
        }
      ]
    },
    salesReps: {
      title: 'For Sales Reps',
      subtitle: 'Real Estate Professionals',
      services: [
        {
          icon: 'Users',
          title: 'Client Network Access',
          description: 'Connect with verified agricultural and real estate clients',
          features: [
            'Curated client database',
            'Lead qualification',
            'Referral system',
            'Client matching algorithm'
          ]
        },
        {
          icon: 'BarChart3',
          title: 'Advanced Tools',
          description: 'Professional tools for agricultural and property sales',
          features: [
            'Market analytics',
            'Valuation tools',
            'Performance tracking',
            'CRM integration'
          ]
        },
        {
          icon: 'Briefcase',
          title: 'Training & Support',
          description: 'Comprehensive training in agricultural and real estate sectors',
          features: [
            'Industry expertise',
            'Sales methodology',
            'Ongoing mentorship',
            'Certification programs'
          ]
        }
      ]
    },
    investors: {
      title: 'For Investors',
      subtitle: 'Investment Partners',
      services: [
        {
          icon: 'TrendingUp',
          title: 'Curated Investment Portfolio',
          description: 'Carefully selected agricultural and real estate opportunities',
          features: [
            'Due diligence reports',
            'Risk assessment',
            'Return projections',
            'Market trend analysis'
          ]
        },
        {
          icon: 'Calculator',
          title: 'Expert Consultancy',
          description: 'Data-driven insights from our experienced investment team',
          features: [
            'Market analysis',
            'Investment strategy',
            'Portfolio optimisation',
            'Risk management'
          ]
        },
        {
          icon: 'ShoppingCart',
          title: 'Resale Marketplace',
          description: 'Efficient platform for property and agricultural asset trading',
          features: [
            'Easy listing process',
            'Verified buyers',
            'Secure transactions',
            'Market liquidity'
          ]
        }
      ]
    }
  }
};