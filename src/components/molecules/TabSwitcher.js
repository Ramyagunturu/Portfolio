'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function TabSwitcher({
  tabs = [],
  activeTab,
  onTabChange,
  className = '',
  layoutId = 'activeFilterTab',
  theme = 'dark',
}) {
  const isLight = theme === 'light';

  return (
    <div
      className={`inline-flex flex-wrap items-center gap-1 p-1.5 rounded-full border ${
        isLight
          ? 'bg-[#F2EEFF] border-[#673DE6]/15'
          : 'bg-[#1A0E3A]/85 border-white/10 backdrop-blur-md'
      } ${className}`}
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onTabChange(tab.id)}
            className={`relative px-4 py-2 text-xs sm:text-sm font-semibold rounded-full transition-colors duration-200 cursor-pointer ${
              isActive
                ? 'text-white'
                : isLight
                  ? 'text-[#5C5F6E] hover:text-[#1D1E20]'
                  : 'text-[#C8C3E6] hover:text-white'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-full bg-[#673DE6] shadow-[0_6px_20px_rgba(103,61,230,0.45)] -z-0"
              />
            )}
            <span className="relative z-10">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
