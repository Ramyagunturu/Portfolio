'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { projectsList, projectFilters } from '@/data/projects';
import { experienceData } from '@/data/experience';
import { personalData } from '@/data/personal';

export default function CreditsSection({ onSelectProject }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return projectsList;
    return projectsList.filter((p) => p.filterType === activeFilter);
  }, [activeFilter]);

  return (
    <section
      id="credits"
      className="py-28 sm:py-36 px-4 sm:px-6 lg:px-10 xl:pr-24 relative z-10"
    >
      <div
        data-interactive-card="true"
        className="max-w-5xl mx-auto rounded-[32px] bg-[#FFFFFF]/95 backdrop-blur-md border-2 border-[#17222D] shadow-[8px_8px_0_rgba(23,34,45,0.2)] p-7 sm:p-11 space-y-8"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-6 border-b border-[#172024]/15">
          <div className="space-y-2">
            <div className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#226B68]">
              Complete Overview
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-[#172024]">
              All Projects &amp; Credentials
            </h2>
            <p className="text-sm text-[#526268]">
              Filter by category or click any row to inspect architecture details.
            </p>
          </div>

          {/* Dynamic Category Filter Pills */}
          <div className="flex flex-wrap gap-1.5">
            {projectFilters.map((filter) => {
              const isSelected = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#17222D] text-[#FFFFFF] border-[#17222D]'
                      : 'bg-[#FBF8F1] text-[#526268] border-[#172024]/15 hover:border-[#226B68] hover:text-[#172024]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Filtered Projects Ledger */}
        <motion.div layout className="space-y-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const originalIndex = projectsList.findIndex((p) => p.id === project.id);
              return (
                <motion.button
                  layout
                  key={project.id}
                  type="button"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => onSelectProject && onSelectProject(project)}
                  className="w-full text-left group p-4 sm:p-5 rounded-2xl bg-[#FBF8F1] border border-[#172024]/15 hover:border-[#C4552D] hover:-translate-y-0.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer transition-all"
                >
                  <div className="flex items-start sm:items-center gap-4 min-w-0">
                    <span className="font-mono text-xs font-bold text-[#C4552D] shrink-0">
                      [{String(originalIndex + 1).padStart(2, '0')}]
                    </span>
                    <div className="min-w-0">
                      <div className="font-display font-bold text-base text-[#172024] group-hover:text-[#C4552D] transition-colors truncate">
                        {project.title}
                      </div>
                      <div className="text-xs text-[#526268] truncate">
                        {project.company} • {project.category} • {project.status}
                      </div>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-mono font-bold text-[#226B68] group-hover:text-[#C4552D] shrink-0">
                    <span>Inspect</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Experience Summary Ledger */}
        <div className="pt-4 border-t border-[#172024]/12 grid grid-cols-1 md:grid-cols-2 gap-4">
          {experienceData.map((exp) => (
            <div
              key={exp.id}
              className="p-5 rounded-2xl bg-[#FBF8F1] border border-[#172024]/15 space-y-1"
            >
              <div className="text-[11px] font-mono text-[#C4552D] font-bold">
                {exp.period} • {exp.badge}
              </div>
              <div className="font-display font-bold text-base text-[#172024]">
                {exp.role} — {exp.company}
              </div>
              <p className="text-xs text-[#526268] leading-relaxed">{exp.description}</p>
            </div>
          ))}
        </div>

        {/* Direct Credits Line */}
        <div className="pt-4 text-xs font-mono text-[#526268] flex flex-wrap items-center justify-between gap-3">
          <span>
            Designed &amp; built by {personalData.name} • {personalData.location}
          </span>
          <a
            href={`mailto:${personalData.email}`}
            className="hover:text-[#172024] underline underline-offset-4"
          >
            {personalData.email}
          </a>
        </div>
      </div>
    </section>
  );
}
