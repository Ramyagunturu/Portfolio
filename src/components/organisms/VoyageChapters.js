'use client';

import React from 'react';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { IslandArtwork } from '@/components/atoms/IslandArtwork';
import ProjectVisual from '@/components/molecules/ProjectVisual';
import ExperienceCard from '@/components/molecules/ExperienceCard';
import SkillCard from '@/components/molecules/SkillCard';
import { personalData } from '@/data/personal';
import { projectsList } from '@/data/projects';
import { experienceData } from '@/data/experience';
import { skillsData } from '@/data/skills';

const islandMeta = {
  'festify-ai-event-planner': {
    anchor: 'festify',
    code: '01',
    variant: 'lantern',
    align: 'left',
    transformLine: 'Event parameters -> Custom timeline, budget & vendor marketplace',
  },
  'narayana-schools-website': {
    anchor: 'narayana-schools',
    code: '02',
    variant: 'school',
    align: 'right',
    transformLine: 'School pages -> Responsive React UI & enquiry REST API',
  },
  'narayana-react-modernization': {
    anchor: 'narayana-portals',
    code: '03',
    variant: 'bridge',
    align: 'left',
    transformLine: 'Legacy PHP monoliths -> 4 fast modular React SPAs',
  },
  'narayana-liveclass': {
    anchor: 'liveclass',
    code: '04',
    variant: 'lighthouse',
    align: 'right',
    transformLine: 'Live streams -> Distraction-free student classroom UI',
  },
  'shikshayatan-lead-nurture': {
    anchor: 'shikshayatan',
    code: '05',
    variant: 'compass',
    align: 'left',
    transformLine: 'Prospective leads -> Validated admissions enquiry pipeline',
  },
  'malicious-url-detection': {
    anchor: 'malicious-url',
    code: '06',
    variant: 'radar',
    align: 'right',
    transformLine: 'Raw URL strings -> 1D CNN phishing classification',
  },
  'blockchain-voting': {
    anchor: 'blockchain',
    code: '07',
    variant: 'vault',
    align: 'left',
    transformLine: 'Biometric ballot -> Immutable SHA-256 distributed block',
  },
};

const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

export default function VoyageChapters({ onSelectProject }) {
  return (
    <div className="relative z-10">
      {/* Chapter 00: Hero / Full-Bleed 3D Archipelago Opening (mingshendu.com framing) */}
      <section
        id="sea-chart"
        className="min-h-screen pt-24 sm:pt-28 pb-16 px-5 sm:px-8 lg:px-14 flex flex-col justify-between pointer-events-none"
      >
        {/* Top Horizon Headline Row over Open Sky */}
        <div className="max-w-7xl w-full mx-auto flex flex-col lg:flex-row lg:items-start justify-between gap-5 pt-1">
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="text-4xl sm:text-6xl lg:text-[76px] font-display font-extrabold tracking-tight leading-[0.96] text-[#17222D] max-w-2xl drop-shadow-[0_2px_10px_rgba(255,255,255,0.45)]"
          >
            This is Ramyasri&apos;s portfolio.
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="max-w-sm space-y-2 lg:pt-2"
          >
            <p className="text-sm sm:text-base font-display font-bold text-[#17222D] leading-snug drop-shadow-[0_1px_6px_rgba(255,255,255,0.65)]">
              {personalData.status} • Data Science Graduate.
            </p>
            <p className="text-xs sm:text-sm font-medium text-[#1F3442] leading-relaxed bg-[#FFFFFF]/70 backdrop-blur-sm px-3.5 py-2.5 rounded-xl border border-[#17222D]/15">
              {personalData.bio}
            </p>
          </motion.div>
        </div>

        {/* Bottom Corner Controls leaving Center 3D Archipelago Unobstructed */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="max-w-7xl w-full mx-auto flex flex-wrap items-center justify-between gap-3 pt-4"
        >
          <button
            type="button"
            onClick={() => scrollToId('festify')}
            className="pointer-events-auto select-none cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#FFFFFF]/95 hover:bg-[#FFE9B8] border-2 border-[#17222D] text-[#17222D] text-xs sm:text-sm font-bold shadow-[3px_3px_0_rgba(23,34,45,0.2)] transition-colors"
          >
            <ArrowDown className="w-4 h-4 animate-bounce" />
            <span>Scroll to explore islands</span>
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => scrollToId('house')}
              className="pointer-events-auto select-none cursor-pointer inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#FFFFFF]/95 hover:bg-[#FFE9B8] border-2 border-[#17222D] text-[#17222D] text-xs sm:text-sm font-bold shadow-[3px_3px_0_rgba(23,34,45,0.2)] transition-colors"
            >
              <span>Education &amp; Contact</span>
            </button>
            <button
              type="button"
              onClick={() => scrollToId('credits')}
              className="pointer-events-auto select-none cursor-pointer inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#17222D] hover:bg-[#C4552D] border-2 border-[#17222D] text-[#FFFFFF] text-xs sm:text-sm font-bold shadow-[3px_3px_0_rgba(23,34,45,0.2)] transition-colors"
            >
              <span>See all projects in a list</span>
            </button>
          </div>
        </motion.div>
      </section>

      {/* Project Islands 01 - 07 (each with ample right padding so dots never overlap) */}
      {projectsList.map((project, idx) => {
        const meta = islandMeta[project.id] || {
          anchor: project.id,
          code: String(idx + 1).padStart(2, '0'),
          variant: 'lighthouse',
          align: idx % 2 === 0 ? 'left' : 'right',
          transformLine: project.subtitle,
        };
        const isRight = meta.align === 'right';

        return (
          <section
            key={project.id}
            id={meta.anchor}
            className="min-h-[88vh] py-20 px-4 sm:px-6 lg:px-10 xl:pr-24 flex items-center"
          >
            <div className="max-w-6xl w-full mx-auto">
              <div
                className={`flex flex-col ${
                  isRight ? 'lg:items-end' : 'lg:items-start'
                }`}
              >
                <motion.div
                  data-interactive-card="true"
                  initial={{
                    opacity: 0,
                    y: 40,
                    x: isRight ? 30 : -30,
                    scale: 0.96,
                  }}
                  whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
                  viewport={{ once: true, margin: '-90px' }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full max-w-md rounded-2xl bg-[#FFFFFF]/95 backdrop-blur-md border-2 border-[#17222D] shadow-[6px_6px_0_rgba(23,34,45,0.22)] overflow-hidden relative"
                >
                  {/* Decorative Top Bookmark Accent */}
                  <div className="absolute top-0 right-6 w-4 h-7 bg-[#226B68] rounded-b-sm shadow-sm pointer-events-none" />

                  {/* Top Island Header + Animated SVG Landmark */}
                  <div className="bg-[#F6F1E5] border-b-2 border-[#17222D]/15 px-5 py-3.5 pr-12 flex items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-[11px] font-mono font-bold text-[#C4552D]">
                        <span>PROJECT [{meta.code}]</span>
                      </div>
                      <div className="text-xs font-mono text-[#226B68] font-semibold">
                        {project.type} {project.status ? `• ${project.status}` : ''}
                      </div>
                    </div>

                    <div className="animate-bob shrink-0 -my-3">
                      <IslandArtwork variant={meta.variant} isActive={true} />
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 sm:p-7 space-y-4">
                    <div>
                      <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-[#172024] tracking-tight">
                        {project.title}
                      </h2>
                      <p className="text-xs font-mono font-semibold text-[#C4552D] mt-1">
                        {meta.transformLine}
                      </p>
                    </div>

                    <ProjectVisual project={project} />

                    <p className="text-sm text-[#3A474D] leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 5).map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 text-[11px] font-mono font-semibold rounded-full bg-[#EFE6D5] border border-[#172024]/12 text-[#172024]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProject && onSelectProject(project)}
                      className="w-full h-11 inline-flex items-center justify-center gap-2 px-5 rounded-xl bg-[#172024] hover:bg-[#C4552D] text-[#FBF8F1] text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                    >
                      <span>Inspect Full Architecture &amp; Case Study</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>
        );
      })}

      {/* Chapter 08: GTET Work & Internship Experience */}
      <section
        id="experience"
        className="min-h-screen py-28 sm:py-36 px-4 sm:px-6 lg:px-10 xl:pr-24 flex items-center"
      >
        <div className="max-w-5xl w-full mx-auto space-y-6">
          <div className="inline-block px-4 py-1.5 rounded-full bg-[#FBF8F1]/90 border border-[#172024]/20 text-xs font-mono font-bold text-[#C4552D]">
            [08] Work &amp; Internship Experience
          </div>
          <div data-interactive-card="true" className="space-y-6">
            {experienceData.map((item, idx) => (
              <ExperienceCard key={item.id} item={item} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Chapter 09: Skills Workshop */}
      <section
        id="skills"
        className="min-h-[90vh] py-28 sm:py-36 px-4 sm:px-6 lg:px-10 xl:pr-24 flex items-center"
      >
        <div className="max-w-5xl w-full mx-auto space-y-6">
          <div className="inline-block px-4 py-1.5 rounded-full bg-[#FBF8F1]/90 border border-[#172024]/20 text-xs font-mono font-bold text-[#226B68]">
            [09] Technical Skills &amp; Expertise
          </div>
          <div data-interactive-card="true" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {skillsData.map((skill) => (
              <SkillCard key={skill.id} skill={skill} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
