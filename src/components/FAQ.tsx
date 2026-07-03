import React, { useState } from 'react';
import { faqData } from '../data';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function FAQ() {
  const [activeId, setActiveId] = useState<string | null>(faqData[0]?.id || null);

  const toggleFAQ = (id: string) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  const handleKeyDown = (e: React.KeyboardEvent, id: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleFAQ(id);
    }
  };

  return (
    <section id="faq" className="py-24 bg-purple-50/20 dark:bg-zinc-950/40 scroll-mt-16 border-t border-purple-100/30 dark:border-purple-950/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-bold text-purple-600 dark:text-purple-400 tracking-widest uppercase">
            Questions & Answers
          </h2>
          <h3 className="text-3xl sm:text-4xl font-sans font-extrabold tracking-tight text-zinc-900 dark:text-white">
            Frequently Asked Questions
          </h3>
          <div className="h-1 w-12 bg-purple-600 dark:bg-purple-500 mx-auto rounded-full" />
          <p className="text-zinc-600 dark:text-zinc-300 font-light text-sm">
            Review detailed, expert-backed guidance on reporting procedures, mobile safety configurations, choosing security alarms, and supporting peers in crisis.
          </p>
        </div>

        {/* Accordion Layout */}
        <div className="max-w-3xl mx-auto space-y-4 font-sans" id="faq-accordion-container">
          {faqData.map((item, index) => {
            const isOpen = activeId === item.id;
            return (
              <div
                key={item.id}
                id={`faq-item-${item.id}`}
                className={`rounded-2xl border transition-all overflow-hidden ${
                  isOpen
                    ? 'bg-white dark:bg-zinc-900 border-purple-200 dark:border-purple-900/60 shadow-lg shadow-purple-900/[0.02]'
                    : 'bg-purple-50/30 dark:bg-zinc-900/30 border-purple-100/40 dark:border-purple-950/10 hover:border-purple-200/60 dark:hover:border-purple-900/30 hover:bg-white dark:hover:bg-zinc-900'
                }`}
              >
                {/* Accordion Trigger Header */}
                <div
                  role="button"
                  id={`faq-trigger-${item.id}`}
                  tabIndex={0}
                  onClick={() => toggleFAQ(item.id)}
                  onKeyDown={(e) => handleKeyDown(e, item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="flex items-center justify-between gap-4 p-5 sm:p-6 cursor-pointer select-none focus:outline-none"
                >
                  <div className="flex items-start gap-3.5">
                    <HelpCircle className="w-5 h-5 text-purple-600 dark:text-purple-400 flex-shrink-0 mt-0.5" />
                    <h4 className="text-sm sm:text-[15px] font-bold text-zinc-950 dark:text-white leading-snug">
                      {item.question}
                    </h4>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-zinc-400 dark:text-zinc-500 transition-transform duration-300 flex-shrink-0 ${
                      isOpen ? 'rotate-180 text-purple-600 dark:text-purple-400' : ''
                    }`}
                  />
                </div>

                {/* Accordion Collapsible Panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${item.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-5 pb-6 sm:px-6 sm:pb-7 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 font-light leading-relaxed border-t border-purple-50 dark:border-purple-950/10 pt-4 ml-8">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
