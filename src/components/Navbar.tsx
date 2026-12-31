import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Volume2, VolumeX, X } from 'lucide-react';
import { AkMonogram } from './AkMonogram';
import { SITE_CONFIG } from '../data/siteConfig';

export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

/**
 * Floating glassmorphism navigation bar with active section tracking,
 * responsive mobile drawer, and opt-in sound toggle (defaults strictly to OFF).
 */
export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  soundEnabled,
  onToggleSound,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'px-3 pt-3 sm:px-6' : 'px-4 pt-5 sm:px-8'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full border px-4 py-2.5 transition-all duration-300 sm:px-6 ${
          scrolled
            ? 'border-white/12 bg-[#090B11]/80 shadow-[0_12px_40px_rgba(0,0,0,0.5)] backdrop-blur-xl'
            : 'border-white/8 bg-[#090B11]/45 backdrop-blur-md'
        }`}
      >
        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="group flex items-center gap-3 focus-visible:outline-offset-4"
          aria-label="AK Design Studio — Home"
        >
          <AkMonogram
            size={34}
            className="transition-transform duration-300 group-hover:scale-105"
          />
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold tracking-[0.14em] text-[#F4F4F6] sm:text-[15px]">
              {SITE_CONFIG.brandName}
            </span>
            <span className="mt-1 hidden font-mono text-[9px] uppercase tracking-[0.28em] text-[#D4AF37] sm:inline">
              {SITE_CONFIG.ownerName}
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative rounded-full px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors ${
                    isActive
                      ? 'text-[#F3D982]'
                      : 'text-[#8E92A4] hover:text-[#F4F4F6]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/12"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Actions: Sound Toggle & Mobile Drawer */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleSound}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? 'Mute ambient sound' : 'Enable ambient sound'}
            title={soundEnabled ? 'Sound ON (click to mute)' : 'Sound OFF (click to enable)'}
            className={`inline-flex h-9 items-center gap-2 rounded-full border px-3 font-mono text-[10px] uppercase tracking-[0.18em] transition-all ${
              soundEnabled
                ? 'border-[#D4AF37]/45 bg-[#D4AF37]/15 text-[#F3D982]'
                : 'border-white/10 bg-white/[0.03] text-[#8E92A4] hover:border-white/25 hover:text-[#F4F4F6]'
            }`}
          >
            {soundEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{soundEnabled ? 'ON' : 'OFF'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#F4F4F6] transition-colors hover:border-[#D4AF37]/40 lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-3 max-w-7xl overflow-hidden rounded-3xl border border-white/12 bg-[#090B11]/95 p-5 shadow-2xl backdrop-blur-2xl lg:hidden"
          >
            <ul className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(item.id);
                      }}
                      className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-xs font-medium uppercase tracking-[0.16em] transition-colors ${
                        isActive
                          ? 'border-[#D4AF37]/40 bg-[#D4AF37]/12 text-[#F3D982]'
                          : 'border-white/5 bg-white/[0.02] text-[#8E92A4] hover:border-white/15 hover:text-[#F4F4F6]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />}
                    </a>
                  </li>
                );
              })}
            </ul>
            <p className="mt-4 border-t border-white/8 pt-3 text-center font-mono text-[10px] uppercase tracking-[0.24em] text-[#8E92A4]">
              {SITE_CONFIG.tagline}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
