'use client';

import { heroData } from '@/data/hero';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sprout, Building, TrendingUp, Sun, Moon } from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';

const iconMap = {
  Sprout,
  Building,
  TrendingUp
};

export default function HeroSection() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-brand-dark-teal via-brand-dark-teal/95 to-brand-dark-teal/90 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 text-white overflow-hidden">
      {/* Theme Toggle */}
      <div className="absolute top-6 right-6 z-20">
        <ThemeToggle />
      </div>
      
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-64 h-64 bg-brand-light-green rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-brand-light-brown rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-light-green/30 rounded-full blur-3xl"></div>
      </div>
      
      {/* Hero content */}
      <div className="relative z-10 container mx-auto px-4 py-20 flex flex-col lg:flex-row items-center justify-between min-h-screen">
        {/* Left Content */}
        <div className="lg:w-1/2 text-center lg:text-left mb-12 lg:mb-0">
          <div className="inline-flex items-center gap-2 bg-brand-light-green/20 px-4 py-2 rounded-full text-brand-light-green text-sm font-medium mb-6">
            <Sprout className="h-4 w-4" />
            {heroData.badge.text}
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
            {heroData.title.main}
            <span className="text-brand-light-green block">{heroData.title.highlight}</span>
          </h1>
          
          <p className="text-xl lg:text-2xl mb-8 text-blue-100 max-w-2xl leading-relaxed">
            {heroData.description}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
            <Button 
              size="lg" 
              className="bg-brand-light-green hover:bg-brand-light-green/90 text-brand-dark-teal font-semibold px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105 text-lg"
              onClick={() => scrollToSection(heroData.buttons.primary.action)}
            >
              {heroData.buttons.primary.text}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            
            <Button 
              size="lg" 
              variant="outline" 
              className="border-2 border-white text-brand-dark-teal dark:text-white hover:text-brand-dark-teal px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105 text-lg"
              onClick={() => scrollToSection(heroData.buttons.secondary.action)}
            >
              {heroData.buttons.secondary.text}
            </Button>
          </div>
          
          {/* Value Propositions */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16">
            {heroData.valuePropositions.map((prop, index) => {
              const IconComponent = iconMap[prop.icon as keyof typeof iconMap];
              return (
                <div key={index} className="text-center lg:text-left">
                  <div className="flex justify-center lg:justify-start mb-3">
                    <div className="p-3 bg-brand-light-green/20 rounded-full">
                      <IconComponent className="h-8 w-8 text-brand-light-green" />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{prop.title}</h3>
                  <p className="text-blue-200 text-sm">{prop.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Illustration */}
        <div className="lg:w-1/2 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-lg">
            {/* Main Illustration Container */}
            <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-brand-light-green rounded-2xl flex items-center justify-center shadow-lg">
                <Building className="h-8 w-8 text-brand-dark-teal" />
              </div>
              
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-brand-light-brown rounded-2xl flex items-center justify-center shadow-lg">
                <Sprout className="h-8 w-8 text-white" />
              </div>
              
              {/* Central Illustration */}
              <div className="text-center space-y-6">
                <div className="w-32 h-32 mx-auto bg-gradient-to-br from-brand-light-green to-brand-light-brown rounded-full flex items-center justify-center shadow-2xl">
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center">
                    <TrendingUp className="h-10 w-10 text-brand-dark-teal" />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-center space-x-2">
                    <div className="w-3 h-3 bg-brand-light-green rounded-full animate-pulse"></div>
                    <div className="w-3 h-3 bg-brand-light-brown rounded-full animate-pulse delay-100"></div>
                    <div className="w-3 h-3 bg-white rounded-full animate-pulse delay-200"></div>
                  </div>
                  
                  <p className="text-white/80 text-sm font-medium">
                    Connecting Agriculture & Real Estate
                  </p>
                </div>
              </div>
              
              {/* Background Grid */}
              <div className="absolute inset-0 opacity-20">
                <div className="grid grid-cols-6 grid-rows-6 h-full w-full">
                  {Array.from({ length: 36 }).map((_, i) => (
                    <div key={i} className="border border-white/10"></div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute top-1/4 -left-8 w-4 h-4 bg-brand-light-green rounded-full animate-bounce"></div>
            <div className="absolute bottom-1/4 -right-8 w-6 h-6 bg-brand-light-brown rounded-full animate-bounce delay-300"></div>
          </div>
        </div>
      </div>
    </section>
  );
}