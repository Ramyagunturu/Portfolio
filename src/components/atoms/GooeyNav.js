'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

/**
 * GooeyNav Component
 * Inspired by ReactBits (https://reactbits.dev/components/gooey-nav)
 * Features SVG gooey liquid filter with spring-animated fluid blobs between buttons.
 */
export default function GooeyNav({
  items = [],
  activeId,
  onChange,
  className = "",
  filterId = "gooey-nav-filter"
}) {
  const containerRef = useRef(null);
  const [blobStyle, setBlobStyle] = useState({ left: 0, width: 0, height: 0, top: 0 });
  const [prevLeft, setPrevLeft] = useState(0);
  const itemRefs = useRef({});

  useEffect(() => {
    const activeEl = itemRefs.current[activeId];
    const container = containerRef.current;
    if (activeEl && container) {
      const containerRect = container.getBoundingClientRect();
      const activeRect = activeEl.getBoundingClientRect();
      const newLeft = activeRect.left - containerRect.left;
      
      setPrevLeft(blobStyle.left || newLeft);
      setBlobStyle({
        left: newLeft,
        top: activeRect.top - containerRect.top,
        width: activeRect.width,
        height: activeRect.height
      });
    }
  }, [activeId, items]);

  const movingRight = blobStyle.left > prevLeft;

  return (
    <div className={`relative inline-flex items-center select-none ${className}`}>
      {/* SVG Gooey Filter Definition */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <filter id={filterId}>
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -8"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      {/* Main Container */}
      <div 
        ref={containerRef}
        className="relative flex items-center p-1.5 rounded-2xl bg-gray-950/80 border border-white/[0.08] backdrop-blur-md overflow-visible shadow-lg shadow-black/40"
      >
        {/* Gooey Liquid Layer */}
        <div 
          className="absolute inset-0 pointer-events-none overflow-visible"
          style={{ filter: `url(#${filterId})` }}
        >
          {blobStyle.width > 0 && (
            <>
              {/* Primary Active Blob */}
              <motion.div
                className="absolute rounded-xl bg-indigo-600"
                animate={{
                  left: blobStyle.left,
                  top: blobStyle.top,
                  width: blobStyle.width,
                  height: blobStyle.height,
                }}
                transition={{
                  type: "spring",
                  stiffness: 380,
                  damping: 28,
                  mass: 0.8
                }}
              />

              {/* Trailing Liquid Droplet (Gooey effect) */}
              <motion.div
                className="absolute rounded-full bg-indigo-500"
                animate={{
                  left: movingRight ? blobStyle.left - 6 : blobStyle.left + blobStyle.width - 10,
                  top: blobStyle.top + blobStyle.height / 2 - 8,
                  width: 16,
                  height: 16,
                  scale: [1, 1.4, 0],
                  opacity: [0.8, 1, 0]
                }}
                key={activeId}
                transition={{
                  duration: 0.45,
                  ease: "easeInOut"
                }}
              />
            </>
          )}
        </div>

        {/* Buttons Layer (Rendered crisp on top of gooey blobs) */}
        <div className="relative z-10 flex items-center gap-1">
          {items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                ref={(el) => (itemRefs.current[item.id] = el)}
                onClick={() => onChange(item.id)}
                className={`relative px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all duration-200 cursor-pointer outline-none ${
                  isActive 
                    ? 'text-white font-semibold shadow-sm' 
                    : 'text-gray-400 hover:text-gray-100 hover:bg-white/[0.03]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
