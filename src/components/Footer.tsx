import React, { useState } from 'react';
import { Instagram, Twitter, Facebook, Github, Linkedin, Shield, Info, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Footer() {
  const [activeModal, setActiveModal] = useState<'privacy' | 'disclaimer' | null>(null);

  const handleModalClose = () => setActiveModal(null);

  return (
    <footer className="relative bg-zinc-950 text-zinc-400 py-16 border-t border-purple-950/20" id="main-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid md:grid-cols-12 gap-8 items-start mb-12">
          
          {/* Brand/Column 1 */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2" id="footer-logo">
              <div className="p-2 rounded-lg bg-purple-600 text-white w-fit">
                <Shield className="w-4 h-4" />
              </div>
              <span className="font-sans font-semibold text-base tracking-tight text-white">
                Aegis<span className="text-purple-400">Women</span>
              </span>
            </div>
            <p className="text-xs text-zinc-500 font-light leading-relaxed max-w-sm">
              An open-source, non-profit community portal dedicated to women's physical, digital, and professional security literacy. Empowerment through active education.
            </p>
          </div>

          {/* Links/Column 2 */}
          <div className="md:col-span-4 space-y-3">
            <h5 className="text-[11px] font-bold text-white uppercase tracking-wider">
              Legal & Informational Notice
            </h5>
            <div className="flex flex-col gap-2 text-xs font-light">
              <button
                onClick={() => setActiveModal('privacy')}
                className="hover:text-purple-400 transition-colors text-left focus:outline-none cursor-pointer"
                id="footer-link-privacy"
              >
                Privacy Policy
              </button>
              <button
                onClick={() => setActiveModal('disclaimer')}
                className="hover:text-purple-400 transition-colors text-left focus:outline-none cursor-pointer"
                id="footer-link-disclaimer"
              >
                Safety & Legal Disclaimer
              </button>
            </div>
          </div>

          {/* Socials/Column 3 */}
          <div className="md:col-span-3 space-y-4">
            <h5 className="text-[11px] font-bold text-white uppercase tracking-wider">
              Follow Our Safety Campaigns
            </h5>
            <div className="flex items-center gap-3" id="footer-social-icons">
              {[
                { icon: <Instagram className="w-4 h-4" />, href: 'https://instagram.com' },
                { icon: <Twitter className="w-4 h-4" />, href: 'https://twitter.com' },
                { icon: <Facebook className="w-4 h-4" />, href: 'https://facebook.com' },
                { icon: <Linkedin className="w-4 h-4" />, href: 'https://linkedin.com' },
                { icon: <Github className="w-4 h-4" />, href: 'https://github.com' },
              ].map((soc, idx) => (
                <a
                  key={idx}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:bg-purple-950/40 hover:border-purple-900/50 transition-all flex items-center justify-center hover:scale-110"
                >
                  {soc.icon}
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Divider & Copyright */}
        <div className="border-t border-zinc-900 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-zinc-600 font-light">
          <p>© {new Date().getFullYear()} AegisWomen Initiative. All rights reserved.</p>
          <div className="flex items-center gap-1">
            <Info className="w-3.5 h-3.5 text-zinc-700" />
            <span>Dedicated to human safety and awareness.</span>
          </div>
        </div>

      </div>

      {/* Interactive Information Modals */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleModalClose}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              id="footer-modal-backdrop"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-lg bg-zinc-900 border border-purple-950/40 rounded-3xl p-6 sm:p-8 text-zinc-300 z-10 shadow-2xl max-h-[85vh] overflow-y-auto"
              id="footer-modal-content"
            >
              <button
                onClick={handleModalClose}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
                aria-label="Close dialog"
                id="footer-modal-close-btn"
              >
                <X className="w-5 h-5" />
              </button>

              {activeModal === 'privacy' ? (
                <div className="space-y-4">
                  <h4 className="text-lg font-bold text-white font-sans flex items-center gap-2">
                    <Shield className="w-5 h-5 text-purple-400" />
                    Privacy Policy Notice
                  </h4>
                  <p className="text-xs leading-relaxed font-light">
                    Your trust is of paramount importance to us. This Women’s Safety Awareness portal is built solely as an open-access educational, non-commercial website.
                  </p>
                  <ul className="space-y-2 text-xs leading-relaxed font-light list-disc pl-4 text-zinc-400">
                    <li><strong>No Tracking:</strong> We do not deploy cookies, analytics scripts, or hidden telemetry trackers to gather your personal browsing habits.</li>
                    <li><strong>Strict Contact Isolation:</strong> Details provided through our Feedback form (Name, Email, Message) are handled purely within transient memory for demonstration and never exported to mailing brokers.</li>
                    <li><strong>Vetted Links:</strong> External links lead strictly to trusted NGOs, government support centers, or official iOS/Android application marketplaces.</li>
                  </ul>
                  <p className="text-[10px] text-zinc-500 italic">
                    Last updated: July 2026.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <h4 className="text-lg font-bold text-white font-sans flex items-center gap-2">
                    <Info className="w-5 h-5 text-purple-400" />
                    Safety & Legal Disclaimer
                  </h4>
                  <p className="text-xs leading-relaxed font-light">
                    The informational materials, legal act references, self-defense tutorials, and suggested third-party resources contained on this website are compiled for general education and awareness purposes only.
                  </p>
                  <ul className="space-y-2 text-xs leading-relaxed font-light list-disc pl-4 text-zinc-400">
                    <li><strong>Not Legal Advice:</strong> Legislation references (such as Title IX or POSH guidelines) represent broad overviews. Statutory rules are modified frequently; always cross-reference official civil codes before drafting complaints.</li>
                    <li><strong>Self-Defense Caution:</strong> Physical self-defense de-escalations require intensive professional training. Do not engage in high-risk physical interactions without certified martial supervision.</li>
                    <li><strong>Independent Helplines:</strong> Helplines listed are independent charity organizations. We do not operate or manage rescue services.</li>
                  </ul>
                  <p className="text-xs font-semibold text-purple-400">
                    In cases of immediate physical threat or safety crisis, always call your primary government emergency services (like 911 / 112 / 999) instantly.
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </footer>
  );
}
