import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Footer from '@/components/Footer';
import {
  LoadingWrapper,
  HeroSkeleton,
  SkillsSkeleton,
  ProjectsSkeleton,
  BackgroundWarpTunnel,
  Skills,
  Projects,
  About,
} from '@/components/LoadingOptimizations';
import { AIChatAssistant, AISkillAnalyzer } from '@/components/AIFeatures';

const Index = () => {
  return (
    <div className="relative">
      {/* Optimized Background Loading */}
      <LoadingWrapper
        fallback={
          <div className="fixed inset-0 bg-gradient-to-br from-black via-blue-900/20 to-black z-0"></div>
        }
      >
        <BackgroundWarpTunnel />
      </LoadingWrapper>
      
      {/* Content */}
      <div className="relative z-10">
        <Navbar />
        
        {/* Hero - No loading needed as it's critical */}
        <Hero />
        
        {/* Lazy-loaded sections with skeletons */}
        <LoadingWrapper fallback={<SkillsSkeleton />}>
          <Skills />
        </LoadingWrapper>
        
        {/* AI Skill Analyzer */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <AISkillAnalyzer />
          </div>
        </section>
        
        <LoadingWrapper fallback={<ProjectsSkeleton />}>
          <Projects />
        </LoadingWrapper>
        
        <LoadingWrapper>
          <About />
        </LoadingWrapper>
        
        <Footer />
      </div>

      {/* AI Chat Assistant */}
      <AIChatAssistant />
    </div>
  );
};

export default Index;