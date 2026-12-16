'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Trophy, Award, ExternalLink, MapPin, Phone, Copy, Check } from 'lucide-react';
import { personalData } from '@/data/personal';
import { educationData, certificationsData, achievementsData } from '@/data/education';

export default function HouseSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(personalData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <section
      id="house"
      className="min-h-screen py-28 sm:py-36 px-4 sm:px-6 lg:px-10 xl:pr-24 flex items-center relative z-10"
    >
      <div className="max-w-5xl w-full mx-auto">
        <motion.div
          data-interactive-card="true"
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[32px] bg-[#FBF8F1]/95 backdrop-blur-md border-2 border-[#172024]/20 shadow-[0_28px_70px_-20px_rgba(23,32,36,0.28)] p-7 sm:p-11 space-y-8"
        >
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[#172024]/12">
            <div className="flex items-center gap-5">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden ring-4 ring-[#C4552D]/30 shadow-md shrink-0 bg-[#EFE6D5]">
                <img
                  src="/images/profile.jpg"
                  alt={personalData.name}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div>
                <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#C4552D] font-bold">
                  Education &amp; Connect
                </div>
                <h2 className="text-2xl sm:text-4xl font-display font-extrabold text-[#172024] tracking-tight mt-1">
                  {personalData.name}
                </h2>
                <p className="text-sm font-semibold text-[#226B68]">
                  Associate Software Engineer • Data Science Graduate
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 text-xs font-mono text-[#526268]">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#EFE6D5] text-[#172024]">
                <MapPin className="w-3.5 h-3.5 text-[#C4552D]" />
                {personalData.location}
              </span>
              <a
                href={`tel:${personalData.phone}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#EFE6D5] text-[#172024] hover:bg-[#172024] hover:text-[#FBF8F1] transition-colors cursor-pointer"
              >
                <Phone className="w-3.5 h-3.5" />
                {personalData.phone}
              </a>
            </div>
          </div>

          {/* 3 Interactive Wall Paintings -> Social & Contact */}
          <div className="space-y-3">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#526268]">
              Connect with Me
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <a
                href={personalData.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-2xl bg-[#F6F1E5] border-2 border-[#172024]/20 hover:border-[#172024] hover:-translate-y-1 shadow-[4px_4px_0px_rgba(23,32,36,0.12)] flex items-center justify-between gap-3 transition-all cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#172024] text-[#FBF8F1] flex items-center justify-center">
                    <Github className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-sm text-[#172024]">GitHub</div>
                    <div className="text-[11px] font-mono text-[#526268]">@Ramyagunturu</div>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-[#526268]" />
              </a>

              <a
                href={personalData.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-2xl bg-[#F6F1E5] border-2 border-[#172024]/20 hover:border-[#226B68] hover:-translate-y-1 shadow-[4px_4px_0px_rgba(34,107,104,0.16)] flex items-center justify-between gap-3 transition-all cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#226B68] text-[#FBF8F1] flex items-center justify-center">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-sm text-[#172024]">LinkedIn</div>
                    <div className="text-[11px] font-mono text-[#526268]">Profile &amp; Network</div>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-[#226B68]" />
              </a>

              <div className="p-5 rounded-2xl bg-[#F6F1E5] border-2 border-[#172024]/20 hover:border-[#C4552D] hover:-translate-y-1 shadow-[4px_4px_0px_rgba(196,85,45,0.16)] flex items-center justify-between gap-2 transition-all">
                <a
                  href={`mailto:${personalData.email}`}
                  className="flex items-center gap-3 min-w-0 flex-1 cursor-pointer"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#C4552D] text-[#FBF8F1] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-display font-bold text-sm text-[#172024]">Email</div>
                    <div className="text-[11px] font-mono text-[#526268] truncate">
                      {personalData.email}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  title="Copy email address"
                  aria-label="Copy email address"
                  className="p-2 rounded-lg bg-[#FFFFFF] border border-[#172024]/15 hover:bg-[#172024] hover:text-[#FFFFFF] text-[#526268] transition-colors shrink-0 cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[#226B68]" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          </div>

          {/* Degree, Certifications & Honors */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
            <div className="space-y-3">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#226B68]">
                Degree &amp; Campus Honors
              </div>
              <div className="p-4 rounded-2xl bg-[#F6F1E5] border border-[#172024]/15 space-y-1">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#526268]">{educationData[0].period}</span>
                  <span className="font-bold text-[#226B68]">{educationData[0].grade}</span>
                </div>
                <div className="font-display font-bold text-sm text-[#172024]">
                  {educationData[0].degree}
                </div>
                <div className="text-xs text-[#526268]">{educationData[0].institution}</div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {achievementsData.map((a) => (
                  <div
                    key={a.id}
                    className="p-3.5 rounded-2xl bg-[#F6F1E5] border border-[#172024]/15 flex items-start gap-2.5"
                  >
                    <Trophy className="w-4 h-4 text-[#B5892E] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-[#172024]">{a.title}</div>
                      <div className="text-[11px] text-[#526268]">{a.event}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#226B68]">
                Verified Certificates
              </div>
              <div className="space-y-2.5">
                {certificationsData.map((cert) => (
                  <div
                    key={cert.id}
                    className="p-3.5 rounded-2xl bg-[#F6F1E5] border border-[#172024]/15 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Award className="w-4 h-4 text-[#226B68] shrink-0" />
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[#172024] truncate">
                          {cert.title}
                        </div>
                        <div className="text-[11px] text-[#526268]">
                          {cert.issuer} • {cert.year}
                        </div>
                      </div>
                    </div>
                    {cert.certificateUrl && (
                      <a
                        href={cert.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-lg bg-[#172024] hover:bg-[#C4552D] text-[#FBF8F1] text-[11px] font-bold shrink-0 transition-colors cursor-pointer"
                      >
                        View
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
