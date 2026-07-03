import React, { useState } from 'react';
import { selfDefenseData } from '../data';
import { ShieldAlert, Info, ArrowUpRight, CheckCircle, Hand } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function SelfDefense() {
  const [activeTechIdx, setActiveTechIdx] = useState<number>(0);
  const activeTech = selfDefenseData[activeTechIdx];

  return (
    <section id="self-defense" className="py-24 bg-purple-50/20 dark:bg-zinc-950/40 scroll-mt-16 border-t border-purple-100/30 dark:border-purple-950/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-bold text-purple-600 dark:text-purple-400 tracking-widest uppercase">
            Confidence & Preparation
          </h2>
          <h3 className="text-3xl sm:text-4xl font-sans font-extrabold tracking-tight text-zinc-900 dark:text-white">
            Educational Self-Defense Basics
          </h3>
          <div className="h-1 w-12 bg-purple-600 dark:bg-purple-500 mx-auto rounded-full" />
          <p className="text-zinc-600 dark:text-zinc-300 font-light text-sm">
            Self-defense is 90% mental and situational. True tactical training begins with asserting physical boundaries, projecting authority, and utilizing physics to escape physical holds quickly.
          </p>
        </div>

        {/* Info Box + Graphic Column */}
        <div className="grid lg:grid-cols-12 gap-12 items-start mb-16" id="self-defense-main-grid">
          
          {/* Interactive Slide Control */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest mb-4">
              Beginner Safety Core Moves
            </h4>
            {selfDefenseData.map((tech, idx) => {
              const isSelected = idx === activeTechIdx;
              return (
                <button
                  key={tech.id}
                  id={`self-defense-btn-${tech.id}`}
                  onClick={() => setActiveTechIdx(idx)}
                  className={`w-full p-4.5 rounded-2xl border text-left transition-all flex items-center justify-between cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                    isSelected
                      ? 'bg-purple-600 border-purple-600 text-white shadow-lg shadow-purple-500/15 scale-[1.02]'
                      : 'bg-white dark:bg-zinc-900/60 border-purple-100/40 dark:border-purple-900/20 text-zinc-700 dark:text-zinc-300 hover:border-purple-200 dark:hover:border-purple-900/40 hover:bg-purple-50/50 dark:hover:bg-purple-950/20'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center border ${
                      isSelected ? 'bg-white/20 border-white/40' : 'bg-purple-50 dark:bg-purple-950/50 border-purple-100 dark:border-purple-900/10 text-purple-700 dark:text-purple-400'
                    }`}>
                      {idx + 1}
                    </span>
                    <span className="text-[13px] font-bold tracking-tight">
                      {tech.title}
                    </span>
                  </div>
                  <ArrowUpRight className={`w-4 h-4 transition-transform duration-300 ${isSelected ? 'rotate-45' : 'text-zinc-400 group-hover:translate-x-0.5'}`} />
                </button>
              );
            })}

            {/* Support Message */}
            <div className="p-5 rounded-2xl bg-purple-50/50 dark:bg-zinc-900/30 border border-purple-100/30 dark:border-purple-950/10 text-zinc-500 dark:text-zinc-400 text-xs font-light leading-relaxed">
              <span className="font-bold text-purple-950 dark:text-purple-300 block mb-1">
                Looking for practical drills?
              </span>
              We encourage attending a local, certified, non-violent martial art workshop (such as Krav Maga, Brazilian Jiu-Jitsu, or Empowerment Self-Defense) to practice these mechanical muscle movements safely with an active sparring partner.
            </div>
          </div>

          {/* Active Detail Display */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTechIdx}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="bg-white dark:bg-zinc-900 border border-purple-100/50 dark:border-purple-950/10 p-6 sm:p-8 rounded-3xl shadow-xl shadow-purple-900/5 dark:shadow-none space-y-6"
                id="active-defense-detail"
              >
                <div className="space-y-1.5 pb-4 border-b border-purple-50 dark:border-purple-950/10">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-purple-600 dark:text-purple-400 flex items-center gap-1">
                    <Hand className="w-3 h-3" /> Step-by-Step Educational Drill
                  </span>
                  <h4 className="text-xl font-bold text-zinc-950 dark:text-white font-sans">
                    {activeTech.title}
                  </h4>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 font-light">
                    {activeTech.description}
                  </p>
                </div>

                {/* Steps */}
                <div className="space-y-4">
                  {activeTech.steps.map((step, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <span className="flex-shrink-0 text-[10px] font-bold w-5 h-5 rounded-md bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-400 flex items-center justify-center mt-0.5">
                        {idx + 1}
                      </span>
                      <p className="text-sm text-zinc-600 dark:text-zinc-300 font-light leading-relaxed">
                        {step}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Mechanic Tip Box */}
                <div className="p-4 rounded-xl bg-purple-50/50 dark:bg-zinc-950/40 border border-purple-100/30 dark:border-purple-950/5 flex items-start gap-3 text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed font-light">
                  <Info className="w-4 h-4 text-purple-600 dark:text-purple-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-purple-950 dark:text-purple-300 font-bold block mb-0.5">Safety Physics Key:</strong>
                    {activeTech.visualTip}
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

          {/* Core Graphic Visual */}
          <div className="lg:col-span-3 flex justify-center">
            <div
              className="w-full max-w-sm rounded-3xl overflow-hidden border border-purple-100 dark:border-purple-950/20 shadow-lg shadow-purple-500/[0.03] bg-purple-50 flex flex-col justify-between"
              id="self-defense-graphic-container"
            >
              <div className="aspect-[4/3] relative bg-purple-100 overflow-hidden">
                <img
                  src="/src/assets/images/self_defense_basics_1783092385210.jpg"
                  alt="A clean vector demonstration of women self defense posture, non-violent stance"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-950/15 via-transparent to-transparent pointer-events-none" />
              </div>
              <div className="p-4 bg-white dark:bg-zinc-900 border-t border-purple-100/50 dark:border-purple-950/20 text-center">
                <p className="text-[11px] text-purple-950/70 dark:text-purple-300/80 font-medium">
                  Confidence Posture Visual
                </p>
                <p className="text-[10px] text-zinc-400 dark:text-zinc-500 font-light mt-0.5">
                  Educational guidance representing a balanced, defensive guard stance.
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
