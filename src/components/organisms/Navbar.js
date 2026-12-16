'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowDownRight } from 'lucide-react';
import { personalData } from '@/data/personal';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'Home', id: 'sea-chart' },
    { name: 'Projects', id: 'festify' },
    { name: 'Experience', id: 'experience' },
    { name: 'Skills', id: 'skills' },
    { name: 'Education', id: 'house' },
    { name: 'Overview', id: 'credits' },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTarget = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'py-2.5 bg-[#FBF8F1]/95 backdrop-blur-md border-b border-[#172024]/15 shadow-sm'
          : 'py-3.5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3">
          {/* Brand Avatar + Name */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-3 group shrink-0 text-left cursor-pointer"
          >
            <div className="w-10 h-10 rounded-full overflow-hidden ring-2 ring-[#172024]/25 group-hover:ring-[#C4552D] transition-all shrink-0 bg-[#FBF8F1]">
              <img
                src="/images/profile.jpg"
                alt={personalData.name}
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-base sm:text-lg text-[#172024] tracking-tight leading-none group-hover:text-[#226B68] transition-colors">
                {personalData.name}
              </span>
              <span className="text-[11px] font-medium text-[#526268] tracking-wide mt-1">
                Associate Software Engineer
              </span>
            </div>
          </button>

          {/* Center Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#FBF8F1]/85 px-2 py-1 rounded-full border border-[#172024]/15">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToTarget(item.id)}
                className="px-3.5 py-1.5 text-xs font-semibold text-[#526268] hover:text-[#172024] hover:bg-[#EFE6D5] rounded-full transition-colors cursor-pointer"
              >
                {item.name}
              </button>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => scrollToTarget('house')}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-[#FBF8F1] bg-[#172024] hover:bg-[#C4552D] rounded-full transition-colors cursor-pointer"
            >
              <span>Contact</span>
              <ArrowDownRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="p-2 rounded-xl bg-[#FBF8F1] border border-[#172024]/15 text-[#172024]"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#FBF8F1] border-b border-[#172024]/15 mt-2 px-4 pt-3 pb-5 overflow-hidden"
          >
            <div className="flex flex-col gap-1.5">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    scrollToTarget(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className="text-left px-4 py-2 text-sm font-semibold text-[#172024] hover:bg-[#EFE6D5] rounded-xl cursor-pointer"
                >
                  {item.name}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
