import React from 'react';
import { legalRightsData } from '../data';
import { Scale, Home, Eye, Lock, AlertTriangle, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function LegalAwareness() {
  const getIcon = (id: string) => {
    switch (id) {
      case 'harassment':
        return <Scale className="w-5 h-5" />;
      case 'domestic':
        return <Home className="w-5 h-5" />;
      case 'stalking':
        return <Eye className="w-5 h-5" />;
      case 'cybercrime':
        return <Lock className="w-5 h-5" />;
      default:
        return <Scale className="w-5 h-5" />;
    }
  };

  return (
    <section id="legal-rights" className="py-24 bg-white dark:bg-zinc-950 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-bold text-purple-600 dark:text-purple-400 tracking-widest uppercase">
            Legal Literacy
          </h2>
          <h3 className="text-3xl sm:text-4xl font-sans font-extrabold tracking-tight text-zinc-900 dark:text-white">
            Rights & Statutory Protections
          </h3>
          <div className="h-1 w-12 bg-purple-600 dark:bg-purple-500 mx-auto rounded-full" />
          <p className="text-zinc-600 dark:text-zinc-300 font-light text-sm">
            Legal literacy is a formidable shield. Familiarize yourself with key protective frameworks that guard against gender harassment, physical intimidation, cyber harassment, and domestic threats.
          </p>
        </div>

        {/* Rights Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12" id="legal-rights-grid">
          {legalRightsData.map((right, index) => (
            <motion.div
              key={right.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 sm:p-8 rounded-3xl bg-purple-50/20 dark:bg-zinc-900/40 border border-purple-100/50 dark:border-purple-950/10 hover:border-purple-200 dark:hover:border-purple-900/30 hover:bg-white dark:hover:bg-zinc-900 transition-all duration-300 flex flex-col justify-between"
              id={`legal-right-card-${right.id}`}
            >
              <div className="space-y-4">
                {/* Badge & Icon */}
                <div className="flex items-start justify-between">
                  <div className="p-3 rounded-xl bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-400">
                    {getIcon(right.id)}
                  </div>
                  {right.actName && (
                    <span className="text-[10px] font-bold text-purple-950/50 dark:text-purple-400/60 uppercase tracking-widest text-right max-w-[180px]">
                      {right.actName}
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="space-y-2">
                  <h4 className="text-lg font-bold text-zinc-950 dark:text-white font-sans">
                    {right.title}
                  </h4>
                  <p className="text-[13px] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
                    {right.description}
                  </p>
                </div>

                {/* Key Protections Checklist */}
                <div className="pt-4 border-t border-purple-100/30 dark:border-purple-950/10 space-y-3">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-purple-800 dark:text-purple-400">
                    Statutory Provisions Included:
                  </p>
                  <ul className="space-y-2.5">
                    {right.keyPoints.map((point, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2.5 text-xs text-zinc-600 dark:text-zinc-300 font-light leading-relaxed">
                        <ChevronRight className="w-4 h-4 text-purple-500 flex-shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Legal Disclaimer Box */}
        <div className="max-w-4xl mx-auto" id="legal-disclaimer-box">
          <div className="rounded-2xl p-5 sm:p-6 bg-amber-50/50 dark:bg-amber-950/10 border border-amber-200/40 dark:border-amber-900/20 text-amber-900 dark:text-amber-200 flex items-start gap-4">
            <div className="p-2 rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 flex-shrink-0">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h5 className="text-[13px] font-extrabold uppercase tracking-wide">
                Important Information & Disclaimer
              </h5>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 font-light leading-relaxed">
                The information outlined above is for basic educational and awareness purposes only and does not constitute formal legal advice. Legislative acts, protective codes, and reporting procedures vary significantly across states, territories, and countries. Always research and verify statutory provisions and official filing methods through verified local government departments, certified legal counsel, or official police portals before taking action.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
