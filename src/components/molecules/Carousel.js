'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Carousel({
  items = [],
  renderItem,
  className = '',
  autoPlay = true,
  autoPlayInterval = 4200,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const isHoveredRef = useRef(false);

  const total = items.length;

  useEffect(() => {
    setCurrentIndex(0);
    setDirection(1);
  }, [items.length]);

  const handleNext = useCallback(() => {
    if (total <= 1) return;
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handlePrev = useCallback(() => {
    if (total <= 1) return;
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (!autoPlay || total <= 1) return;
    const timer = setInterval(() => {
      if (!isHoveredRef.current) {
        setDirection(1);
        setCurrentIndex((prev) => (prev + 1) % total);
      }
    }, autoPlayInterval);

    return () => clearInterval(timer);
  }, [autoPlay, total, autoPlayInterval]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev]);

  if (total === 0) {
    return (
      <div className="py-16 text-center text-[#C8C3E6]">
        No projects match this category.
      </div>
    );
  }

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 80 : -80,
      opacity: 0,
      scale: 0.97,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: 290,
        damping: 26,
      },
    },
    exit: (dir) => ({
      x: dir > 0 ? -80 : 80,
      opacity: 0,
      scale: 0.97,
      transition: { duration: 0.22, ease: 'easeInOut' },
    }),
  };

  const safeIndex = total > 0 ? Math.min(currentIndex, total - 1) : 0;
  const currentItem = items[safeIndex];

  return (
    <div className={`relative w-full select-none py-2 ${className}`}>
      <div
        className="relative mx-auto w-full max-w-3xl px-1 sm:px-0 h-[610px] sm:h-[550px]"
        onMouseEnter={() => {
          isHoveredRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveredRef.current = false;
        }}
      >
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.div
            key={currentItem ? currentItem.id || safeIndex : safeIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            drag={total > 1 ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(e, info) => {
              if (info.offset.x < -60) handleNext();
              else if (info.offset.x > 60) handlePrev();
            }}
            className="w-full h-full cursor-grab active:cursor-grabbing"
          >
            {currentItem ? (renderItem ? renderItem(currentItem, safeIndex) : currentItem) : null}
          </motion.div>
        </AnimatePresence>
      </div>

      {total > 1 && (
        <div className="mt-8 flex items-center justify-center gap-5">
          <motion.button
            type="button"
            onClick={handlePrev}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            className="p-3 rounded-full bg-[#1C0E3E] hover:bg-[#673DE6] border border-[#8C85FF]/30 text-white shadow-lg transition-colors cursor-pointer"
            aria-label="Previous project"
          >
            <ChevronLeft className="w-5 h-5" />
          </motion.button>

          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#180C36]/90 border border-white/10 backdrop-blur-md">
            {items.map((_, dotIdx) => (
              <button
                key={dotIdx}
                type="button"
                onClick={() => {
                  setDirection(dotIdx > safeIndex ? 1 : -1);
                  setCurrentIndex(dotIdx);
                }}
                aria-label={`Go to project ${dotIdx + 1}`}
                className="group p-1 cursor-pointer"
              >
                <div
                  className={`h-2 rounded-full transition-all duration-300 ${
                    dotIdx === safeIndex
                      ? 'w-7 bg-[#8C85FF] shadow-[0_0_12px_rgba(140,133,255,0.7)]'
                      : 'w-2 bg-white/25 group-hover:bg-white/50'
                  }`}
                />
              </button>
            ))}
          </div>

          <motion.button
            type="button"
            onClick={handleNext}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            className="p-3 rounded-full bg-[#1C0E3E] hover:bg-[#673DE6] border border-[#8C85FF]/30 text-white shadow-lg transition-colors cursor-pointer"
            aria-label="Next project"
          >
            <ChevronRight className="w-5 h-5" />
          </motion.button>
        </div>
      )}

      {total > 1 && (
        <div className="text-center mt-3 text-xs font-semibold text-[#B5AFE0]">
          Showcase <span className="text-[#8C85FF]">{safeIndex + 1}</span> of {total} • Hover card to pause
        </div>
      )}
    </div>
  );
}
