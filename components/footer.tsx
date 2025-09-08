'use client';

import { useState } from 'react';
import { footerData } from '@/data/footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Building, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { NewsletterFormData, newsletterSchema } from '@/lib/validations/newsletter';

const iconMap = {
  Facebook,
  Twitter,
  Instagram,
  Linkedin
};

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setIsLoading(true);

    try {
      const validatedData = newsletterSchema.parse({ email });
      
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validatedData),
      });

      const result = await response.json();

      if (response.ok) {
        setMessage('Successfully subscribed to newsletter!');
        setEmail('');
      } else {
        throw new Error(result.error || 'Failed to subscribe');
      }
    } catch (error: any) {
      setError(error.message || 'Failed to subscribe');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <footer className="bg-brand-dark-teal dark:bg-gray-900 text-white">
      {/* Newsletter Section */}
      <div className="border-b border-brand-dark-teal/80 dark:border-gray-800">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-4">{footerData.newsletter.title}</h3>
            <p className="text-gray-400 mb-6">
              {footerData.newsletter.description}
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input 
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={footerData.newsletter.placeholder}
                required
                className="bg-brand-dark-teal/50 dark:bg-gray-800 border-brand-dark-teal/30 dark:border-gray-700 text-white placeholder-gray-400"
              />
              <Button 
                type="submit" 
                disabled={isLoading}
                className="bg-brand-light-green hover:bg-brand-light-green/90 text-brand-dark-teal"
              >
                {isLoading ? 'Subscribing...' : footerData.newsletter.buttonText}
              </Button>
            </form>
            {message && <p className="text-green-400 text-sm mt-2">{message}</p>}
            {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Building className="h-8 w-8 text-brand-light-green" />
              <span className="text-xl font-bold">{footerData.company.name}</span>
            </div>
            <p className="text-gray-400">
              {footerData.company.description}
            </p>
            <div className="flex space-x-4">
              {footerData.company.social.map((social) => {
                const IconComponent = iconMap[social.icon as keyof typeof iconMap];
                return (
                  <Button key={social.name} variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                    <IconComponent className="h-5 w-5" />
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              {footerData.links.quickLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-white transition-colors">{link.name}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400">
              {footerData.links.services.map((service) => (
                <li key={service.name}>
                  <a href={service.href} className="hover:text-white transition-colors">{service.name}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3 text-gray-400">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>{footerData.contact.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>{footerData.contact.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>{footerData.contact.email}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-brand-dark-teal/80 dark:border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 {footerData.company.name}. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              {footerData.legal.map((legal) => (
                <a key={legal.name} href={legal.href} className="text-gray-400 hover:text-white text-sm transition-colors">
                  {legal.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
