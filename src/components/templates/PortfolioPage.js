'use client';

import React from 'react';
import ScrollProgress from '@/components/atoms/ScrollProgress';
import Navbar from '@/components/organisms/Navbar';
import HeroSection from '@/components/organisms/HeroSection';
import TechMarquee from '@/components/organisms/TechMarquee';
import SkillsSection from '@/components/organisms/SkillsSection';
import ExperienceSection from '@/components/organisms/ExperienceSection';
import EducationSection from '@/components/organisms/EducationSection';
import ProjectsSection from '@/components/organisms/ProjectsSection';
import FaqSection from '@/components/organisms/FaqSection';
import ContactSection from '@/components/organisms/ContactSection';
import Footer from '@/components/organisms/Footer';

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-[#0E0622] text-[#F8F7FF] selection:bg-[#673DE6] selection:text-white">
      <ScrollProgress />
      <Navbar />
      <main>
        <HeroSection />
        <TechMarquee />
        <SkillsSection />
        <ExperienceSection />
        <EducationSection />
        <ProjectsSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
