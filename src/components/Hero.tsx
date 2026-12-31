import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Instagram,
  Mail,
  MessageCircle,
  Sparkles,
  User,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { SOCIAL_LINKS, buildWhatsAppUrl } from '../data/socialLinks';
import { MagneticButton } from './MagneticButton';
import { AkMonogram } from './AkMonogram';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
  reducedMotion: boolean;
}

const SHOWCASE_MODES = [
  { id: 'monogram', label: '01 · AK MONOGRAM', caption: 'Metallic Brand Sculpture' },
  { id: 'avatar', label: '02 · CREATOR AVATAR', caption: 'Editable Portrait Slot' },
  { id: 'workspace', label: '03 · DEV WORKSPACE', caption: 'Interactive Stack Focus' },
] as const;

export const Hero: React.FC<HeroProps> = ({ onNavigate, reducedMotion }) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [showcaseIndex, setShowcaseIndex] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    const roleTimer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % SITE_CONFIG.heroRoles.length);
    }, 3000);
    const modeTimer = window.setInterval(() => {
      setShowcaseIndex((prev) => (prev + 1) % SHOWCASE_MODES.length);
    }, 4200);
    return () => {
      window.clearInterval(roleTimer);
      window.clearInterval(modeTimer);
    };
  }, [reducedMotion]);

  const activeMode = SHOWCASE_MODES[showcaseIndex];

  return (
    <section
      id="home"
      aria-label="Hero introduction"
      className="relative z-10 flex min-h-screen flex-col justify-center px-5 pb-20 pt-28 sm:px-8 lg:px-12"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-12">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7">
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full bg-[#D4AF37] shadow-[0_0_12px_#D4AF37]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#F3D982] sm:text-[11px]">
              ACT I · {SITE_CONFIG.brandName}
            </span>
          </motion.div>

          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7"
          >
            <p className="font-mono text-sm uppercase tracking-[0.34em] text-[#8E92A4] sm:text-base">
              {SITE_CONFIG.heroGreeting}
            </p>
            <h1 className="mt-2 font-display text-5xl font-extrabold leading-[0.95] tracking-tight text-[#F4F4F6] sm:text-7xl xl:text-[5.25rem]">
              <span className="text-gold-gradient">{SITE_CONFIG.ownerName}</span>
            </h1>
          </motion.div>

          {/* Rotating Title Ticker */}
          <div className="mt-5 flex min-h-[2.25rem] flex-wrap items-center gap-3">
            <Sparkles className="h-4 w-4 text-[#38BDF8]" />
            <AnimatePresence mode="wait">
              <motion.p
                key={SITE_CONFIG.heroRoles[roleIndex]}
                initial={reducedMotion ? undefined : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
                className="font-mono text-xs font-medium uppercase tracking-[0.24em] text-[#38BDF8] sm:text-sm"
              >
                {SITE_CONFIG.heroRoles[roleIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Role Pills */}
          <div className="mt-4 flex flex-wrap gap-2">
            {SITE_CONFIG.heroRoles.map((role, idx) => (
              <span
                key={role}
                className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                  idx === roleIndex
                    ? 'border-[#D4AF37]/45 bg-[#D4AF37]/12 text-[#F3D982]'
                    : 'border-white/10 bg-white/[0.03] text-[#8E92A4]'
                }`}
              >
                {role}
              </span>
            ))}
          </div>

          <motion.p
            initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.16 }}
            className="mt-7 max-w-2xl text-base leading-relaxed text-[#B6BAC9] sm:text-lg"
          >
            {SITE_CONFIG.heroDescription}
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.24 }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton
              onClick={() => onNavigate('projects')}
              className="btn-gold group"
            >
              <span>Explore My Work</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              onClick={() => onNavigate('contact')}
              className="btn-glass"
            >
              <span>Let&apos;s Connect</span>
            </MagneticButton>

            <MagneticButton
              onClick={() => onNavigate('resume')}
              className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-transparent px-5 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#8E92A4] transition-colors hover:border-[#D4AF37]/40 hover:text-[#F3D982]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download Resume</span>
            </MagneticButton>
          </motion.div>

          {/* Social Links Row */}
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.75, delay: 0.34 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#8E92A4]">
              Connect
            </span>
            <span className="h-px w-8 bg-white/15" aria-hidden="true" />
            <div className="flex items-center gap-2.5">
              <a
                href={`mailto:${SOCIAL_LINKS.email}`}
                aria-label="Email A. Kishore"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-[#8E92A4] transition-all hover:border-[#D4AF37]/50 hover:bg-[#D4AF37]/10 hover:text-[#F3D982]"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="AK Design Studio on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-[#8E92A4] transition-all hover:border-[#D4AF37]/50 hover:bg-[#D4AF37]/10 hover:text-[#F3D982]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={buildWhatsAppUrl('Hi Kishore, I visited your AK Design Studio portfolio and would like to connect.')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message on WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-[#8E92A4] transition-all hover:border-[#38BDF8]/50 hover:bg-[#38BDF8]/10 hover:text-[#38BDF8]"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Choreographed Showcase Card (complements the persistent 3D WebGL scene behind it) */}
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="glass-panel relative mx-auto max-w-md rounded-[2rem] p-5 shadow-[0_30px_90px_rgba(0,0,0,0.65)]">
            {/* Subtle top chrome bar */}
            <div className="flex items-center justify-between border-b border-white/8 pb-3.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#D4AF37]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#38BDF8]" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8E92A4]">
                {activeMode.label}
              </span>
            </div>

            {/* Choreographed centerpiece switcher */}
            <div className="relative mt-4 flex h-72 items-center justify-center overflow-hidden rounded-2xl border border-white/8 bg-gradient-to-br from-[#0E1118]/90 via-[#090B11]/85 to-[#07080C]/95 p-6">
              <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#D4AF37]/20 blur-[60px]" />
              <div className="pointer-events-none absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-[#38BDF8]/18 blur-[60px]" />

              <AnimatePresence mode="wait">
                {activeMode.id === 'monogram' && (
                  <motion.div
                    key="monogram"
                    initial={reducedMotion ? undefined : { opacity: 0, scale: 0.9, rotateY: -20 }}
                    animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, scale: 0.92, rotateY: 20 }}
                    transition={{ duration: 0.45 }}
                    className="relative z-10 flex flex-col items-center text-center"
                  >
                    <div className="animate-float-slow rounded-3xl p-2 shadow-[0_0_55px_rgba(212,175,55,0.22)]">
                      <AkMonogram size={108} />
                    </div>
                    <p className="mt-5 font-display text-lg font-bold tracking-[0.16em] text-[#F4F4F6]">
                      {SITE_CONFIG.brandName}
                    </p>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.24em] text-[#D4AF37]">
                      DESIGN THE EXPERIENCE
                    </p>
                  </motion.div>
                )}

                {activeMode.id === 'avatar' && (
                  <motion.div
                    key="avatar"
                    initial={reducedMotion ? undefined : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -14 }}
                    transition={{ duration: 0.45 }}
                    className="relative z-10 flex flex-col items-center text-center"
                  >
                    {SITE_CONFIG.profileImageUrl ? (
                      <img
                        src={SITE_CONFIG.profileImageUrl}
                        alt={SITE_CONFIG.ownerName}
                        className="h-32 w-32 rounded-full border-2 border-[#D4AF37]/50 object-cover shadow-goldglow"
                      />
                    ) : (
                      <div className="flex h-32 w-32 items-center justify-center rounded-full border border-dashed border-[#D4AF37]/45 bg-[#D4AF37]/8">
                        <User className="h-14 w-14 text-[#D4AF37]/80" />
                      </div>
                    )}
                    <p className="mt-5 font-display text-lg font-bold text-[#F4F4F6]">
                      {SITE_CONFIG.ownerName}
                    </p>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#8E92A4]">
                      {SITE_CONFIG.profileImageUrl ? 'BCA Student · Creator' : 'Portrait Placeholder — Editable'}
                    </p>
                  </motion.div>
                )}

                {activeMode.id === 'workspace' && (
                  <motion.div
                    key="workspace"
                    initial={reducedMotion ? undefined : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -14 }}
                    transition={{ duration: 0.45 }}
                    className="relative z-10 w-full rounded-xl border border-[#38BDF8]/25 bg-black/55 p-4 font-mono text-left text-[11px] leading-relaxed"
                  >
                    <p className="text-[#8E92A4]">// studio.profile.ts</p>
                    <p className="mt-2 text-[#F4F4F6]">
                      <span className="text-[#38BDF8]">const</span>{' '}
                      <span className="text-[#F3D982]">creator</span> = {'{'}
                    </p>
                    <p className="pl-4 text-[#B6BAC9]">
                      name: <span className="text-[#F3D982]">&apos;A. Kishore&apos;</span>,
                    </p>
                    <p className="pl-4 text-[#B6BAC9]">
                      degree: <span className="text-[#F3D982]">&apos;BCA Student&apos;</span>,
                    </p>
                    <p className="pl-4 text-[#B6BAC9]">
                      focus: [
                      <span className="text-[#38BDF8]">&apos;Web Dev&apos;</span>,{' '}
                      <span className="text-[#38BDF8]">&apos;Design&apos;</span>,{' '}
                      <span className="text-[#38BDF8]">&apos;AI&apos;</span>],
                    </p>
                    <p className="pl-4 text-[#B6BAC9]">
                      brand: <span className="text-[#F3D982]">&apos;AK Design Studio&apos;</span>
                    </p>
                    <p className="text-[#F4F4F6]">{'};'}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Interactive Mode Selector */}
            <div className="mt-4 grid grid-cols-3 gap-2">
              {SHOWCASE_MODES.map((mode, idx) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setShowcaseIndex(idx)}
                  className={`rounded-xl border px-2 py-2.5 font-mono text-[9px] uppercase tracking-[0.14em] transition-all sm:text-[10px] ${
                    idx === showcaseIndex
                      ? 'border-[#D4AF37]/45 bg-[#D4AF37]/12 text-[#F3D982]'
                      : 'border-white/8 bg-white/[0.02] text-[#8E92A4] hover:border-white/20 hover:text-[#F4F4F6]'
                  }`}
                >
                  {mode.id}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Scroll Cue */}
      <motion.button
        type="button"
        onClick={() => onNavigate('about')}
        initial={reducedMotion ? undefined : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        aria-label="Scroll to About section"
        className="mx-auto mt-14 inline-flex flex-col items-center gap-2 text-[#8E92A4] transition-colors hover:text-[#D4AF37] lg:mt-auto lg:pt-12"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll to Explore</span>
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.03]">
          <ArrowDown className={`h-4 w-4 ${reducedMotion ? '' : 'animate-bounce'}`} />
        </span>
      </motion.button>
    </section>
  );
};
