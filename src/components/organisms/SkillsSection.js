'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, Terminal } from 'lucide-react';
import SectionHeader from '@/components/atoms/SectionHeader';
import TabSwitcher from '@/components/molecules/TabSwitcher';
import SkillCard from '@/components/molecules/SkillCard';
import { skillsData, skillCategories } from '@/data/skills';

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredSkills = skillsData.filter((skill) => {
    if (activeCategory === 'all') return true;
    return skill.categories.includes(activeCategory);
  });

  return (
    <section
      id="skills"
      className="py-20 md:py-24 bg-white text-[#1D1E20] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          theme="light"
          overline="Tech Stack"
          title="Skills &"
          highlight="Expertise"
          description="Technologies and languages I use every day to build fast, responsive web applications."
          rightElement={
            <TabSwitcher
              theme="light"
              tabs={skillCategories}
              activeTab={activeCategory}
              onTabChange={setActiveCategory}
              layoutId="skillsCategoryTab"
            />
          }
        />

        {/* Hostinger-style Bento Header Highlight Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7 rounded-3xl p-7 bg-gradient-to-br from-[#1B0D3E] via-[#2F1C6A] to-[#4F32B3] text-white shadow-[0_20px_50px_-15px_rgba(47,28,106,0.45)] flex flex-col justify-between gap-5 relative overflow-hidden"
          >
            <div className="absolute -right-12 -bottom-12 w-48 h-48 rounded-full bg-[#8C85FF]/25 blur-3xl pointer-events-none" />
            <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-[#C4B5FD]">
              <Terminal className="w-4 h-4 text-[#8C85FF]" />
              <span>What I Focus On</span>
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-display font-bold leading-snug mb-2">
                Building Fast React.js &amp; Next.js Websites
              </h3>
              <p className="text-xs sm:text-sm text-[#DCD7F8] leading-relaxed max-w-xl">
                I build responsive React.js &amp; Next.js websites from scratch — as well as modernize existing portals — with REST API enquiry forms, reusable components, and smooth animations.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="lg:col-span-5 rounded-3xl p-7 bg-[#F5F2FF] border border-[#673DE6]/15 flex flex-col justify-between gap-4"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#673DE6]">
                <Terminal className="w-4 h-4" />
                <span>Tools &amp; Libraries</span>
              </span>
              <Layers className="w-5 h-5 text-[#673DE6]/60" />
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                'HTML5 & CSS',
                'Tailwind CSS',
                'Framer Motion',
                'REST APIs',
                'Flexbox & CSS Grid',
                'Deep Learning (CNNs)',
                'Git & GitHub',
                'Component Architecture',
              ].map((chip) => (
                <span
                  key={chip}
                  className="px-3 py-1.5 rounded-xl bg-white border border-[#673DE6]/15 text-xs font-semibold text-[#2F1C6A] shadow-sm"
                >
                  {chip}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Dynamic Filtered Bento Grid */}
        <motion.div
          layout
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <SkillCard key={skill.id} skill={skill} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
