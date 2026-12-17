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
        <div className="mt-7 flex items-center justify-center">
          <div className="inline-flex items-center gap-3 px-2.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md shadow-sm">
            <button
              type="button"
              onClick={handlePrev}
              className="p-2 rounded-full text-[#C8C3E6] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Previous project"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-1.5 px-1">
              {items.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  type="button"
                  onClick={() => {
                    setDirection(dotIdx > safeIndex ? 1 : -1);
                    setCurrentIndex(dotIdx);
                  }}
                  aria-label={`Go to project ${dotIdx + 1}`}
                  className="p-1 cursor-pointer"
                >
                  <div
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      dotIdx === safeIndex
                        ? 'w-5 bg-[#8C85FF]'
                        : 'w-1.5 bg-white/25 hover:bg-white/50'
                    }`}
                  />
                </button>
              ))}
            </div>

            <span className="text-[11px] font-mono tabular-nums text-[#C8C3E6] px-2 border-l border-white/10">
              {String(safeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>

            <button
              type="button"
              onClick={handleNext}
              className="p-2 rounded-full text-[#C8C3E6] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Next project"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
