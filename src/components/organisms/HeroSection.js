'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Monitor,
  Smartphone,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Briefcase,
} from 'lucide-react';
import { personalData } from '@/data/personal';

const showcaseTabs = [
  {
    id: 'narayana',
    label: 'Associate Software Engineer',
    badge: 'June 17, 2026 – Present',
    title: 'Associate Software Engineer at GTET',
    summary:
      'Working as an Associate Software Engineer at GTET since June 17, 2026 on Narayana Schools & educational portals — modernizing legacy PHP portals into fast React.js applications and building Live Class & Lead Nurture modules.',
    metrics: [
      { label: 'Tenure', value: 'Since Jun 17' },
      { label: 'Portals Shipped', value: '4+ Platforms' },
      { label: 'Integration', value: 'REST APIs' },
    ],
    highlights: [
      'Narayana Schools & Aarambh REST enquiry forms',
      'NSAT Score, Reward & Live Class React UIs',
      'Client-side validation & async feedback',
    ],
    ctaHref: '#experience',
    ctaLabel: 'View Work Experience',
  },
  {
    id: 'experience',
    label: 'Front-End Intern (6 Mos)',
    badge: '6-Month Internship • Hyderabad',
    title: 'Front-End Development Intern at GTET',
    summary:
      'Engineered responsive user interfaces, reusable React.js & Next.js component systems, and interactive student dashboards for the nLearn educational platform.',
    metrics: [
      { label: 'Duration', value: '6 Months' },
      { label: 'Core Stack', value: 'React & Next.js' },
      { label: 'Platform', value: 'nLearn Portal' },
    ],
    highlights: [
      'Modular React.js & Next.js UI architecture',
      'Mobile-first Flexbox & CSS Grid layouts',
      'Clean ES6+ code & DOM performance tuning',
    ],
    ctaHref: '#experience',
    ctaLabel: 'View Experience Details',
  },
  {
    id: 'research',
    label: 'Python & AI Research',
    badge: 'B.Tech CSE (Data Science)',
    title: 'Deep Learning URL Detection & Blockchain Voting',
    summary:
      'Trained a 1D Convolutional Neural Network with Dropout & Batch Normalization to classify phishing URLs, alongside a biometric SHA-256 distributed voting system.',
    metrics: [
      { label: 'Model', value: '1D CNN' },
      { label: 'Security', value: 'SHA-256 Chain' },
      { label: 'CGPA', value: '7.75' },
    ],
    highlights: [
      'Automated URL character pattern recognition',
      'Biometric auth & immutable vote ledger',
      'Python, Deep Learning & Cryptography',
    ],
    ctaHref: '#projects',
    ctaLabel: 'Inspect Case Studies',
  },
];

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [selectedTabId, setSelectedTabId] = useState('narayana');
  const [viewportMode, setViewportMode] = useState('desktop');

  const activeTab =
    showcaseTabs.find((t) => t.id === selectedTabId) || showcaseTabs[0];

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personalData.roles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="about"
      className="relative bg-hostinger-hero pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header + Primary CTAs */}
        <div className="max-w-4xl mx-auto text-center space-y-6">
          {/* Availability Pill */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.08] border border-white/15 text-xs sm:text-sm font-medium text-[#E2DEF8]"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>{personalData.status}</span>
          </motion.div>

          {/* Main Headline */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="space-y-3"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight leading-[1.08] text-white">
              Hi, I&apos;m Gunturu{' '}
              <span className="text-[#C4B5FD]">Ramyasri</span>
            </h1>

            {/* Dynamic Role Switcher */}
            <div className="flex items-center justify-center text-lg sm:text-2xl font-display font-semibold text-[#B5AFE0] min-h-[36px]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIndex}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="text-white"
                >
                  {personalData.roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Bio */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="text-sm sm:text-lg text-[#D5D0F0] max-w-2xl mx-auto leading-relaxed"
          >
            {personalData.bio}
          </motion.p>

          {/* Primary CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="flex flex-wrap items-center justify-center gap-3.5 pt-2"
          >
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="btn-shimmer inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-[#673DE6] hover:bg-[#5025D1] text-white text-sm font-bold shadow-[0_12px_30px_rgba(103,61,230,0.45)] transition-colors"
            >
              <span>View My Projects</span>
              <ArrowRight className="w-4 h-4" />
            </motion.a>

            <motion.a
              href="#experience"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 text-white text-sm font-bold transition-colors"
            >
              <Briefcase className="w-4 h-4 text-[#C4B5FD]" />
              <span>Work Experience</span>
            </motion.a>
          </motion.div>

          {/* Direct Contact & Social Pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.24 }}
            className="flex flex-wrap items-center justify-center gap-2.5 pt-1 text-xs text-[#D5D0F0]"
          >
            <a
              href={`mailto:${personalData.email}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/10 hover:border-[#8C85FF]/50 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#8C85FF]" />
              <span>{personalData.email}</span>
            </a>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/10">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              <span>{personalData.location}</span>
            </span>
            <a
              href={personalData.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/10 hover:border-[#8C85FF]/50 hover:text-white transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5 text-[#8C85FF]" />
              <span>LinkedIn</span>
            </a>
            <a
              href={personalData.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/10 hover:border-[#8C85FF]/50 hover:text-white transition-colors"
            >
              <Github className="w-3.5 h-3.5 text-white" />
              <span>GitHub</span>
            </a>
          </motion.div>
        </div>

        {/* Clean Interactive Spotlight Panel */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-12 max-w-5xl mx-auto"
        >
          <div
            className={`mx-auto transition-all duration-500 rounded-3xl glass-violet overflow-hidden ${
              viewportMode === 'mobile' ? 'max-w-sm' : 'w-full'
            }`}
          >
            {/* Panel Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 bg-[#170B36] border-b border-white/10">
              <div className="flex flex-wrap items-center gap-1.5">
                {showcaseTabs.map((tab) => {
                  const isSelected = tab.id === selectedTabId;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setSelectedTabId(tab.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#673DE6] text-white shadow-sm'
                          : 'bg-white/[0.06] text-[#C8C3E6] hover:bg-white/[0.12] hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Desktop / Mobile Layout Preview Toggle */}
              <div className="flex items-center gap-1 p-1 rounded-lg bg-white/[0.06] border border-white/10">
                <button
                  type="button"
                  onClick={() => setViewportMode('desktop')}
                  aria-label="Desktop preview mode"
                  className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                    viewportMode === 'desktop'
                      ? 'bg-[#673DE6] text-white'
                      : 'text-[#A9A2D6] hover:text-white'
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewportMode('mobile')}
                  aria-label="Mobile preview mode"
                  className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                    viewportMode === 'mobile'
                      ? 'bg-[#673DE6] text-white'
                      : 'text-[#A9A2D6] hover:text-white'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Panel Body */}
            <div className="p-6 sm:p-9 bg-[#1E0F45]/90">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeTab.id}-${viewportMode}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className={`grid gap-7 items-center ${
                    viewportMode === 'mobile'
                      ? 'grid-cols-1'
                      : 'grid-cols-1 lg:grid-cols-12'
                  }`}
                >
                  <div
                    className={`${
                      viewportMode === 'mobile' ? 'col-span-1' : 'lg:col-span-7'
                    } space-y-4 text-left`}
                  >
                    <span className="inline-block px-3 py-1 rounded-full bg-[#673DE6]/30 border border-[#8C85FF]/30 text-xs font-semibold text-[#C4B5FD]">
                      {activeTab.badge}
                    </span>

                    <h3 className="text-2xl sm:text-3xl font-display font-bold text-white leading-snug">
                      {activeTab.title}
                    </h3>

                    <p className="text-sm text-[#D5D0F0] leading-relaxed">
                      {activeTab.summary}
                    </p>

                    <div className="space-y-2 pt-1">
                      {activeTab.highlights.map((item, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-2.5 text-xs sm:text-sm text-[#EDE9FE]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2">
                      <a
                        href={activeTab.ctaHref}
                        className="btn-shimmer inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#673DE6] hover:bg-[#5025D1] text-white text-xs sm:text-sm font-bold shadow-md transition-colors"
                      >
                        <span>{activeTab.ctaLabel}</span>
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                  <div
                    className={`${
                      viewportMode === 'mobile' ? 'col-span-1' : 'lg:col-span-5'
                    } flex flex-col items-center gap-6`}
                  >
                    <div className="w-44 h-44 sm:w-52 sm:h-52 rounded-full overflow-hidden ring-4 ring-[#8C85FF]/45 shadow-[0_18px_45px_rgba(103,61,230,0.45)] bg-[#120729] group shrink-0">
                      <img
                        src="/images/profile.jpg"
                        alt={personalData.name}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    <div className="w-full grid grid-cols-3 gap-2.5">
                      {activeTab.metrics.map((m, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-2xl bg-[#140930]/90 border border-white/10 text-center"
                        >
                          <div className="text-xs font-bold text-white truncate">
                            {m.value}
                          </div>
                          <div className="text-[10px] text-[#B5AFE0] truncate mt-0.5">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
