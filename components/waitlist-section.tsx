'use client';

import { useState } from 'react';
import { waitlistData } from '@/data/waitlist';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Mail, Phone, User, CheckCircle, Building, Users, TrendingUp, Sprout } from 'lucide-react';
import { WaitlistFormData, waitlistSchema } from '@/lib/validations/waitlist';

export default function WaitlistSection() {
  const [activeTab, setActiveTab] = useState('client');
  const [formData, setFormData] = useState<WaitlistFormData>({
    name: '',
    email: '',
    phone: '',
    userType: 'client',
    interests: [],
    message: ''
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setIsLoading(true);
    
    try {
      // Validate form data
      const validatedData = waitlistSchema.parse({ 
        ...formData, 
        userType: activeTab as 'client' | 'salesRep' | 'investor'
      });

      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(validatedData),
      });

      const result = await response.json();
      
      if (response.ok) {
        setIsSubmitted(true);
        setTimeout(() => {
          setIsSubmitted(false);
          setFormData({
            name: '',
            email: '',
            phone: '',
            userType: activeTab as any,
            interests: [],
            message: ''
          });
        }, 3000);
      } else {
        throw new Error(result.error || 'Failed to submit');
      }
    } catch (error: any) {
      console.error('Error submitting form:', error);
      if (error.errors) {
        // Zod validation errors
        const fieldErrors: Record<string, string> = {};
        error.errors.forEach((err: any) => {
          fieldErrors[err.path[0]] = err.message;
        });
        setErrors(fieldErrors);
      } else {
        setErrors({ general: error.message || 'Failed to submit form' });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleInterestChange = (interest: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      interests: checked 
        ? [...(prev.interests || []), interest]
        : (prev.interests || []).filter(i => i !== interest)
    }));
  };

  const getCurrentTabData = () => {
    return waitlistData.tabs[activeTab as keyof typeof waitlistData.tabs];
  };

  const currentTabData = getCurrentTabData();

  const getTabColor = (tab: string) => {
    switch (tab) {
      case 'client': return 'data-[state=active]:border-b-brand-dark-teal data-[state=active]:dark:border-b-brand-dark-teal';
      case 'salesRep': return 'data-[state=active]:border-b-brand-light-green data-[state=active]:dark:border-b-brand-light-green';
      case 'investor': return 'data-[state=active]:border-b-brand-light-brown data-[state=active]:dark:border-b-brand-light-brown';
      default: return '';
    }
  };

  const getBorderStyle = () => 'rounded-none border-b-4 border-b-white dark:border-b-gray-700 hover:border-b-gray-300 dark:hover:border-b-gray-200';

  if (isSubmitted) {
    return (
      <section id="waitlist" className="py-20 bg-gradient-to-br from-brand-dark-teal/5 to-brand-light-green/5 dark:from-gray-900 dark:to-gray-800">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <Card className="border-green-200 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 shadow-xl">
              <CardContent className="pt-8 pb-8">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="h-12 w-12 text-green-600" />
                </div>
                <h3 className="text-3xl font-bold text-green-800 dark:text-green-400 mb-4">Welcome to the Future!</h3>
                <p className="text-green-700 dark:text-green-300 text-lg leading-relaxed">
                  Thank you for joining our early access program. You'll be among the first to experience our revolutionary agricultural and real estate platform when we launch.
                </p>
                <div className="mt-6 p-4 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                  <p className="text-green-600 dark:text-green-400 font-medium">
                    🌱 We'll keep you updated on our progress and notify you when early access begins!
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="waitlist" className="py-20 bg-gradient-to-br from-brand-dark-teal/5 to-brand-light-green/5 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-brand-light-green/20 px-4 py-2 rounded-full text-brand-light-green text-sm font-medium mb-6">
              <Sprout className="h-4 w-4" />
              {waitlistData.badge.text}
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              {waitlistData.title}
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              {waitlistData.description}
            </p>
          </div>

          <Card className="shadow-2xl border-0 bg-gradient-to-br from-white to-gray-50/50 dark:from-gray-800 dark:to-gray-900/50 backdrop-blur-sm">
            <CardContent className="p-8">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-3 mb-8 h-auto bg-white dark:bg-gray-700 shadow-lg p-0">
                  <TabsTrigger 
                    value="client" 
                    className={`flex flex-col items-center gap-2 py-4 px-6 transition-all ${getBorderStyle()} ${getTabColor('client')}`}
                  >
                    <Building className="h-6 w-6" />
                    <div className="text-center">
                      <div className="font-semibold">{waitlistData.tabs.client.title}</div>
                      <div className="text-xs opacity-70">{waitlistData.tabs.client.subtitle}</div>
                    </div>
                  </TabsTrigger>
                  <TabsTrigger 
                    value="salesRep" 
                    className={`flex flex-col items-center gap-2 py-4 px-6 transition-all ${getBorderStyle()} ${getTabColor('salesRep')}`}
                  >
                    <Users className="h-6 w-6" />
                    <div className="text-center">
                      <div className="font-semibold">{waitlistData.tabs.salesRep.title}</div>
                      <div className="text-xs opacity-70">{waitlistData.tabs.salesRep.subtitle}</div>
                    </div>
                  </TabsTrigger>
                  <TabsTrigger 
                    value="investor" 
                    className={`flex flex-col items-center gap-2 py-4 px-6 transition-all ${getBorderStyle()} ${getTabColor('investor')}`}
                  >
                    <TrendingUp className="h-6 w-6" />
                    <div className="text-center">
                      <div className="font-semibold">{waitlistData.tabs.investor.title}</div>
                      <div className="text-xs opacity-70">{waitlistData.tabs.investor.subtitle}</div>
                    </div>
                  </TabsTrigger>
                </TabsList>

                <TabsContent value={activeTab} className="mt-0">
                  <div className="text-center mb-8">
                    <p className="text-lg text-gray-600 dark:text-gray-300">{currentTabData.description}</p>
                  </div>

                  {errors.general && (
                    <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                      <p className="text-red-600 dark:text-red-400 text-sm">{errors.general}</p>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Contact Information */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name" className="flex items-center gap-2 text-base font-medium">
                          <User className="h-4 w-4" />
                          Full Name
                        </Label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                          required
                          className={`h-12 text-base ${errors.name ? 'border-red-500' : ''}`}
                          placeholder="Enter your full name"
                        />
                        {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="email" className="flex items-center gap-2 text-base font-medium">
                          <Mail className="h-4 w-4" />
                          Email Address
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                          required
                          className={`h-12 text-base ${errors.email ? 'border-red-500' : ''}`}
                          placeholder="your.email@example.com"
                        />
                        {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone" className="flex items-center gap-2 text-base font-medium">
                        <Phone className="h-4 w-4" />
                        Phone Number
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                        className={`h-12 text-base ${errors.phone ? 'border-red-500' : ''}`}
                        placeholder="+1 (555) 123-4567"
                      />
                      {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}
                    </div>

                    {/* Interests */}
                    <div className="space-y-4">
                      <Label className="text-base font-medium">Areas of Interest:</Label>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {currentTabData.interests.map((interest) => (
                          <div key={interest} className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                            <Checkbox
                              id={interest}
                              checked={formData.interests?.includes(interest)}
                              onCheckedChange={(checked) => handleInterestChange(interest, checked as boolean)}
                            />
                            <Label htmlFor={interest} className="text-sm font-medium cursor-pointer flex-1">
                              {interest}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Message */}
                    <div className="space-y-2">
                      <Label htmlFor="message" className="text-base font-medium">
                        Tell us more about your needs (Optional)
                      </Label>
                      <Textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                        placeholder="Share your specific requirements, goals, or questions..."
                        rows={4}
                        className={`text-base ${errors.message ? 'border-red-500' : ''}`}
                      />
                      {errors.message && <p className="text-red-500 text-sm">{errors.message}</p>}
                    </div>

                    <Button 
                      type="submit" 
                      disabled={isLoading}
                      className="w-full h-14 bg-gradient-to-r from-brand-dark-teal to-brand-dark-teal/90 hover:from-brand-dark-teal/90 hover:to-brand-dark-teal text-white font-semibold text-lg transition-all duration-300 transform hover:scale-[1.02] rounded-xl"
                    >
                      {isLoading ? (
                        <div className="flex items-center gap-2">
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          Securing Your Spot...
                        </div>
                      ) : (
                        'Join Early Access Program'
                      )}
                    </Button>

                    <p className="text-center text-sm text-gray-500 dark:text-gray-400">
                      By joining, you'll receive exclusive updates and be first in line when we launch. 
                      No spam, unsubscribe anytime.
                    </p>
                  </form>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}