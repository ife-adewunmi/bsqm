import { WaitlistData } from './types';

export const waitlistData: WaitlistData = {
  badge: {
    icon: 'Sprout',
    text: 'Early Access Program'
  },
  title: 'Join the Evolution',
  description: 'Be among the first to access our comprehensive agricultural and real estate product. Choose your role and get tailored early access benefits.',
  tabs: {
    client: {
      title: 'Client',
      subtitle: 'Property Owner',
      description: 'Get early access to our comprehensive agricultural and real estate services',
      interests: [
        'Agricultural land management',
        'Property buying/selling',
        'Land valuation services',
        'Legal documentation',
        'Investment opportunities',
        'Resale marketplace'
      ]
    },
    salesRep: {
      title: 'Sales Rep',
      subtitle: 'Professional',
      description: 'Join our network of professional real estate and agricultural sales experts',
      interests: [
        'Agricultural property sales',
        'Residential real estate',
        'Commercial properties',
        'Lead generation tools',
        'Training programs',
        'Commission opportunities'
      ]
    },
    investor: {
      title: 'Investor',
      subtitle: 'Partner',
      description: 'Access curated investment opportunities in agriculture and real estate',
      interests: [
        'Agricultural investments',
        'Residential properties',
        'Commercial real estate',
        'Land development',
        'Portfolio management',
        'Market analysis'
      ]
    }
  }
};
