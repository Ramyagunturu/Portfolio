'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { logoComponents } from '@/components/atoms/Logos';

export default function SkillCard({ skill }) {
  const Logo = logoComponents[skill.logoKey];
  const [isHovered, setIsHovered] = useState(false);
  const percentage = skill.level ?? 85;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{
        layout: { type: 'spring', stiffness: 360, damping: 28 },
        opacity: { duration: 0.2 },
        scale: { duration: 0.2 },
      }}
      whileHover={{ y: -5 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      tabIndex={0}
      className="h-full outline-none"
    >
      <div className="light-bento-card group rounded-3xl p-6 sm:p-7 h-full min-h-[175px] flex flex-col justify-between relative overflow-hidden cursor-default">
        {/* Subtle top gradient hairline on hover */}
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#673DE6] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Top Row: Icon + Category Badge */}
        <div className="flex items-center justify-between gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#190D38] border border-[#2F1C6A]/20 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300">
            {Logo && <Logo className="w-7 h-7" />}
          </div>

          <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-[#F2EEFF] text-[#5025D1] border border-[#673DE6]/15">
            {skill.badge}
          </span>
        </div>

        {/* Bottom Row: Name + Knowledge Percentage Bar (0% at rest, fills on hover) */}
        <div className="mt-6 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-lg sm:text-xl font-display font-bold text-[#1D1E20] tracking-tight">
              {skill.name}
            </h3>

            <ArrowUpRight className="w-4 h-4 text-[#673DE6] opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-200" />
          </div>

          <div className="h-2 w-full rounded-full bg-[#EBE4FF] overflow-hidden">
            <motion.div
              initial={false}
              animate={{ width: isHovered ? `${percentage}%` : '0%' }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className={`h-full rounded-full bg-gradient-to-r ${skill.barGradient}`}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
