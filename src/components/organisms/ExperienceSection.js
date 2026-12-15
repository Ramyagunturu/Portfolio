'use client';

import React from 'react';
import SectionHeader from '@/components/atoms/SectionHeader';
import ExperienceCard from '@/components/molecules/ExperienceCard';
import { experienceData } from '@/data/experience';

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-20 md:py-24 bg-[#170B36] text-white relative"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          theme="dark"
          align="center"
          overline="Work History"
          title="Work &"
          highlight="Internship Experience"
          description="Full-time Front-End Developer at GTET (June 17, 2026 – Present), preceded by a 6-month Front-End Intern role."
        />

        <div className="max-w-5xl mx-auto space-y-7">
          {experienceData.map((item, idx) => (
            <ExperienceCard key={item.id} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
