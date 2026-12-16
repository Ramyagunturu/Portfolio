'use client';

import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { personalData } from '@/data/personal';

export default function Footer() {
  const footerLinks = [
    { label: 'Home', id: 'sea-chart' },
    { label: 'Projects', id: 'festify' },
    { label: 'Experience', id: 'experience' },
    { label: 'Skills', id: 'skills' },
    { label: 'Education', id: 'house' },
    { label: 'Overview', id: 'credits' },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToTarget = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="py-12 pb-16 border-t border-[#172024]/15 bg-[#F6F1E5] text-[#526268] relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full overflow-hidden ring-2 ring-[#172024]/25 shrink-0">
              <img
                src="/images/profile.jpg"
                alt={personalData.name}
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div>
              <span className="font-display font-bold text-[#172024] text-base block">
                {personalData.name}
              </span>
              <span className="text-xs text-[#226B68] font-semibold">
                {personalData.title}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold">
            {footerLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollToTarget(link.id)}
                className="text-[#526268] hover:text-[#172024] transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="p-2.5 rounded-xl bg-[#FBF8F1] border border-[#172024]/20 text-[#172024] hover:bg-[#172024] hover:text-[#FBF8F1] transition-colors cursor-pointer"
            aria-label="Back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

        <div className="pt-6 border-t border-[#172024]/12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="font-mono">
            © {new Date().getFullYear()} {personalData.name} • Associate Software Engineer
          </p>
          <div className="flex items-center gap-4">
            <a
              href={`mailto:${personalData.email}`}
              className="hover:text-[#172024] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email</span>
            </a>
            <a
              href={personalData.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#172024] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Linkedin className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>
            <a
              href={personalData.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#172024] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
