import React, { useState, useEffect } from 'react';
import { Menu, X, ShieldAlert, Shield } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

interface NavItem {
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Safety Tips', href: '#safety-tips' },
  { label: 'Emergency', href: '#emergency' },
  { label: 'Legal Rights', href: '#legal-rights' },
  { label: 'Self-Defense', href: '#self-defense' },
  { label: 'Myth vs Fact', href: '#myth-vs-fact' },
  { label: 'Stats', href: '#statistics' },
  { label: 'Resources', href: '#resources' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const offset = 80; // height of the navbar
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
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md shadow-sm border-b border-purple-100/50 dark:border-purple-950/20 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => handleNavClick(e, '#root')}
            className="flex items-center gap-2 group focus:outline-none"
            id="nav-logo"
          >
            <div className="p-2 rounded-xl bg-purple-600 text-white shadow-md shadow-purple-500/20 dark:shadow-none transition-transform group-hover:scale-105">
              <Shield className="w-5 h-5" />
            </div>
            <span className="font-sans font-semibold text-lg tracking-tight text-purple-900 dark:text-purple-100">
              Aegis<span className="text-purple-600 dark:text-purple-400">Women</span>
            </span>
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center gap-1.5">
            <div className="flex items-center gap-1 mr-4 bg-purple-50/50 dark:bg-purple-950/20 p-1 rounded-full border border-purple-100/40 dark:border-purple-900/10">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  id={`nav-link-${item.href.substring(1)}`}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="px-3 py-1.5 rounded-full text-[13px] font-medium text-zinc-600 dark:text-zinc-300 hover:text-purple-700 dark:hover:text-purple-300 hover:bg-white dark:hover:bg-zinc-900/60 transition-all"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <ThemeToggle id="navbar-theme-toggle" />
            <a
              href="#emergency"
              onClick={(e) => handleNavClick(e, '#emergency')}
              className="ml-4 px-4 py-2 rounded-full bg-red-600 hover:bg-red-700 text-white text-xs font-semibold tracking-wide uppercase shadow-lg shadow-red-500/10 transition-all flex items-center gap-1.5 hover:scale-105 focus:ring-2 focus:ring-red-500"
              id="nav-sos-btn"
            >
              <ShieldAlert className="w-4 h-4" />
              SOS Helplines
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle id="mobile-navbar-theme-toggle" />
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-lg text-zinc-600 dark:text-zinc-300 hover:bg-purple-50 dark:hover:bg-purple-950/30 focus:outline-none"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        id="mobile-menu-drawer"
        className={`lg:hidden fixed top-[60px] left-0 w-full bg-white dark:bg-zinc-950 border-b border-purple-100 dark:border-purple-950/40 shadow-xl transition-all duration-300 origin-top overflow-hidden ${
          isOpen ? 'max-h-screen py-4 opacity-100' : 'max-h-0 py-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="px-4 space-y-1">
          {navItems.map((item) => (
            <a
              key={item.href}
              id={`mobile-nav-link-${item.href.substring(1)}`}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="block px-4 py-3 rounded-lg text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:text-purple-700 dark:hover:text-purple-300 hover:bg-purple-50 dark:hover:bg-purple-950/20 transition-all"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-2 pb-1 border-t border-purple-50 dark:border-purple-950/20 mt-2">
            <a
              href="#emergency"
              onClick={(e) => handleNavClick(e, '#emergency')}
              className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-lg bg-red-600 text-white font-semibold text-sm shadow-md"
              id="mobile-nav-sos-btn"
            >
              <ShieldAlert className="w-4 h-4" />
              SOS Helplines Now
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
