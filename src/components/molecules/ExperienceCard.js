'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, CheckCircle2, Code, Briefcase } from 'lucide-react';

export default function ExperienceCard({ item, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="relative rounded-3xl glass-violet p-7 sm:p-10 overflow-hidden group"
    >
      <div className="relative space-y-6">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#673DE6]/25 border border-[#8C85FF]/35 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Code className="w-6 h-6 text-[#C4B5FD]" />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight">
                {item.role}
              </h3>
              <p className="text-sm font-semibold text-[#B5AFE0]">
                {item.company}
              </p>
            </div>
          </div>

          {item.badge && (
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#673DE6]/30 border border-[#8C85FF]/35 text-xs font-bold text-[#EDE9FE] self-start sm:self-auto">
              <Briefcase className="w-3.5 h-3.5 text-[#C4B5FD]" />
              <span>{item.badge}</span>
            </span>
          )}
        </div>

        {/* Metadata */}
        <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-[#D5D0F0] font-medium">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.06] border border-white/10">
            <Calendar className="w-3.5 h-3.5 text-[#8C85FF]" />
            {item.period}
          </span>
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.06] border border-white/10">
            <MapPin className="w-3.5 h-3.5 text-emerald-400" />
            {item.location}
          </span>
        </div>

        {/* Summary */}
        <p className="text-sm sm:text-base text-[#E2DEF8] leading-relaxed">
          {item.description}
        </p>

        {/* Deliverables */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-4 border-t border-white/10">
          {item.bullets.map((bullet, bulletIdx) => (
            <motion.div
              key={bulletIdx}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: bulletIdx * 0.05 }}
              className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#8C85FF]/40 transition-colors flex items-start gap-3"
            >
              <div className="w-6 h-6 rounded-lg bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center shrink-0 mt-0.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              </div>
              <div className="text-xs sm:text-sm leading-relaxed">
                <strong className="text-white font-semibold">{bullet.title}: </strong>
                <span className="text-[#C8C3E6]">{bullet.desc}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech Stack Pills */}
        {item.technologies && (
          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#A9A2D6] mr-1">
              Stack Used:
            </span>
            {item.technologies.map((tech, techIdx) => (
              <span
                key={techIdx}
                className="px-3 py-1 rounded-full bg-[#13082B]/70 border border-white/10 text-xs font-semibold text-[#E2DEF8]"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
