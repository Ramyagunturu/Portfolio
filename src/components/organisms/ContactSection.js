'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Linkedin, Github, ArrowUpRight, Briefcase } from 'lucide-react';
import { personalData } from '@/data/personal';

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="py-20 md:py-24 bg-[#0E0622] text-white relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hostinger CTA Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="relative rounded-[32px] bg-hostinger-cta p-8 sm:p-12 lg:p-14 overflow-hidden shadow-[0_24px_60px_-15px_rgba(103,61,230,0.45)]"
        >
          <div className="relative z-10 space-y-10">
            {/* CTA Headline Row */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-bold uppercase tracking-wider text-white">
                  <Briefcase className="w-3.5 h-3.5" />
                  <span>Open to New Opportunities</span>
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold tracking-tight leading-tight text-white">
                  Ready to build high-impact web products together?
                </h2>
                <p className="text-sm sm:text-base text-[#EDE9FE] leading-relaxed">
                  Reach out directly via email or phone, or explore my code and professional background on GitHub and LinkedIn.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <motion.a
                  href={`mailto:${personalData.email}`}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="btn-shimmer inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white text-[#2F1C6A] hover:bg-[#FAF9FF] font-bold text-sm shadow-xl transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#673DE6]" />
                  <span>Email Me</span>
                  <ArrowUpRight className="w-4 h-4" />
                </motion.a>
              </div>
            </div>

            {/* Contact Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <a
                href={`mailto:${personalData.email}`}
                className="group p-5 rounded-2xl bg-[#13082B]/45 hover:bg-[#13082B]/65 border border-white/15 backdrop-blur-md transition-all flex items-center gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center text-white shrink-0 group-hover:scale-105 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#D5D0F0]">
                    Email
                  </div>
                  <div className="text-sm font-semibold text-white truncate">
                    {personalData.email}
                  </div>
                </div>
              </a>

              <a
                href={`tel:${personalData.phone}`}
                className="group p-5 rounded-2xl bg-[#13082B]/45 hover:bg-[#13082B]/65 border border-white/15 backdrop-blur-md transition-all flex items-center gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center text-white shrink-0 group-hover:scale-105 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#D5D0F0]">
                    Phone
                  </div>
                  <div className="text-sm font-semibold text-white">
                    {personalData.phone}
                  </div>
                </div>
              </a>

              <div className="p-5 rounded-2xl bg-[#13082B]/45 border border-white/15 backdrop-blur-md flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center text-emerald-300 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#D5D0F0]">
                    Location
                  </div>
                  <div className="text-sm font-semibold text-white">
                    {personalData.location}
                  </div>
                </div>
              </div>
            </div>

            {/* Social Strip */}
            <div className="pt-6 border-t border-white/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="text-xs sm:text-sm text-[#EDE9FE]">
                Connect on LinkedIn or inspect open-source repositories on GitHub.
              </div>
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <a
                  href={personalData.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 text-xs font-bold text-white transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={personalData.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 text-xs font-bold text-white transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
