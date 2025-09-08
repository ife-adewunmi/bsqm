import { HeroData } from './types';

export const heroData: HeroData = {
  badge: {
    icon: 'Sprout',
    text: 'Coming Soon - Agricultural & Real Estate Platform'
  },
  title: {
    main: 'Beyond Square',
    highlight: 'Metre'
  },
  description: 'From farmland to urban properties, we\'re building the complete ecosystem for agricultural services, real estate investment, and property management.',
  buttons: {
    primary: {
      text: 'Join Early Access',
      action: 'waitlist'
    },
    secondary: {
      text: 'Explore Services',
      action: 'services'
    }
  },
  valuePropositions: [
    {
      icon: 'Sprout',
      title: 'Agricultural Services',
      description: 'Complete farming solutions from valuation to harvest'
    },
    {
      icon: 'Building',
      title: 'Real Estate Hub',
      description: 'Buy, sell, and invest in properties with confidence'
    },
    {
      icon: 'TrendingUp',
      title: 'Smart Investment',
      description: 'Curated portfolios for maximum returns'
    }
  ]
};
