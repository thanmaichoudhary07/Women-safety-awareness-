import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Modular Sections
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import SafetyTips from './components/SafetyTips';
import Helplines from './components/Helplines';
import LegalAwareness from './components/LegalAwareness';
import SelfDefense from './components/SelfDefense';
import MythsFacts from './components/MythsFacts';
import Statistics from './components/Statistics';
import Resources from './components/Resources';
import FAQ from './components/FAQ';
import ContactFeedback from './components/ContactFeedback';
import Footer from './components/Footer';

export default function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor scroll height to show/hide Scroll-to-Top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-800 dark:text-zinc-100 transition-colors duration-300 flex flex-col justify-between">
      {/* Dynamic Header */}
      <Navbar />

      {/* Main Structural Components */}
      <main className="flex-grow">
        {/* Section 1: Hero */}
        <Hero />

        {/* Section 2: About */}
        <About />

        {/* Section 3: Safety Tips */}
        <SafetyTips />

        {/* Section 4: Emergency Helplines */}
        <Helplines />

        {/* Section 5: Rights & Legal Awareness */}
        <LegalAwareness />

        {/* Section 6: Self-Defense Awareness */}
        <SelfDefense />

        {/* Section 7: Myth vs Fact */}
        <MythsFacts />

        {/* Section 8: Statistics */}
        <Statistics />

        {/* Section 9: Resources */}
        <Resources />

        {/* Section 10: FAQ */}
        <FAQ />

        {/* Section 11: Contact & Feedback */}
        <ContactFeedback />
      </main>

      {/* Section 12: Footer */}
      <Footer />

      {/* Floating Action Elements: Scroll To Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            key="scroll-to-top"
            initial={{ opacity: 0, scale: 0.85, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 10 }}
            transition={{ duration: 0.25 }}
            onClick={scrollToTop}
            id="scroll-to-top-btn"
            className="fixed bottom-6 right-6 p-3.5 rounded-full bg-purple-600 hover:bg-purple-700 text-white shadow-xl shadow-purple-500/20 z-40 transition-transform hover:scale-110 active:scale-95 focus:outline-none focus:ring-2 focus:ring-purple-500 cursor-pointer"
            aria-label="Scroll back to top of page"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
