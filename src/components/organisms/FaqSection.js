'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import SectionHeader from '@/components/atoms/SectionHeader';

const faqItems = [
  {
    question: 'What roles and opportunities is Gunturu Ramyasri currently looking for?',
    answer:
      'I am currently working as an Associate Software Engineer and welcome opportunities in Software Engineering and Front-End Engineering where I can build scalable React.js and Next.js applications, craft responsive interfaces, and contribute across full-stack or data-driven product teams.',
  },
  {
    question: 'What production experience do you have at GTET?',
    answer:
      'I have been working as an Associate Software Engineer at GTET since June 17, 2026 on Narayana Schools and educational group platforms (modernizing legacy PHP portals into React.js applications with REST API enquiry forms, building Live Class interfaces, and implementing the Shikshayatan Lead Nurture module), following a 6-month Front-End Intern role (Dec 2025 – June 2026) on the nLearn portal.',
  },
  {
    question: 'What academic & technical projects have you built beyond your workplace projects?',
    answer:
      'Beyond enterprise front-end migrations, I built a 1D CNN-based Malicious URL Detection model in Python using Dropout and Batch Normalization, a Blockchain Secure Voting System combining biometric authentication with SHA-256 hashing, and full-stack Next.js web applications.',
  },
  {
    question: 'What is your academic background and certification profile?',
    answer:
      'I graduated with a B.Tech in Computer Science & Engineering (Data Science) from Malineni Lakshmaiah Women’s Engineering College (CGPA 7.75, 2021–2025), and hold verified certifications including Oracle Cloud Infrastructure Architect Associate, HackerRank Python Programming, and NPTEL IoT.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-20 md:py-24 bg-white text-[#1D1E20] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          theme="light"
          align="center"
          overline="Quick Answers"
          title="Frequently Asked"
          highlight="Questions"
          description="Key highlights about my engineering experience, availability, and technical capabilities."
        />

        <div className="space-y-3.5">
          {faqItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.06 }}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-[#FAF9FF] border-[#673DE6]/40 shadow-[0_14px_35px_-12px_rgba(103,61,230,0.18)]'
                    : 'bg-white border-[#2F1C6A]/10 hover:border-[#673DE6]/30'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle
                      className={`w-5 h-5 shrink-0 transition-colors ${
                        isOpen ? 'text-[#673DE6]' : 'text-[#8C85FF]'
                      }`}
                    />
                    <span className="font-display font-bold text-sm sm:text-base text-[#1D1E20]">
                      {item.question}
                    </span>
                  </div>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? 'bg-[#673DE6] text-white'
                        : 'bg-[#F2EEFF] text-[#673DE6]'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pl-14 text-sm text-[#5C5F6E] leading-relaxed">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
