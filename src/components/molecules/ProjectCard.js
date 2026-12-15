'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Eye, ArrowUpRight, FolderGit2 } from 'lucide-react';

export default function ProjectCard({ project, onSelect, className = '' }) {
  const highlights =
    project.portalsList ||
    (project.keyFeatures
      ? project.keyFeatures.slice(0, 4).map((f) => ({ name: f }))
      : []);

  const featureLabel = project.portalsList
    ? project.filterType === 'workplace'
      ? 'Modernized Platforms (4)'
      : 'Core Modules & Portals (4)'
    : 'Key Architecture & Features (4)';

  return (
    <div className={`w-full h-full ${className}`}>
      <div className="group w-full h-[610px] sm:h-[550px] rounded-3xl glass-violet flex flex-col justify-between overflow-hidden hover:border-[#8C85FF]/45 transition-all duration-300 relative">
        {/* Clean Card Header */}
        <div className="px-6 py-4 bg-[#170B36] border-b border-white/10 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <FolderGit2 className="w-4 h-4 text-[#8C85FF] shrink-0" />
            <span className="text-xs font-semibold text-[#DCD7F8] truncate">
              {project.type}
            </span>
          </div>
          {project.status && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/15 border border-emerald-400/25 text-emerald-300 shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>{project.status}</span>
            </span>
          )}
        </div>

        {/* Card Body */}
        <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between overflow-hidden">
          {/* Meta Chips */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-white/[0.08] border border-white/15 text-white">
              {project.category}
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-[#673DE6]/30 border border-[#8C85FF]/35 text-[#E2DEF8] truncate max-w-[200px]">
              {project.company}
            </span>
          </div>

          {/* Title & Subtitle */}
          <div className="space-y-1 shrink-0">
            <h3 className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight line-clamp-1 group-hover:text-[#C4B5FD] transition-colors">
              {project.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#B5AFE0] line-clamp-1">
              {project.subtitle}
            </p>
          </div>

          {/* Description */}
          <div className="h-[58px] shrink-0 flex items-center">
            <p className="text-[#DCD7F8] text-xs sm:text-sm leading-relaxed line-clamp-3">
              {project.description}
            </p>
          </div>

          {/* 4 Highlights Grid */}
          <div className="pt-3 border-t border-white/10 space-y-2 shrink-0">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#A9A2D6]">
              {featureLabel}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {highlights.map((item, pIdx) => (
                <motion.div
                  key={pIdx}
                  whileHover={{ x: 3 }}
                  className="px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.08] hover:border-[#8C85FF]/40 text-xs text-[#E2DEF8] flex items-center gap-2 transition-colors"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8C85FF] shrink-0" />
                  <span className="font-medium truncate">{item.name}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Tech Tags */}
          <div className="h-14 flex flex-wrap content-start gap-1.5 pt-1 overflow-hidden shrink-0">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 text-[11px] font-semibold rounded-full bg-[#13082B]/80 border border-white/10 text-[#C8C3E6]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Action */}
        <div className="px-6 sm:px-7 pb-6 pt-3 shrink-0 border-t border-white/10 bg-[#170B36]/60">
          <motion.button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(project);
            }}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            className="btn-shimmer group/btn w-full h-11 inline-flex items-center justify-center gap-2.5 px-5 text-xs sm:text-sm font-bold text-white bg-[#673DE6] hover:bg-[#5025D1] rounded-xl shadow-[0_8px_20px_rgba(103,61,230,0.35)] transition-colors cursor-pointer"
          >
            <Eye className="w-4 h-4" />
            <span>Inspect Case Study &amp; Architecture</span>
            <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
