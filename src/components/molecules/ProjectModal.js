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
            className="fixed inset-0 bg-[#172024]/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#FBF8F1] border-2 border-[#172024]/25 shadow-2xl z-10 text-[#172024] p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-5 right-5 p-2 rounded-xl bg-[#EFE6D5] text-[#172024] hover:bg-[#172024] hover:text-[#FBF8F1] transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-wrap items-center gap-2 mb-3 text-xs font-mono font-semibold text-[#526268] pr-10">
              <span className="px-2.5 py-1 rounded-full bg-[#EFE6D5] border border-[#172024]/15 text-[#172024]">
                {project.type}
              </span>
              <span>•</span>
              <span>{project.category}</span>
              {project.company && (
                <>
                  <span>•</span>
                  <span className="text-[#226B68]">{project.company}</span>
                </>
              )}
              {project.status && (
                <>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1.5 text-[#226B68]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#226B68]" />
                    {project.status}
                  </span>
                </>
              )}
            </div>

            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-[#172024] mb-2 tracking-tight">
              {project.title}
            </h2>
            <p className="text-[#526268] text-sm sm:text-base mb-6 leading-relaxed">
              {project.subtitle}
            </p>

            {project.isInternal && (
              <div className="mb-6 p-4 rounded-2xl bg-[#EFE6D5] border border-[#172024]/15 flex items-start gap-3 text-xs sm:text-sm text-[#172024]">
                <Info className="w-4 h-4 text-[#226B68] shrink-0 mt-0.5" />
                <span>
                  <strong>Enterprise Workplace Project:</strong> Engineered for{' '}
                  <strong>{project.company}</strong> in a production environment. Source code and internal deployment links are proprietary to the organization.
                </span>
              </div>
            )}

            {/* Animated Tab Bar */}
            <div className="inline-flex flex-wrap gap-1 p-1.5 rounded-2xl bg-[#EFE6D5] border border-[#172024]/15 mb-6">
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
                      isActive ? 'text-[#FBF8F1]' : 'text-[#526268] hover:text-[#172024]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="modalActiveTab"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-[#172024] shadow-sm -z-0"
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
                      className="px-3 py-1 text-xs font-mono font-semibold rounded-full bg-[#EFE6D5] border border-[#172024]/15 text-[#172024]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="space-y-2">
                  <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#226B68]">
                    Project Scope &amp; Implementation
                  </h3>
                  <p className="text-[#172024]/90 text-sm sm:text-base leading-relaxed">
                    {project.fullDetails}
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#226B68]">
                    Key Technical Deliverables
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {project.keyFeatures.map((feat, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-2xl bg-[#F6F1E5] border border-[#172024]/12 flex items-start gap-2.5"
                      >
                        <span className="w-5 h-5 rounded-full bg-[#226B68] text-[#FBF8F1] flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3" />
                        </span>
                        <span className="text-xs sm:text-sm text-[#172024] leading-snug">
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
                <p className="text-sm text-[#526268]">
                  Detailed breakdown of the {portals.length} modules/platforms delivered:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {portals.map((sub, sIdx) => (
                    <div
                      key={sIdx}
                      className="p-4 rounded-2xl bg-[#F6F1E5] border border-[#172024]/15 space-y-2"
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#C4552D] shrink-0" />
                        <span className="text-sm font-bold text-[#172024]">{sub.name}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#526268] leading-relaxed">
                        {sub.role || sub.details}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'architecture' && (
              <div className="space-y-4">
                <p className="text-sm text-[#526268]">
                  Architectural pipeline and engineering phases implemented:
                </p>
                <div className="space-y-3">
                  {project.architecture.map((arch, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#F6F1E5] border border-[#172024]/15"
                    >
                      <span className="w-7 h-7 rounded-xl bg-[#172024] text-[#FBF8F1] flex items-center justify-center font-mono font-bold text-xs shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <div className="space-y-1">
                        <div className="font-bold text-[#172024] text-sm">{arch.step}</div>
                        <p className="text-[#526268] text-xs sm:text-sm leading-relaxed">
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
                <p className="text-sm text-[#526268]">
                  Technical trade-offs and engineering choices:
                </p>
                <div className="space-y-3">
                  {project.engineeringDecisions.map((item, dIdx) => (
                    <div
                      key={dIdx}
                      className="p-4 rounded-2xl bg-[#F6F1E5] border border-[#172024]/15 space-y-1.5"
                    >
                      <div className="text-sm font-bold text-[#172024] flex items-center gap-2">
                        <Zap className="w-4 h-4 text-[#C4552D] shrink-0" />
                        <span>{item.title}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#526268] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8 pt-5 border-t border-[#172024]/10 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 text-xs sm:text-sm font-bold text-[#FBF8F1] bg-[#172024] hover:bg-[#C4552D] rounded-xl transition-colors cursor-pointer"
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
