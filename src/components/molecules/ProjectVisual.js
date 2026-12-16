'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Video,
  Lock,
  Cpu,
  Layers,
  CalendarCheck,
} from 'lucide-react';

export default function ProjectVisual({ project }) {
  const id = project?.id;

  if (id === 'festify-ai-event-planner') {
    const bars = [
      { label: 'Venue & Stage', pct: '78%', color: 'from-[#226B68] to-[#3AAFA9]' },
      { label: 'Floral & Decor', pct: '62%', color: 'from-[#C4552D] to-[#E07A5F]' },
      { label: 'Audio & Lights', pct: '85%', color: 'from-[#B5892E] to-[#D4AF37]' },
    ];
    return (
      <div className="rounded-xl bg-[#F6F1E5] border border-[#172024]/15 p-3.5 space-y-2">
        <div className="flex items-center justify-between text-[11px] font-mono font-bold text-[#172024]">
          <span className="inline-flex items-center gap-1.5">
            <CalendarCheck className="w-3.5 h-3.5 text-[#226B68]" />
            Event Budget &amp; Vendor Sync
          </span>
          <span className="text-[#226B68]">Active</span>
        </div>
        <div className="space-y-1.5">
          {bars.map((b, i) => (
            <div key={b.label} className="space-y-1">
              <div className="flex justify-between text-[10px] font-mono text-[#526268]">
                <span>{b.label}</span>
                <span>{b.pct}</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-[#E6DEC9] overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: b.pct }}
                  transition={{ duration: 0.65, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className={`h-full rounded-full bg-gradient-to-r ${b.color}`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (id === 'narayana-schools-website' || id === 'narayana-react-modernization') {
    const isSchools = id === 'narayana-schools-website';
    return (
      <div className="rounded-xl bg-[#F6F1E5] border border-[#172024]/15 p-3.5 flex items-center justify-between gap-3">
        <div className="px-3 py-2 rounded-lg bg-[#FBF8F1] border border-[#172024]/15 text-center">
          <div className="text-[10px] font-mono text-[#526268]">
            {isSchools ? 'UI Layer' : 'Legacy'}
          </div>
          <div className="text-xs font-bold text-[#172024]">
            {isSchools ? 'React / Next' : 'PHP Pages'}
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center relative">
          <div className="h-[2px] w-full bg-[#172024]/15 rounded-full overflow-hidden relative">
            <motion.div
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
              className="w-1/2 h-full bg-gradient-to-r from-transparent via-[#C4552D] to-transparent"
            />
          </div>
          <ArrowRight className="w-4 h-4 text-[#C4552D] shrink-0 mx-1" />
        </div>

        <div className="px-3 py-2 rounded-lg bg-[#226B68] text-center text-[#FBF8F1]">
          <div className="text-[10px] font-mono opacity-80">
            {isSchools ? 'Enquiry Flow' : 'Modernized'}
          </div>
          <div className="text-xs font-bold">
            {isSchools ? 'REST API ✓' : 'React SPA'}
          </div>
        </div>
      </div>
    );
  }

  if (id === 'narayana-liveclass') {
    const waveHeights = [40, 75, 55, 90, 60, 80, 45, 70];
    return (
      <div className="rounded-xl bg-[#F6F1E5] border border-[#172024]/15 p-3.5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#226B68]/15 border border-[#226B68]/30 flex items-center justify-center text-[#226B68]">
            <Video className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-[#172024]">Live Classroom Stream</div>
            <div className="text-[10px] font-mono text-[#526268]">Responsive 16:9 • Zero CLS</div>
          </div>
        </div>

        <div className="flex items-end gap-1 h-7">
          {waveHeights.map((h, i) => (
            <motion.span
              key={i}
              animate={{ height: [`${h * 0.45}%`, `${h}%`, `${h * 0.55}%`] }}
              transition={{
                duration: 1.1,
                repeat: Infinity,
                repeatType: 'reverse',
                delay: i * 0.1,
              }}
              className="w-1.5 rounded-full bg-[#226B68]"
            />
          ))}
        </div>
      </div>
    );
  }

  if (id === 'shikshayatan-lead-nurture') {
    const steps = ['Student Details', 'Regex Check', 'Admissions CRM'];
    return (
      <div className="rounded-xl bg-[#F6F1E5] border border-[#172024]/15 p-3 grid grid-cols-3 gap-2">
        {steps.map((step, i) => (
          <motion.div
            key={step}
            initial={{ opacity: 0.6, y: 3 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: i * 0.12 }}
            className="p-2 rounded-lg bg-[#FBF8F1] border border-[#172024]/12 flex flex-col items-center text-center gap-1"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-[#226B68]" />
            <span className="text-[10px] font-semibold text-[#172024] leading-tight">{step}</span>
          </motion.div>
        ))}
      </div>
    );
  }

  if (id === 'malicious-url-detection') {
    const layers = ['Char Matrix', '1D ConvNet', 'BatchNorm + Dropout'];
    return (
      <div className="rounded-xl bg-[#F6F1E5] border border-[#172024]/15 p-3 space-y-2">
        <div className="flex items-center justify-between text-[11px] font-mono font-bold text-[#172024]">
          <span className="inline-flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 text-[#C4552D]" />
            1D CNN URL Pattern Pipeline
          </span>
          <span className="inline-flex items-center gap-1 text-[#226B68]">
            <ShieldCheck className="w-3.5 h-3.5" />
            Classified
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {layers.map((layer, idx) => (
            <motion.div
              key={layer}
              animate={{
                borderColor: [
                  'rgba(23,32,36,0.12)',
                  'rgba(196,85,45,0.55)',
                  'rgba(23,32,36,0.12)',
                ],
              }}
              transition={{ duration: 2.2, repeat: Infinity, delay: idx * 0.5 }}
              className="px-2 py-1.5 rounded-lg bg-[#FBF8F1] border text-center text-[10px] font-mono font-semibold text-[#172024]"
            >
              {layer}
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  if (id === 'blockchain-voting') {
    const blocks = ['Biometric Auth', 'SHA-256 Hash', 'Immutable Block'];
    return (
      <div className="rounded-xl bg-[#F6F1E5] border border-[#172024]/15 p-3 grid grid-cols-3 gap-2">
        {blocks.map((block, idx) => (
          <motion.div
            key={block}
            animate={{ y: [0, -2, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: idx * 0.35 }}
            className="p-2 rounded-lg bg-[#FBF8F1] border border-[#226B68]/30 flex flex-col items-center text-center gap-1"
          >
            <Lock className="w-3.5 h-3.5 text-[#C4552D]" />
            <span className="text-[10px] font-semibold text-[#172024] leading-tight">{block}</span>
          </motion.div>
        ))}
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-[#F6F1E5] border border-[#172024]/15 p-3 flex items-center gap-3">
      <Layers className="w-4 h-4 text-[#226B68]" />
      <span className="text-xs font-mono font-semibold text-[#172024]">{project?.category}</span>
    </div>
  );
}
