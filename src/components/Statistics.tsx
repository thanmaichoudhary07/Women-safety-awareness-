import React, { useState, useEffect, useRef } from 'react';
import { statisticsData } from '../data';
import { Award, Landmark, TrendingUp, Info } from 'lucide-react';
import { motion, useInView } from 'motion/react';

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const end = value;
    const duration = 1200; // ms
    const stepTime = Math.max(Math.floor(duration / end), 12);
    
    const timer = setInterval(() => {
      start += 1;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [value, isInView]);

  return (
    <span ref={ref} className="font-display font-extrabold text-4xl sm:text-5xl text-purple-950 dark:text-purple-100">
      {count}
      <span className="text-purple-600 dark:text-purple-400">{suffix}</span>
    </span>
  );
}

export default function Statistics() {
  return (
    <section id="statistics" className="py-24 bg-purple-50/20 dark:bg-zinc-950/40 scroll-mt-16 border-t border-purple-100/30 dark:border-purple-950/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-bold text-purple-600 dark:text-purple-400 tracking-widest uppercase">
            Data Insights
          </h2>
          <h3 className="text-3xl sm:text-4xl font-sans font-extrabold tracking-tight text-zinc-900 dark:text-white">
            Safety Studies & Global Realities
          </h3>
          <div className="h-1 w-12 bg-purple-600 dark:bg-purple-500 mx-auto rounded-full" />
          <p className="text-zinc-600 dark:text-zinc-300 font-light text-sm">
            Empirical data informs better structural security. Review documented insights gathered by reputable global institutions and security organizations highlighting critical areas for awareness.
          </p>
        </div>

        {/* Bento-style Metric Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12" id="statistics-grid">
          {statisticsData.map((stat, index) => {
            // Circle calculations for radial progress ring
            const radius = 40;
            const circumference = 2 * Math.PI * radius;
            const strokeDashoffset = circumference - (stat.value / 100) * circumference;

            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-purple-100/50 dark:border-purple-950/10 shadow-lg shadow-purple-950/[0.02] dark:shadow-none flex flex-col justify-between h-80"
                id={`stat-card-${stat.id}`}
              >
                {/* Metric circular display */}
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-purple-600 dark:text-purple-400 tracking-widest uppercase">
                      Indicator {index + 1}
                    </span>
                    <h4 className="text-sm font-bold text-zinc-950 dark:text-white leading-snug max-w-[130px] font-sans">
                      {stat.label}
                    </h4>
                  </div>

                  {/* Radial SVG Ring */}
                  <div className="relative w-16 h-16 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                      {/* Gray track */}
                      <circle
                        cx="32"
                        cy="32"
                        r={radius}
                        className="stroke-purple-100 dark:stroke-purple-950/50 fill-transparent"
                        strokeWidth="5"
                      />
                      {/* Animated Purple Progress */}
                      <motion.circle
                        cx="32"
                        cy="32"
                        r={radius}
                        className="stroke-purple-600 dark:stroke-purple-500 fill-transparent"
                        strokeWidth="5"
                        strokeDasharray={circumference}
                        initial={{ strokeDashoffset: circumference }}
                        whileInView={{ strokeDashoffset }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: index * 0.1, ease: 'easeOut' }}
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="absolute text-[11px] font-bold text-purple-950 dark:text-purple-300">
                      {stat.value}%
                    </span>
                  </div>
                </div>

                {/* Main Counter & Description */}
                <div className="space-y-2 mt-4">
                  <div className="flex items-baseline gap-1">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="text-[12px] text-zinc-500 dark:text-zinc-400 leading-relaxed font-light">
                    {stat.description}
                  </p>
                </div>

                {/* Citation Footer */}
                <div className="border-t border-purple-50 dark:border-purple-950/20 pt-3 mt-4 flex items-center gap-1.5 text-[10px] text-zinc-400 dark:text-zinc-500 font-semibold uppercase tracking-wider">
                  <Landmark className="w-3.5 h-3.5 text-purple-400" />
                  <span className="truncate">Source: {stat.citation}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Data Disclaimer / Trust Notice */}
        <div className="max-w-4xl mx-auto rounded-2xl p-5 border border-purple-100/40 dark:border-purple-950/10 bg-white dark:bg-zinc-900/40 flex items-center gap-3" id="statistics-citations-footer">
          <Info className="w-4 h-4 text-purple-500 flex-shrink-0" />
          <p className="text-[11px] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
            Safety metrics are collected through extensive quantitative studies. These indicators are curated from surveys conducted by agencies like <span className="font-semibold">NPR</span>, the <span className="font-semibold">UN Women database</span>, and <span className="font-semibold">RAINN research</span>. Studies indicate that raising community safety awareness drastically reduces victim vulnerability.
          </p>
        </div>

      </div>
    </section>
  );
}
