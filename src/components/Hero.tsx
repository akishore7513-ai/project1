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

interface HeroProps {
  onNavigate: (sectionId: string) => void;
  reducedMotion: boolean;
}

const GOLD_PARTICLES = [
  { top: '12%', left: '14%', size: 4, delay: '0s', opacity: 0.7 },
  { top: '22%', left: '84%', size: 3, delay: '0.8s', opacity: 0.55 },
  { top: '70%', left: '10%', size: 3, delay: '1.4s', opacity: 0.5 },
  { top: '78%', left: '82%', size: 5, delay: '0.4s', opacity: 0.65 },
  { top: '42%', left: '92%', size: 3, delay: '1.9s', opacity: 0.5 },
  { top: '8%', left: '54%', size: 2.5, delay: '1.1s', opacity: 0.45 },
  { top: '88%', left: '46%', size: 3.5, delay: '0.6s', opacity: 0.6 },
  { top: '34%', left: '4%', size: 2.5, delay: '2.2s', opacity: 0.45 },
] as const;

export const Hero: React.FC<HeroProps> = ({ onNavigate, reducedMotion }) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const hasPortrait = Boolean(SITE_CONFIG.profileImageUrl);

  useEffect(() => {
    if (reducedMotion) return;
    const roleTimer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % SITE_CONFIG.heroRoles.length);
    }, 3400);
    return () => window.clearInterval(roleTimer);
  }, [reducedMotion]);

  return (
    <section
      id="home"
      aria-label="Hero introduction"
      className="relative z-10 flex min-h-screen flex-col justify-center overflow-hidden px-5 pb-20 pt-28 sm:px-8 lg:px-12"
    >
      {/* Subtle low-cost ambient black-and-gold radial lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 46% 52% at 72% 48%, rgba(212,175,55,0.16), transparent 72%), radial-gradient(ellipse 40% 42% at 18% 24%, rgba(245,158,11,0.08), transparent 70%)',
        }}
      />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Editorial Column */}
        <div className="order-2 text-center lg:order-1 lg:col-span-7 lg:text-left">
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full bg-[#D4AF37] shadow-[0_0_12px_#D4AF37]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#F3D982] sm:text-[11px]">
              {SITE_CONFIG.brandName}
            </span>
          </motion.div>

          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6"
          >
            <p className="font-mono text-xs uppercase tracking-[0.34em] text-[#8E92A4] sm:text-sm">
              {SITE_CONFIG.heroGreeting}
            </p>
            <h1 className="mt-2 font-display text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-6xl xl:text-[5rem]">
              <span className="text-gold-gradient">{SITE_CONFIG.ownerName}</span>
            </h1>
          </motion.div>

          {/* Primary Headline Role + Rotating Tagline */}
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="mt-5 flex min-h-[2.25rem] flex-wrap items-center justify-center gap-2.5 lg:justify-start"
          >
            <Sparkles className="h-4 w-4 text-[#D4AF37]" />
            <AnimatePresence mode="wait">
              <motion.p
                key={SITE_CONFIG.heroRoles[roleIndex]}
                initial={reducedMotion ? undefined : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-[#F3D982] sm:text-sm"
              >
                {SITE_CONFIG.heroRoles[roleIndex]}
              </motion.p>
            </AnimatePresence>
          </motion.div>

          {/* Concise Hero Positioning Line */}
          <motion.p
            initial={reducedMotion ? undefined : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18 }}
            className="mx-auto mt-5 max-w-xl text-base font-medium leading-relaxed text-[#E4E7F0] sm:text-lg lg:mx-0"
          >
            {SITE_CONFIG.heroDescription}
          </motion.p>

          <motion.p
            initial={reducedMotion ? undefined : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.22 }}
            className="mx-auto mt-2.5 max-w-xl font-mono text-[11px] uppercase tracking-[0.2em] text-[#8E92A4] lg:mx-0"
          >
            {SITE_CONFIG.tagline}
          </motion.p>

          {/* Requested Working CTAs: View My Work, Learn More, Get In Touch + Resume */}
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.26 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start"
          >
            <MagneticButton
              onClick={() => onNavigate('projects')}
              className="btn-gold group"
            >
              <span>View My Work</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              onClick={() => onNavigate('about')}
              className="btn-glass"
            >
              <span>Learn More</span>
            </MagneticButton>

            <MagneticButton
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F3D982] backdrop-blur-md transition-all duration-300 hover:bg-[#D4AF37]/20 hover:text-white"
            >
              <span>Get In Touch</span>
            </MagneticButton>
          </motion.div>

          {/* Resume & Social Row (preserved existing links) */}
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.34 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <button
              type="button"
              onClick={() => onNavigate('resume')}
              className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#A8ACBC] transition-colors hover:border-[#D4AF37]/45 hover:text-[#F3D982]"
            >
              <Download className="h-3.5 w-3.5 text-[#D4AF37]" />
              <span>Resume</span>
            </button>

            <span className="h-4 w-px bg-white/15" aria-hidden="true" />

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
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-[#8E92A4] transition-all hover:border-[#D4AF37]/50 hover:bg-[#D4AF37]/10 hover:text-[#F3D982]"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Cinematic Portrait Column — Glowing Metallic Gold Circular Frame */}
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 flex flex-col items-center lg:order-2 lg:col-span-5"
        >
          <div className="relative flex aspect-square w-[260px] items-center justify-center sm:w-[330px] xl:w-[390px]">
            {/* Outer soft golden aura (lightweight radial gradient, low GPU cost) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(212,175,55,0.28) 0%, rgba(245,158,11,0.12) 42%, transparent 72%)',
              }}
            />

            {/* Subtle gold dust particles */}
            {GOLD_PARTICLES.map((p, i) => (
              <span
                key={i}
                aria-hidden="true"
                className={`pointer-events-none absolute rounded-full bg-[#F3D982] ${
                  reducedMotion ? '' : 'animate-pulse-slow'
                }`}
                style={{
                  top: p.top,
                  left: p.left,
                  width: p.size,
                  height: p.size,
                  opacity: p.opacity,
                  animationDelay: p.delay,
                  boxShadow: '0 0 10px rgba(212,175,55,0.85)',
                }}
              />
            ))}

            {/* Rotating dashed metallic accent ring */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 rounded-full border border-dashed border-[#D4AF37]/40 ${
                reducedMotion ? '' : 'animate-spin-slow'
              }`}
            />

            {/* Glowing solid golden circular ring behind portrait */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 rounded-full p-[2.5px] shadow-[0_0_42px_rgba(212,175,55,0.38),inset_0_0_24px_rgba(212,175,55,0.22)]"
              style={{
                background:
                  'conic-gradient(from 210deg, #F3D982, #D4AF37, #7C5A0D, #F59E0B, #F3D982)',
              }}
            >
              <div className="h-full w-full rounded-full bg-[#07080C]" />
            </div>

            {/* Portrait Centerpiece (real portrait directly inside golden circular frame) */}
            <div className="relative z-10 h-[calc(100%-36px)] w-[calc(100%-36px)] overflow-hidden rounded-full border border-[#F3D982]/30 bg-gradient-to-b from-[#17130A] via-[#0B0C11] to-[#07080C] shadow-[0_24px_64px_rgba(0,0,0,0.8),0_0_28px_rgba(212,175,55,0.22)]">
              {hasPortrait ? (
                <>
                  <img
                    src={SITE_CONFIG.profileImageUrl}
                    alt={`${SITE_CONFIG.ownerName} — AI Developer & Designer`}
                    width={588}
                    height={588}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    className="h-full w-full scale-[1.03] object-cover object-center"
                  />
                  {/* Subtle gold rim & bottom obsidian blend for cinematic integration */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_28px_rgba(212,175,55,0.2)]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-1/5 bg-gradient-to-t from-[#07080C]/70 to-transparent"
                  />
                </>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full border border-dashed border-[#D4AF37]/55 bg-[#D4AF37]/10 sm:h-24 sm:w-24">
                    <User className="h-10 w-10 text-[#D4AF37] sm:h-12 sm:w-12" />
                  </div>
                  <p className="mt-4 font-display text-base font-bold tracking-wider text-[#F4F4F6] sm:text-lg">
                    {SITE_CONFIG.ownerName}
                  </p>
                  <p className="mt-1.5 max-w-[190px] font-mono text-[9px] uppercase leading-relaxed tracking-[0.18em] text-[#A8ACBC] sm:text-[10px]">
                    Portrait Slot Ready — Upload Image to public/images/
                  </p>
                </div>
              )}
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
        transition={{ delay: 0.55 }}
        aria-label="Scroll to About section"
        className="mx-auto mt-12 inline-flex flex-col items-center gap-2 text-[#8E92A4] transition-colors hover:text-[#D4AF37] lg:mt-auto lg:pt-10"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll to Explore</span>
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.03]">
          <ArrowDown className={`h-4 w-4 ${reducedMotion ? '' : 'animate-bounce'}`} />
        </span>
      </motion.button>
    </section>
  );
};
