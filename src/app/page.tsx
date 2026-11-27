import React from 'react';
import AppLayout from '@/components/AppLayout';
import HeroSection from './components/HeroSection';
import CategoryGrid from './components/CategoryGrid';
import FeaturedTasks from './components/FeaturedTasks';
import HowItWorks from './components/HowItWorks';
import StatsBar from './components/StatsBar';

export default function HomePage() {
  return (
    <AppLayout>
      <div className="space-y-12 pb-12">
        <HeroSection />
        <StatsBar />
        <CategoryGrid />
        <FeaturedTasks />
        <HowItWorks />
      </div>
    </AppLayout>
  );
}
