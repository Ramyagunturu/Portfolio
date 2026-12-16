'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Sun, Sunset, Moon } from 'lucide-react';
import SeaVoyage3DCanvas from '@/components/atoms/SeaVoyage3DCanvas';
import ScrollProgress from '@/components/atoms/ScrollProgress';
import Navbar from '@/components/organisms/Navbar';
import VoyageChapters from '@/components/organisms/VoyageChapters';
import HouseSection from '@/components/organisms/HouseSection';
import CreditsSection from '@/components/organisms/CreditsSection';
import Footer from '@/components/organisms/Footer';
import ProjectModal from '@/components/molecules/ProjectModal';

const SKY_MODES = ['day', 'sunset', 'night'];

export default function PortfolioPage() {
  const [modalProject, setModalProject] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [skyTheme, setSkyTheme] = useState('day');

  const waypoints = useMemo(
    () => [
      { id: 'sea-chart', code: '00', shortTitle: 'Home', wx: -5, wz: 0, cardAlign: 'center' },
      { id: 'festify', code: '01', shortTitle: 'Festify', wx: 15, wz: -18, cardAlign: 'left' },
      { id: 'narayana-schools', code: '02', shortTitle: 'Narayana Schools', wx: -16, wz: -46, cardAlign: 'right' },
      { id: 'narayana-portals', code: '03', shortTitle: '4 Portals', wx: 16, wz: -76, cardAlign: 'left' },
      { id: 'liveclass', code: '04', shortTitle: 'Live Class', wx: -15, wz: -106, cardAlign: 'right' },
      { id: 'shikshayatan', code: '05', shortTitle: 'Shikshayatan', wx: 16, wz: -136, cardAlign: 'left' },
      { id: 'malicious-url', code: '06', shortTitle: 'URL CNN', wx: -16, wz: -166, cardAlign: 'right' },
      { id: 'blockchain', code: '07', shortTitle: 'Blockchain', wx: 15, wz: -196, cardAlign: 'left' },
      { id: 'experience', code: '08', shortTitle: 'GTET Work', wx: -13, wz: -226, cardAlign: 'center' },
      { id: 'skills', code: '09', shortTitle: 'Tech Stack', wx: 14, wz: -256, cardAlign: 'center' },
      { id: 'house', code: '10', shortTitle: 'Education & Connect', wx: 0, wz: -288, isHouse: true, cardAlign: 'center' },
      { id: 'credits', code: '11', shortTitle: 'Overview', wx: 0, wz: -320, cardAlign: 'center' },
    ],
    []
  );

  // Track active chapter cleanly WITHOUT mutating history during scroll
  useEffect(() => {
    const handleScroll = () => {
      const mid = window.scrollY + window.innerHeight * 0.45;
      for (let i = 0; i < waypoints.length; i++) {
        const el = document.getElementById(waypoints[i].id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (mid >= top && mid < top + height) {
            setActiveIndex(i);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [waypoints]);

  const scrollToWaypoint = useCallback((id, idx) => {
    setActiveIndex(idx);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  // Optional keyboard ArrowLeft / ArrowRight navigation across islands
  useEffect(() => {
    const handleKey = (e) => {
      if (modalProject) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowRight') {
        const nextIdx = Math.min(waypoints.length - 1, activeIndex + 1);
        scrollToWaypoint(waypoints[nextIdx].id, nextIdx);
      } else if (e.key === 'ArrowLeft') {
        const prevIdx = Math.max(0, activeIndex - 1);
        scrollToWaypoint(waypoints[prevIdx].id, prevIdx);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, modalProject, scrollToWaypoint, waypoints]);

  const cycleSkyTheme = () => {
    setSkyTheme((prev) => {
      const idx = SKY_MODES.indexOf(prev);
      return SKY_MODES[(idx + 1) % SKY_MODES.length];
    });
  };

  const activeStop = waypoints[activeIndex] || waypoints[0];
  const hasPrev = activeIndex > 0;
  const hasNext = activeIndex < waypoints.length - 1;

  return (
    <div className="min-h-screen bg-[#D9EAEB] text-[#172024] selection:bg-[#226B68] selection:text-[#FBF8F1] relative">
      <SeaVoyage3DCanvas
        waypoints={waypoints}
        activeIndex={activeIndex}
        skyTheme={skyTheme}
        onSelectWaypoint={scrollToWaypoint}
      />
      <ScrollProgress />
      <Navbar />

      <main className="relative z-10">
        <VoyageChapters onSelectProject={setModalProject} />
        <HouseSection />
        <CreditsSection onSelectProject={setModalProject} />
      </main>

      {/* Right-Edge Compass Waypoints Rail */}
      <aside
        aria-label="Portfolio sections"
        className="hidden xl:flex fixed right-4 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-2.5"
      >
        {waypoints.map((wp, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={wp.id}
              type="button"
              onClick={() => scrollToWaypoint(wp.id, idx)}
              aria-label={`Jump to ${wp.shortTitle}`}
              className="group flex items-center gap-2 cursor-pointer"
            >
              <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-[#172024] text-[#FBF8F1] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-sm">
                [{wp.code}] {wp.shortTitle}
              </span>
              <span
                className={`w-3 h-3 rounded-full border transition-all ${
                  isActive
                    ? 'bg-[#C4552D] border-[#172024] scale-125 shadow-sm'
                    : 'bg-[#FBF8F1] border-[#172024]/45 group-hover:border-[#C4552D]'
                }`}
              />
            </button>
          );
        })}
      </aside>

      {/* Bottom Interactive Floating Section Navigator + Dynamic Sky Toggle */}
      {activeStop.id !== 'credits' && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2">
          <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-[#FFFFFF]/95 backdrop-blur-md border-2 border-[#17222D]/20 shadow-md text-[11px] font-mono font-bold text-[#172024]">
            <button
              type="button"
              disabled={!hasPrev}
              onClick={() => hasPrev && scrollToWaypoint(waypoints[activeIndex - 1].id, activeIndex - 1)}
              aria-label="Previous stop"
              className="p-1 rounded-full hover:bg-[#EFE6D5] disabled:opacity-30 transition-colors cursor-pointer disabled:cursor-default"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <span className="px-2 whitespace-nowrap">
              <span className="text-[#C4552D]">[{activeStop.code}]</span> {activeStop.shortTitle}
            </span>
            <button
              type="button"
              disabled={!hasNext}
              onClick={() => hasNext && scrollToWaypoint(waypoints[activeIndex + 1].id, activeIndex + 1)}
              aria-label="Next stop"
              className="p-1 rounded-full hover:bg-[#EFE6D5] disabled:opacity-30 transition-colors cursor-pointer disabled:cursor-default"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={cycleSkyTheme}
            title={`Switch atmosphere (currently ${skyTheme})`}
            aria-label={`Switch sky atmosphere, currently ${skyTheme}`}
            className="p-2 rounded-full bg-[#FFFFFF]/95 backdrop-blur-md border-2 border-[#17222D]/20 shadow-md text-[#172024] hover:bg-[#FFE9B8] transition-colors cursor-pointer"
          >
            {skyTheme === 'day' && <Sun className="w-3.5 h-3.5 text-[#D97706]" />}
            {skyTheme === 'sunset' && <Sunset className="w-3.5 h-3.5 text-[#C4552D]" />}
            {skyTheme === 'night' && <Moon className="w-3.5 h-3.5 text-[#226B68]" />}
          </button>
        </div>
      )}

      <Footer />

      <ProjectModal
        project={modalProject}
        onClose={() => setModalProject(null)}
      />
    </div>
  );
}
