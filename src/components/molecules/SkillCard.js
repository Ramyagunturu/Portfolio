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
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{
        layout: { type: 'spring', stiffness: 360, damping: 28 },
        opacity: { duration: 0.2 },
        scale: { duration: 0.2 },
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      tabIndex={0}
      className="h-full outline-none"
    >
      <div className="chart-card group rounded-2xl p-6 h-full min-h-[168px] flex flex-col justify-between relative overflow-hidden cursor-default">
        {/* Top Row: Icon + Category Badge */}
        <div className="flex items-center justify-between gap-3">
          <div className="w-11 h-11 rounded-xl bg-[#172024] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
            {Logo && <Logo className="w-6 h-6" />}
          </div>

          <span className="px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-[#EFE6D5] text-[#172024] border border-[#172024]/15">
            {skill.badge}
          </span>
        </div>

        {/* Bottom Row: Name + Animated Proficiency Bar (no percentage number) */}
        <div className="mt-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-lg font-display font-bold text-[#172024] tracking-tight group-hover:text-[#226B68] transition-colors">
              {skill.name}
            </h3>

            <ArrowUpRight className="w-4 h-4 text-[#C4552D] opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-200" />
          </div>

          <div className="h-2 w-full rounded-full bg-[#E6DEC9] overflow-hidden">
            <motion.div
              initial={{ width: '0%' }}
              whileInView={{ width: `${percentage}%` }}
              viewport={{ once: true, margin: '-30px' }}
              animate={isHovered ? { filter: 'brightness(1.12)' } : { filter: 'brightness(1)' }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className={`h-full rounded-full bg-gradient-to-r ${skill.barGradient}`}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
