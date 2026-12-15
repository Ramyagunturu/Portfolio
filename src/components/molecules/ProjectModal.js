'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Zap, Info, Check } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    setActiveTab('overview');
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [project, onClose]);

  const portals = project?.portalsList || project?.subProjects || [];
  const hasPortals = portals.length > 0;

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 md:p-8 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#070214]/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#140930] border border-[#8C85FF]/30 shadow-[0_30px_90px_rgba(7,2,20,0.85)] z-10 text-[#F8F7FF] p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-5 right-5 p-2.5 rounded-xl bg-white/[0.06] text-[#C8C3E6] hover:text-white hover:bg-[#673DE6]/40 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-wrap items-center gap-2 mb-3 text-xs font-semibold text-[#C8C3E6] pr-10">
              <span className="px-2.5 py-1 rounded-full bg-[#673DE6]/30 border border-[#8C85FF]/40 text-[#EDE9FE]">
                {project.type}
              </span>
              <span>•</span>
              <span>{project.category}</span>
              {project.company && (
                <>
                  <span>•</span>
                  <span className="text-white">{project.company}</span>
                </>
              )}
              {project.status && (
                <>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1.5 text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    {project.status}
                  </span>
                </>
              )}
            </div>

            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-white mb-2 tracking-tight">
              {project.title}
            </h2>
            <p className="text-[#B5AFE0] text-sm sm:text-base mb-6 leading-relaxed">
              {project.subtitle}
            </p>

            {project.isInternal && (
              <div className="mb-6 p-4 rounded-2xl bg-[#673DE6]/15 border border-[#8C85FF]/30 flex items-start gap-3 text-xs sm:text-sm text-[#E2DEF8]">
                <Info className="w-4 h-4 text-[#8C85FF] shrink-0 mt-0.5" />
                <span>
                  <strong>Enterprise Workplace Project:</strong> Engineered for{' '}
                  <strong>{project.company}</strong> in a pre-release staging environment. Source code and deployment links are internal to the organization.
                </span>
              </div>
            )}

            {/* Animated Tab Bar */}
            <div className="inline-flex flex-wrap gap-1 p-1.5 rounded-2xl bg-[#0D0522] border border-white/10 mb-6">
              {[
                { id: 'overview', label: 'Overview' },
                ...(hasPortals
                  ? [
                      {
                        id: 'portals',
                        label:
                          project.filterType === 'workplace'
                            ? `Portals (${portals.length})`
                            : `Modules (${portals.length})`,
                      },
                    ]
                  : []),
                { id: 'architecture', label: 'Technical Architecture' },
                ...(project.engineeringDecisions
                  ? [{ id: 'engineering', label: 'Engineering Decisions' }]
                  : []),
              ].map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                      isActive ? 'text-white' : 'text-[#A9A2D6] hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="modalActiveTab"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-[#673DE6] shadow-md -z-0"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-semibold rounded-full bg-white/[0.06] border border-white/10 text-[#E2DEF8]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#A9A2D6]">
                    Project Scope &amp; Implementation
                  </h3>
                  <p className="text-[#E2DEF8] text-sm sm:text-base leading-relaxed">
                    {project.fullDetails}
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#A9A2D6]">
                    Key Technical Deliverables
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {project.keyFeatures.map((feat, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 flex items-start gap-2.5"
                      >
                        <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3" />
                        </span>
                        <span className="text-xs sm:text-sm text-[#EDE9FE] leading-snug">
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'portals' && hasPortals && (
              <div className="space-y-4">
                <p className="text-sm text-[#B5AFE0]">
                  Detailed breakdown of the {portals.length} modules/platforms delivered:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {portals.map((sub, sIdx) => (
                    <div
                      key={sIdx}
                      className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 space-y-2"
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#8C85FF] shrink-0" />
                        <span className="text-sm font-bold text-white">{sub.name}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#C8C3E6] leading-relaxed">
                        {sub.role || sub.details}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'architecture' && (
              <div className="space-y-4">
                <p className="text-sm text-[#B5AFE0]">
                  Architectural pipeline and engineering phases implemented:
                </p>
                <div className="space-y-3">
                  {project.architecture.map((arch, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/[0.04] border border-white/10"
                    >
                      <span className="w-7 h-7 rounded-xl bg-[#673DE6]/35 border border-[#8C85FF]/40 text-[#EDE9FE] flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <div className="space-y-1">
                        <div className="font-bold text-white text-sm">{arch.step}</div>
                        <p className="text-[#C8C3E6] text-xs sm:text-sm leading-relaxed">
                          {arch.details}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'engineering' && project.engineeringDecisions && (
              <div className="space-y-4">
                <p className="text-sm text-[#B5AFE0]">
                  Technical trade-offs and engineering choices:
                </p>
                <div className="space-y-3">
                  {project.engineeringDecisions.map((item, dIdx) => (
                    <div
                      key={dIdx}
                      className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 space-y-1.5"
                    >
                      <div className="text-sm font-bold text-white flex items-center gap-2">
                        <Zap className="w-4 h-4 text-[#8C85FF] shrink-0" />
                        <span>{item.title}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#C8C3E6] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8 pt-5 border-t border-white/10 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 text-xs sm:text-sm font-bold text-white bg-[#673DE6] hover:bg-[#5025D1] rounded-xl transition-colors cursor-pointer"
              >
                Close Details
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
