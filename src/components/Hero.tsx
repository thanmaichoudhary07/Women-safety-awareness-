import React from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Sparkles, ShieldCheck } from 'lucide-react';

export default function Hero() {
  const scrollToAbout = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const target = document.querySelector('#about');
    if (target) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = target.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-24 pb-16 flex items-center justify-center overflow-hidden bg-gradient-to-b from-purple-50 via-white to-white dark:from-zinc-950 dark:via-zinc-950 dark:to-zinc-950"
    >
      {/* Decorative Orbs */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 rounded-full bg-purple-300/20 dark:bg-purple-900/10 blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 rounded-full bg-pink-300/20 dark:bg-pink-900/5 blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Text */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-purple-100/60 dark:bg-purple-950/40 border border-purple-200/50 dark:border-purple-900/30 text-purple-800 dark:text-purple-300 text-xs font-semibold uppercase tracking-wider"
              id="hero-badge"
            >
              <ShieldCheck className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              Community & Safety First
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-sans font-extrabold tracking-tight text-zinc-900 dark:text-white leading-tight sm:leading-none"
              id="hero-title"
            >
              Empowering Women, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-purple-500 to-pink-500 dark:from-purple-400 dark:to-pink-400">
                Building a Safer Tomorrow
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-zinc-600 dark:text-zinc-300 max-w-2xl mx-auto lg:mx-0 font-light leading-relaxed"
              id="hero-tagline"
            >
              Equipping every woman with the knowledge, awareness, legal literacy, and active self-defense confidence to navigate the physical and digital world safely and fearlessly.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
              id="hero-ctas"
            >
              <button
                onClick={scrollToAbout}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-purple-600 hover:bg-purple-700 text-white font-medium text-sm tracking-wide shadow-xl shadow-purple-500/20 dark:shadow-none transition-all flex items-center justify-center gap-2 hover:scale-105 active:scale-95 cursor-pointer focus:ring-2 focus:ring-purple-500"
                id="hero-btn-learn"
              >
                Learn More
                <ArrowDown className="w-4 h-4 animate-bounce" />
              </button>
              <a
                href="#emergency"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-white dark:bg-zinc-900 text-purple-700 dark:text-purple-300 border border-purple-200/60 dark:border-purple-900/50 font-medium text-sm tracking-wide shadow-sm hover:bg-purple-50/50 dark:hover:bg-purple-950/20 transition-all flex items-center justify-center gap-2 hover:scale-105"
                id="hero-btn-sos"
              >
                Emergency Helplines
              </a>
            </motion.div>
          </div>

          {/* Hero Illustration */}
          <div className="lg:col-span-5 relative flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-full max-w-md lg:max-w-none aspect-[16/11] lg:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-zinc-900/50 shadow-purple-500/10 dark:shadow-none bg-purple-100"
              id="hero-image-wrapper"
            >
              <img
                src="/src/assets/images/womens_empowerment_hero_1783092368328.jpg"
                alt="Diverse empowered women standing strong together, flat digital vector art"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-purple-950/20 via-transparent to-transparent pointer-events-none" />
              
              {/* Overlay card */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-sm p-4 rounded-2xl border border-white/20 dark:border-purple-900/10 flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-400">
                  <Sparkles className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h4 className="text-[13px] font-bold text-purple-950 dark:text-white">Knowledge is Safety</h4>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400">Join the movement for safe, equal spaces.</p>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
