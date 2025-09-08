'use client';

import { useState } from 'react';
import { featuresData } from '@/data/features';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Sprout, 
  Building, 
  DollarSign, 
  TrendingUp, 
  Shield, 
  FileText,
  Users,
  BarChart3,
  MapPin,
  Briefcase,
  Calculator,
  ShoppingCart
} from 'lucide-react';

const iconMap = {
  Sprout,
  Building,
  DollarSign,
  TrendingUp,
  Shield,
  FileText,
  Users,
  BarChart3,
  MapPin,
  Briefcase,
  Calculator,
  ShoppingCart
};

export default function FeaturesSection() {
  const [activeTab, setActiveTab] = useState('clients');

  const getServices = () => {
    switch (activeTab) {
      case 'clients': return featuresData.tabs.clients.services;
      case 'sales-reps': return featuresData.tabs.salesReps.services;
      case 'investors': return featuresData.tabs.investors.services;
      default: return featuresData.tabs.clients.services;
    }
  };

  const getTabColor = (tab: string) => {
    switch (tab) {
      case 'clients': return 'data-[state=active]:border-b-brand-dark-teal data-[state=active]:dark:border-b-brand-dark-teal';
      case 'sales-reps': return 'data-[state=active]:border-b-brand-light-green data-[state=active]:dark:border-b-brand-light-green';
      case 'investors': return 'data-[state=active]:border-b-brand-light-brown data-[state=active]:dark:border-b-brand-light-brown';
      default: return '';
    }
  };

  const getBorderStyle = () => 'rounded-none border-b-4 border-b-muted dark:border-b-gray-800 hover:border-b-gray-300 dark:hover:border-b-gray-300';

  const getIconColor = (tab: string) => {
    switch (tab) {
      case 'clients': return 'text-brand-dark-teal';
      case 'sales-reps': return 'text-brand-light-green';
      case 'investors': return 'text-brand-light-brown';
      default: return 'text-brand-dark-teal';
    }
  };

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-brand-light-green/10 px-4 py-2 rounded-full text-brand-light-green text-sm font-medium mb-6">
            <Building className="h-4 w-4" />
            {featuresData.badge.text}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            {featuresData.title}
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            {featuresData.description}
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-12 h-auto dark:bg-gray-800 shadow-lg p-0 rounded-none">
            <TabsTrigger 
              value="clients" 
              className={`flex flex-col items-center gap-2 py-4 px-6 transition-all ${getBorderStyle()} ${getTabColor('clients')}`}
            >
              <Building className="h-6 w-6" />
              <div className="text-center">
                <div className="font-semibold">{featuresData.tabs.clients.title}</div>
                <div className="text-xs opacity-70">{featuresData.tabs.clients.subtitle}</div>
              </div>
            </TabsTrigger>
            <TabsTrigger 
              value="sales-reps" 
              className={`flex flex-col items-center gap-2 py-4 px-6 transition-all  ${getBorderStyle()} ${getTabColor('sales-reps')}`}
            >
              <Users className="h-6 w-6" />
              <div className="text-center">
                <div className="font-semibold">{featuresData.tabs.salesReps.title}</div>
                <div className="text-xs opacity-70">{featuresData.tabs.salesReps.subtitle}</div>
              </div>
            </TabsTrigger>
            <TabsTrigger 
              value="investors" 
              className={`flex flex-col items-center gap-2 py-4 px-6 transition-all ${getBorderStyle()} ${getTabColor('investors')}`}
            >
              <TrendingUp className="h-6 w-6" />
              <div className="text-center">
                <div className="font-semibold">{featuresData.tabs.investors.title}</div>
                <div className="text-xs opacity-70">{featuresData.tabs.investors.subtitle}</div>
              </div>
            </TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-0">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {getServices().map((service, index) => {
                const IconComponent = iconMap[service.icon as keyof typeof iconMap];
                return (
                  <Card 
                    key={index} 
                    className={"hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 bg-white dark:bg-gray-800"}
                  >
                    <CardHeader className="pb-4">
                      <div className="flex items-center gap-4 mb-3">
                        <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-xl">
                          <IconComponent className={`h-8 w-8 ${getIconColor(activeTab)}`} />
                        </div>
                        <div>
                          <CardTitle className="text-xl mb-1">{service.title}</CardTitle>
                        </div>
                      </div>
                      <CardDescription className="text-gray-600 dark:text-gray-300 leading-relaxed">
                        {service.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {service.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                            <div className="w-1.5 h-1.5 bg-brand-light-green rounded-full"></div>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Call to Action */}
            <div className="text-center mt-12">
              <div className="inline-flex items-center gap-2 bg-white px-6 py-3 rounded-full shadow-lg border">
                <Shield className="h-5 w-5 text-brand-light-green" />
                <span className="text-gray-700 font-medium">
                  {activeTab === 'clients' && "Secure transactions with verified professionals"}
                  {activeTab === 'sales-reps' && "Join our network of trusted real estate experts"}
                  {activeTab === 'investors' && "Invest with confidence in vetted opportunities"}
                </span>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}