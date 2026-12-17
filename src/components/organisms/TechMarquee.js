'use client';

import React from 'react';
import { Code2, Cpu, ShieldCheck, Layers, Database, Zap, Award, Briefcase } from 'lucide-react';

const marqueeItems = [
  { label: 'Associate Software Engineer at GTET', icon: Briefcase },
  { label: 'Front-End Intern (6 Mos)', icon: Code2 },
  { label: 'React.js', icon: Layers },
  { label: 'Next.js', icon: Layers },
  { label: 'JavaScript (ES6+)', icon: Zap },
  { label: 'Python & Deep Learning', icon: Cpu },
  { label: 'REST APIs & Validation', icon: Database },
  { label: 'Oracle Cloud Certified', icon: Award },
  { label: 'Blockchain Security', icon: ShieldCheck },
];

export default function TechMarquee() {
  const repeated = [...marqueeItems, ...marqueeItems];

  return (
    <div className="relative bg-[#13082B] border-y border-white/10 py-4 overflow-hidden select-none">
      <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#13082B] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#13082B] to-transparent z-10 pointer-events-none" />

      <div className="flex w-max animate-marquee marquee-track">
        {repeated.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="flex items-center gap-2.5 px-5 mx-2 py-2 rounded-full bg-white/[0.04] border border-white/10 text-xs sm:text-sm font-medium text-[#DCD7F8] whitespace-nowrap"
            >
              <Icon className="w-4 h-4 text-[#8C85FF]" />
              <span>{item.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
