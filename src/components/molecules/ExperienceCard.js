'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, CheckCircle2, Code, Briefcase } from 'lucide-react';

export default function ExperienceCard({ item, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="chart-card rounded-3xl p-7 sm:p-9 relative overflow-hidden"
    >
      <div className="relative space-y-6">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#EFE6D5] border border-[#172024]/15 flex items-center justify-center">
              <Code className="w-6 h-6 text-[#226B68]" />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-[#172024] tracking-tight">
                {item.role}
              </h3>
              <p className="text-sm font-bold text-[#C4552D]">{item.company}</p>
            </div>
          </div>

          {item.badge && (
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#172024] text-xs font-bold text-[#FBF8F1] self-start sm:self-auto">
              <Briefcase className="w-3.5 h-3.5 text-[#F3D37A]" />
              <span>{item.badge}</span>
            </span>
          )}
        </div>

        {/* Metadata */}
        <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-[#526268] font-mono">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#EFE6D5] border border-[#172024]/10 text-[#172024]">
            <Calendar className="w-3.5 h-3.5 text-[#226B68]" />
            {item.period}
          </span>
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#EFE6D5] border border-[#172024]/10 text-[#172024]">
            <MapPin className="w-3.5 h-3.5 text-[#C4552D]" />
            {item.location}
          </span>
        </div>

        {/* Summary */}
        <p className="text-sm sm:text-base text-[#172024]/90 leading-relaxed">
          {item.description}
        </p>

        {/* Deliverables */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-4 border-t border-[#172024]/10">
          {item.bullets.map((bullet, bulletIdx) => (
            <div
              key={bulletIdx}
              className="p-4 rounded-2xl bg-[#F6F1E5] border border-[#172024]/10 flex items-start gap-3"
            >
              <CheckCircle2 className="w-4 h-4 text-[#226B68] shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm leading-relaxed">
                <strong className="text-[#172024] font-bold">{bullet.title}: </strong>
                <span className="text-[#526268]">{bullet.desc}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Tech Stack Pills */}
        {item.technologies && (
          <div className="pt-4 border-t border-[#172024]/10 flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#526268] mr-1">
              Stack Used:
            </span>
            {item.technologies.map((tech, techIdx) => (
              <span
                key={techIdx}
                className="px-3 py-1 rounded-full bg-[#EFE6D5] border border-[#172024]/12 text-xs font-mono font-semibold text-[#172024]"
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
