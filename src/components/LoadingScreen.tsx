import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, SkipForward } from 'lucide-react';
import { AkMonogram } from './AkMonogram';
import { SITE_CONFIG } from '../data/siteConfig';

interface LoadingScreenProps {
  onComplete: () => void;
  reducedMotion: boolean;
}

/**
 * Short, cinematic opening sequence:
 * black screen -> golden point light -> particle convergence -> metallic AK monogram ->
 * light sweep -> AK DESIGN STUDIO -> ENTER THE EXPERIENCE.
 * Never blocks indefinitely; supports instant skip and reduced motion.
 */
export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete, reducedMotion }) => {
  const [progress, setProgress] = useState<number>(reducedMotion ? 100 : 0);
  const [ready, setReady] = useState<boolean>(reducedMotion);
  const [exiting, setExiting] = useState<boolean>(false);

  useEffect(() => {
    if (reducedMotion) {
      setProgress(100);
      setReady(true);
      return;
    }

    let rafId = 0;
    const duration = 1450; // Crisp 1.45s load, no artificial waiting
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / duration);
      // Ease-out cubic curve for smooth 00% -> 100% readout
      const eased = 1 - Math.pow(1 - ratio, 3);
      const next = Math.round(eased * 100);
      setProgress(next);

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setReady(true);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion]);

  const handleEnter = () => {
    if (exiting) return;
    setExiting(true);
    window.setTimeout(onComplete, reducedMotion ? 100 : 520);
  };

  // Fixed particle seed positions for converging golden dust
  const particles = Array.from({ length: 18 }, (_, i) => {
    const angle = (i / 18) * Math.PI * 2;
    const radius = 120 + (i % 3) * 44;
    return {
      id: i,
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius * 0.72,
      size: i % 3 === 0 ? 4 : 2.5,
      color: i % 5 === 0 ? '#38BDF8' : '#D4AF37',
    };
  });

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="AK Design Studio cinematic introduction"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: reducedMotion ? 0.15 : 0.52, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#07080C] px-6 text-center"
        >
          {/* Ambient golden point light */}
          <motion.div
            initial={{ opacity: 0, scale: 0.2 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: reducedMotion ? 0.1 : 1.1, ease: 'easeOut' }}
            className="pointer-events-none absolute h-[380px] w-[380px] rounded-full bg-[#D4AF37]/15 blur-[110px]"
          />

          {/* Skip button in top-right corner */}
          <button
            type="button"
            onClick={handleEnter}
            className="absolute right-6 top-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#8E92A4] transition-colors hover:border-[#D4AF37]/40 hover:text-[#F4F4F6]"
          >
            <span>Skip</span>
            <SkipForward className="h-3.5 w-3.5" />
          </button>

          {/* Particle assembly + metallic monogram */}
          <div className="relative flex h-44 w-44 items-center justify-center">
            {!reducedMotion &&
              particles.map((p) => (
                <motion.span
                  key={p.id}
                  initial={{ x: p.x, y: p.y, opacity: 0, scale: 0 }}
                  animate={{ x: 0, y: 0, opacity: [0, 0.9, 0], scale: [0, 1.1, 0.2] }}
                  transition={{
                    duration: 1.25,
                    delay: p.id * 0.025,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    width: p.size,
                    height: p.size,
                    backgroundColor: p.color,
                    boxShadow: `0 0 12px ${p.color}`,
                  }}
                  className="pointer-events-none absolute rounded-full"
                />
              ))}

            {/* Rotating subtle ring */}
            <motion.div
              animate={reducedMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border border-[#D4AF37]/25"
            />
            <motion.div
              animate={reducedMotion ? undefined : { rotate: -360 }}
              transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-3 rounded-full border border-dashed border-[#38BDF8]/25"
            />

            {/* Monogram emblem with golden light sweep */}
            <motion.div
              initial={{ opacity: 0, scale: 0.65, rotateY: -25 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: reducedMotion ? 0.1 : 0.95, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-2xl shadow-[0_0_50px_rgba(212,175,55,0.22)]"
            >
              <AkMonogram size={88} />
              {!reducedMotion && (
                <span
                  aria-hidden="true"
                  className="animate-light-sweep pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-transparent via-[#F3D982]/75 to-transparent"
                  style={{ animationDelay: '0.55s' }}
                />
              )}
            </motion.div>
          </div>

          {/* Brand wordmark */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0.1 : 0.7, delay: reducedMotion ? 0 : 0.35 }}
            className="mt-7"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.38em] text-[#D4AF37]">
              {SITE_CONFIG.ownerName}
            </p>
            <h1 className="mt-2 font-display text-2xl font-bold tracking-[0.16em] text-[#F4F4F6] sm:text-4xl">
              {SITE_CONFIG.brandName}
            </h1>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.26em] text-[#8E92A4]">
              {SITE_CONFIG.tagline}
            </p>
          </motion.div>

          {/* Progress bar + Enter action */}
          <div className="mt-10 flex w-full max-w-xs flex-col items-center">
            <div className="flex w-full items-center justify-between font-mono text-[11px] tracking-[0.24em] text-[#8E92A4]">
              <span>{ready ? 'SYSTEM READY' : 'INITIALIZING'}</span>
              <span className="text-[#D4AF37]">{String(progress).padStart(2, '0')}%</span>
            </div>
            <div className="mt-2.5 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F3D982] to-[#38BDF8]"
                style={{ width: `${progress}%` }}
                transition={{ duration: 0.12 }}
              />
            </div>

            <div className="mt-7 min-h-[48px]">
              {ready && (
                <motion.button
                  type="button"
                  onClick={handleEnter}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.38 }}
                  className="btn-gold group"
                  autoFocus
                >
                  <span>Enter the Experience</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </motion.button>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
