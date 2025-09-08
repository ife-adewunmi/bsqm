import { FooterData } from './types';

export const footerData: FooterData = {
  company: {
    name: 'Beyond Square Metre',
    description: 'Building beyond conventional boundaries. Connecting visionary buyers, sellers, and investors.',
    social: [
      { name: 'Facebook', icon: 'Facebook', url: '#' },
      { name: 'Twitter', icon: 'Twitter', url: '#' },
      { name: 'Instagram', icon: 'Instagram', url: '#' },
      { name: 'LinkedIn', icon: 'Linkedin', url: '#' }
    ]
  },
  newsletter: {
    title: 'Stay Updated',
    description: 'Get the latest real estate news, market insights, and exclusive opportunities.',
    placeholder: 'Enter your email',
    buttonText: 'Subscribe'
  },
  links: {
    quickLinks: [
      { name: 'About Us', href: '#' },
      { name: 'Services', href: '#' },
      { name: 'Properties', href: '#' },
      { name: 'Agents', href: '#' },
      { name: 'Blog', href: '#' }
    ],
    services: [
      { name: 'Buy Property', href: '#' },
      { name: 'Sell Property', href: '#' },
      { name: 'Rent Property', href: '#' },
      { name: 'Investment', href: '#' },
      { name: 'Property Management', href: '#' }
    ]
  },
  contact: {
    address: '123 Real Estate Ave, City, State 12345',
    phone: '+1 (555) 123-4567',
    email: 'info@beyondsquaremetre.com'
  },
  legal: [
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' },
    { name: 'Cookie Policy', href: '#' }
  ]
};
