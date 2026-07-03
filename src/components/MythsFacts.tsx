import React, { useState } from 'react';
import { mythFactsData } from '../data';
import { HelpCircle, CheckCircle2, RotateCw } from 'lucide-react';
import { motion } from 'motion/react';

export default function MythsFacts() {
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});

  const toggleCard = (id: string) => {
    setFlippedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleKeyDown = (e: React.KeyboardEvent, id: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleCard(id);
    }
  };

  return (
    <section id="myth-vs-fact" className="py-24 bg-white dark:bg-zinc-950 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-bold text-purple-600 dark:text-purple-400 tracking-widest uppercase">
            Busting Stereotypes
          </h2>
          <h3 className="text-3xl sm:text-4xl font-sans font-extrabold tracking-tight text-zinc-900 dark:text-white">
            Myth vs. Fact
          </h3>
          <div className="h-1 w-12 bg-purple-600 dark:bg-purple-500 mx-auto rounded-full" />
          <p className="text-zinc-600 dark:text-zinc-300 font-light text-sm">
            Stereotypes and misinformation often cloud constructive discussions around safety. Click or tap any card below to flip it and review the empirical realities backed by trusted security surveys.
          </p>
        </div>

        {/* 3D Flipping Card Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 perspective-1000" id="myth-cards-grid">
          {mythFactsData.map((item, idx) => {
            const isFlipped = !!flippedCards[item.id];
            return (
              <div
                key={item.id}
                id={`myth-card-${item.id}`}
                onClick={() => toggleCard(item.id)}
                onKeyDown={(e) => handleKeyDown(e, item.id)}
                role="button"
                tabIndex={0}
                aria-label={`Myth vs Fact card. Myth: ${item.myth}. Press Enter to see the Fact.`}
                aria-expanded={isFlipped}
                className="relative w-full h-80 cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-500 rounded-3xl"
              >
                {/* Flipping Container */}
                <div
                  className={`relative w-full h-full transition-transform duration-700 transform-style-3d ${
                    isFlipped ? 'rotate-y-180' : ''
                  }`}
                >
                  
                  {/* FRONT side: THE MYTH */}
                  <div className="absolute inset-0 w-full h-full backface-hidden p-6 rounded-3xl bg-purple-50/40 dark:bg-zinc-900/40 border border-purple-100 dark:border-purple-950/20 flex flex-col justify-between hover:shadow-xl hover:shadow-purple-500/[0.03] transition-all duration-300">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-purple-800 dark:text-purple-300">
                        <HelpCircle className="w-5 h-5 flex-shrink-0" />
                        <span className="text-[10px] font-bold tracking-widest uppercase bg-purple-100 dark:bg-purple-950/60 px-2 py-0.5 rounded">
                          Myth
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 leading-relaxed font-sans">
                        "{item.myth}"
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-purple-600 dark:text-purple-400 font-bold border-t border-purple-100/40 dark:border-purple-950/10 pt-4">
                      <span>Click to Reveal Fact</span>
                      <RotateCw className="w-3.5 h-3.5 animate-pulse" />
                    </div>
                  </div>

                  {/* BACK side: THE FACT */}
                  <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 p-6 rounded-3xl bg-purple-600 text-white border border-purple-700 flex flex-col justify-between shadow-xl shadow-purple-500/10">
                    <div className="space-y-3 overflow-y-auto pr-1">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-purple-200" />
                        <span className="text-[10px] font-bold tracking-widest uppercase bg-white/20 px-2 py-0.5 rounded">
                          Fact
                        </span>
                      </div>
                      <p className="text-xs font-bold leading-normal text-white font-sans">
                        {item.fact}
                      </p>
                      <p className="text-[11px] text-purple-100 leading-relaxed font-light">
                        {item.explanation}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-[10px] text-purple-200 font-semibold border-t border-white/25 pt-4 mt-2">
                      <span>Tap to Flip Back</span>
                      <RotateCw className="w-3.5 h-3.5" />
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
