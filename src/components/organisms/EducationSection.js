'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, Trophy, Flame, GraduationCap } from 'lucide-react';
import SectionHeader from '@/components/atoms/SectionHeader';
import { educationData, certificationsData, achievementsData } from '@/data/education';

export default function EducationSection() {
  return (
    <section
      id="education"
      className="py-20 md:py-24 bg-[#FAF9FF] text-[#1D1E20] relative"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          theme="light"
          overline="Credentials"
          title="Education &"
          highlight="Certifications"
          description="Academic background and verified technical certifications."
        />

        {/* Education Cards */}
        <div className="mb-14 space-y-5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#673DE6]">
            <GraduationCap className="w-4 h-4" />
            <span>Academic Background</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {educationData.map((edu, idx) => (
              <motion.div
                key={edu.id || idx}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="light-bento-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between min-h-[190px]"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                    <span className="px-3 py-1 rounded-full bg-[#F2EEFF] text-[#5025D1]">
                      {edu.period}
                    </span>
                    <span className="text-emerald-600 font-bold">{edu.grade}</span>
                  </div>

                  <h4 className="text-base sm:text-lg font-display font-bold text-[#1D1E20] leading-snug">
                    {edu.degree}
                  </h4>
                </div>

                <p className="text-xs sm:text-sm text-[#5C5F6E] leading-relaxed pt-4 border-t border-[#2F1C6A]/10 mt-4">
                  {edu.institution}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications & Achievements */}
        <div id="certifications" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Certifications Column */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#673DE6]">
              Certifications &amp; Bootcamps
            </h3>

            <div className="space-y-3.5">
              {certificationsData.map((cert, idx) => (
                <motion.div
                  key={cert.id || idx}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.07 }}
                  className="light-bento-card p-5 rounded-2xl flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-[#EBE4FF] text-[#673DE6] flex items-center justify-center shrink-0">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm sm:text-base font-display font-bold text-[#1D1E20]">
                        {cert.title}
                      </h4>
                      <p className="text-xs text-[#5C5F6E]">
                        {cert.issuer} • {cert.year}
                      </p>
                    </div>
                  </div>

                  {cert.certificateUrl ? (
                    <a
                      href={cert.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-[#673DE6] hover:bg-[#5025D1] px-3.5 py-2 rounded-xl shadow-sm transition-colors shrink-0 group"
                    >
                      <span>View</span>
                      <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>
                  ) : (
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full shrink-0">
                      Verified
                    </span>
                  )}
                </motion.div>
              ))}

              {/* Hackathon Card */}
              <motion.div
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: 0.2 }}
                className="rounded-2xl p-6 bg-gradient-to-br from-[#1D0F42] to-[#2F1C6A] text-white shadow-[0_18px_40px_-15px_rgba(47,28,106,0.45)] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C4B5FD]">
                    <Flame className="w-4 h-4 text-[#8C85FF]" />
                    <span>Hackathon &amp; Ideathon</span>
                  </div>
                  <h4 className="text-sm sm:text-base font-display font-bold text-white">
                    5-Day Data Science Bootcamp &amp; 24-Hours Python Hackathon
                  </h4>
                  <p className="text-xs sm:text-sm text-[#D5D0F0] leading-relaxed">
                    Organized by Brainovision. Built functional Python data models under 24-hour sprint conditions.
                  </p>
                </div>

                <a
                  href="https://drive.google.com/file/d/1zCzGer1o0awPJXOf-JCBtTGdpoInPMJV/view"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1D1E20] bg-white hover:bg-[#EBE4FF] px-4 py-2.5 rounded-xl transition-colors shrink-0 self-start sm:self-center group"
                >
                  <span>Certificate</span>
                  <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </motion.div>
            </div>
          </div>

          {/* Achievements Column */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#673DE6]">
              Honors &amp; Activities
            </h3>

            <div className="space-y-3.5">
              {achievementsData.map((achieve, idx) => (
                <motion.div
                  key={achieve.id || idx}
                  initial={{ opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.08 }}
                  className="light-bento-card p-5 rounded-2xl flex items-center justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#EBE4FF] text-[#5025D1] text-[11px] font-bold uppercase tracking-wide">
                      {achieve.badge}
                    </span>
                    <h4 className="text-sm sm:text-base font-display font-bold text-[#1D1E20]">
                      {achieve.title}
                    </h4>
                    <p className="text-xs text-[#5C5F6E]">{achieve.event}</p>
                  </div>
                  <div className="w-11 h-11 rounded-2xl bg-[#F2EEFF] text-[#673DE6] flex items-center justify-center shrink-0">
                    <Trophy className="w-5 h-5" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
