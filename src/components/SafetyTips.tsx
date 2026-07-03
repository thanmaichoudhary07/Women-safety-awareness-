import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { safetyTipsData } from '../data';
import { Shield, MapPin, Globe, Briefcase, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function SafetyTips() {
  const [activeTab, setActiveTab] = useState<string>('personal');

  // Map category IDs to icons
  const getIcon = (id: string, className = "w-5 h-5") => {
    switch (id) {
      case 'personal':
        return <Shield className={className} />;
      case 'travel':
        return <MapPin className={className} />;
      case 'online':
        return <Globe className={className} />;
      case 'workplace':
        return <Briefcase className={className} />;
      case 'emergency':
        return <AlertCircle className={className} />;
      default:
        return <Shield className={className} />;
    }
  };

  const activeCategory = safetyTipsData.find((category) => category.id === activeTab) || safetyTipsData[0];

  return (
    <section id="safety-tips" className="py-24 bg-purple-50/30 dark:bg-zinc-950 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-bold text-purple-600 dark:text-purple-400 tracking-widest uppercase">
            Practical Handbook
          </h2>
          <h3 className="text-3xl sm:text-4xl font-sans font-extrabold tracking-tight text-zinc-900 dark:text-white">
            Essential Safety Protocols
          </h3>
          <div className="h-1 w-12 bg-purple-600 dark:bg-purple-500 mx-auto rounded-full" />
          <p className="text-zinc-600 dark:text-zinc-300 font-light text-sm">
            Access tactical, curated recommendations for every facet of life. Toggle through the modules below to review physical, digital, professional, and transit safety protocols.
          </p>
        </div>

        {/* Interactive Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12" id="safety-tips-tabs">
          {safetyTipsData.map((category) => {
            const isSelected = category.id === activeTab;
            return (
              <button
                key={category.id}
                id={`tip-tab-${category.id}`}
                onClick={() => setActiveTab(category.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-full text-xs font-semibold tracking-wide border transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                  isSelected
                    ? 'bg-purple-600 border-purple-600 text-white shadow-lg shadow-purple-500/15'
                    : 'bg-white dark:bg-zinc-900/60 border-purple-100/50 dark:border-purple-900/30 text-zinc-600 dark:text-zinc-300 hover:border-purple-200 dark:hover:border-purple-900/50 hover:bg-purple-50/40 dark:hover:bg-purple-950/20'
                }`}
              >
                {getIcon(category.id, 'w-4 h-4')}
                {category.title}
              </button>
            );
          })}
        </div>

        {/* Active Content Panel */}
        <div className="max-w-4xl mx-auto" id="safety-tips-content">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="bg-white dark:bg-zinc-900 rounded-3xl p-6 sm:p-10 border border-purple-100/50 dark:border-purple-950/10 shadow-xl shadow-purple-900/5 dark:shadow-none"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-purple-50 dark:border-purple-950/20">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-purple-600 dark:text-purple-400">
                    {getIcon(activeCategory.id, 'w-5 h-5')}
                    <span className="text-[11px] font-bold tracking-widest uppercase">Curated Guide</span>
                  </div>
                  <h4 className="text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white font-sans">
                    {activeCategory.title} Tips
                  </h4>
                </div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-sm sm:text-right font-light leading-relaxed">
                  {activeCategory.description}
                </p>
              </div>

              {/* Checklist list */}
              <div className="space-y-4">
                {activeCategory.tips.map((tip, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.08 }}
                    className="flex items-start gap-4 p-4 rounded-xl bg-purple-50/30 dark:bg-zinc-950/20 border border-purple-50/50 dark:border-purple-950/5 hover:border-purple-100 dark:hover:border-purple-900/25 transition-all"
                    id={`safety-tip-item-${activeTab}-${idx}`}
                  >
                    <div className="p-1 rounded-full bg-purple-100 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400 mt-0.5 flex-shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <p className="text-sm text-zinc-600 dark:text-zinc-300 font-light leading-relaxed">
                      {tip}
                    </p>
                  </motion.div>
                ))}
              </div>

            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
