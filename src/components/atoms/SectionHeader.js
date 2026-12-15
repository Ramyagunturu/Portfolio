'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function SectionHeader({
  overline,
  title,
  highlight,
  description,
  rightElement = null,
  theme = 'dark',
  align = 'left',
  className = '',
}) {
  const isLight = theme === 'light';
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col ${
        isCenter
          ? 'items-center text-center'
          : 'md:flex-row md:items-end justify-between'
      } gap-6 mb-10 sm:mb-12 ${className}`}
    >
      <div className={`space-y-2.5 ${isCenter ? 'max-w-2xl mx-auto' : 'max-w-2xl'}`}>
        {overline && (
          <div
            className={`inline-block text-xs font-bold tracking-widest uppercase ${
              isLight ? 'text-[#673DE6]' : 'text-[#A59BFF]'
            }`}
          >
            {overline}
          </div>
        )}
        <h2
          className={`text-3xl sm:text-4xl lg:text-[42px] font-display font-extrabold tracking-tight leading-[1.15] ${
            isLight ? 'text-[#1D1E20]' : 'text-white'
          }`}
        >
          {title}{' '}
          {highlight && (
            <span className={isLight ? 'text-[#673DE6]' : 'text-[#C4B5FD]'}>
              {highlight}
            </span>
          )}
        </h2>
        {description && (
          <p
            className={`text-sm sm:text-base leading-relaxed ${
              isLight ? 'text-[#5C5F6E]' : 'text-[#C8C3E6]'
            } ${isCenter ? 'mx-auto max-w-xl' : 'max-w-xl'}`}
          >
            {description}
          </p>
        )}
      </div>

      {rightElement && (
        <div className={isCenter ? 'mx-auto' : 'self-start md:self-auto shrink-0'}>
          {rightElement}
        </div>
      )}
    </motion.div>
  );
}
