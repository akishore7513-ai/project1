import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Film, Pause, Play, Sparkles } from 'lucide-react';
import { MANIFESTO_CHAPTERS, SITE_CONFIG } from '../data/siteConfig';

interface ManifestoProps {
  reducedMotion: boolean;
}

/**
 * Full-screen style widescreen 16:9 creative manifesto / showreel presentation.
 * Supports a replaceable MP4/WebM video file or a designed interactive storyboard placeholder.
 */
export const Manifesto: React.FC<ManifestoProps> = ({ reducedMotion }) => {
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const hasVideo = Boolean(SITE_CONFIG.showreelVideoUrl);
  const activeChapter = MANIFESTO_CHAPTERS[activeChapterIdx];

  // Auto-advance chapters when playing the designed placeholder reel
  useEffect(() => {
    if (!isPlaying || hasVideo || reducedMotion) return;
    const id = window.setInterval(() => {
      setActiveChapterIdx((prev) => (prev + 1) % MANIFESTO_CHAPTERS.length);
    }, 3600);
    return () => window.clearInterval(id);
  }, [isPlaying, hasVideo, reducedMotion]);

  const togglePlayback = () => {
    if (hasVideo && videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play().catch(() => undefined);
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  return (
    <section
      id="manifesto"
      aria-labelledby="manifesto-heading"
      className="relative z-10 px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <span className="section-eyebrow">CREATIVE MANIFESTO · SHOWREEL</span>
            <h2
              id="manifesto-heading"
              className="mt-4 font-display text-3xl font-bold leading-tight text-[#F4F4F6] sm:text-5xl"
            >
              CREATIVITY MEETS <span className="text-gold-gradient">TECHNOLOGY.</span>
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#8E92A4] sm:text-lg">
              &ldquo;I believe great digital experiences are created when design, engineering and imagination work together.&rdquo;
            </p>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#8E92A4]">
            16:9 CINEMATIC FRAME
          </span>
        </div>

        {/* Widescreen 16:9 Frame */}
        <div className="glass-panel relative mt-10 overflow-hidden rounded-[2rem] p-3 sm:p-4">
          <div className="relative aspect-video w-full overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#050609]">
            {hasVideo ? (
              <video
                ref={videoRef}
                src={SITE_CONFIG.showreelVideoUrl}
                poster={SITE_CONFIG.showreelPosterUrl || undefined}
                loop
                muted
                playsInline
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
                {/* Ambient stage glow */}
                <div
                  className={`pointer-events-none absolute inset-0 transition-all duration-700 ${
                    activeChapter.accent === 'gold'
                      ? 'bg-[radial-gradient(circle_at_50%_45%,rgba(212,175,55,0.22),transparent_62%)]'
                      : 'bg-[radial-gradient(circle_at_50%_45%,rgba(56,189,248,0.22),transparent_62%)]'
                  }`}
                />
                {/* Letterbox grid */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-15"
                  style={{
                    backgroundImage:
                      'linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)',
                    backgroundSize: '48px 48px',
                  }}
                />
                {/* Animated ring pulse while playing */}
                <motion.div
                  animate={
                    isPlaying && !reducedMotion
                      ? { scale: [1, 1.12, 1], opacity: [0.35, 0.7, 0.35] }
                      : { scale: 1, opacity: 0.3 }
                  }
                  transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                  className={`pointer-events-none absolute h-56 w-56 rounded-full border sm:h-80 sm:w-80 ${
                    activeChapter.accent === 'gold' ? 'border-[#D4AF37]/40' : 'border-[#38BDF8]/40'
                  }`}
                />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeChapter.id}
                    initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -18 }}
                    transition={{ duration: 0.45 }}
                    className="relative z-10 max-w-2xl px-6 text-center"
                  >
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/50 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.26em] text-[#D4AF37] backdrop-blur-md">
                      <Film className="h-3.5 w-3.5" />
                      Chapter {activeChapter.index} · {activeChapter.durationLabel}
                    </span>
                    <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-[#F4F4F6] sm:text-5xl">
                      {activeChapter.title}
                    </h3>
                    <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#38BDF8]">
                      {activeChapter.subtitle}
                    </p>
                    <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#C2C6D4] sm:text-base">
                      {activeChapter.statement}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <span className="absolute right-4 top-4 rounded-full border border-white/10 bg-black/55 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.22em] text-[#8E92A4] backdrop-blur-md sm:text-[10px]">
                  Showreel Placeholder · Replace via public/videos/
                </span>
              </div>
            )}

            {/* Playback control overlay bar */}
            <div className="absolute inset-x-4 bottom-4 z-20 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#07080C]/80 px-4 py-3 backdrop-blur-xl">
              <button
                type="button"
                onClick={togglePlayback}
                className="inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#F3D982] transition-colors hover:bg-[#D4AF37]/25"
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                <span>{isPlaying ? 'Pause' : 'Play'}</span>
              </button>

              <div className="flex items-center gap-2">
                <Sparkles className="hidden h-3.5 w-3.5 text-[#38BDF8] sm:inline" />
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8E92A4]">
                  {isPlaying ? 'Playing Manifesto Preview' : 'Ready — Select a Chapter'}
                </span>
              </div>
            </div>
          </div>

          {/* Chapter Navigation */}
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {MANIFESTO_CHAPTERS.map((chapter, idx) => {
              const active = idx === activeChapterIdx;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => setActiveChapterIdx(idx)}
                  className={`rounded-2xl border p-4 text-left transition-all ${
                    active
                      ? 'border-[#D4AF37]/45 bg-[#D4AF37]/10'
                      : 'border-white/8 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em]">
                    <span className={active ? 'text-[#F3D982]' : 'text-[#8E92A4]'}>
                      {chapter.index} · {chapter.subtitle}
                    </span>
                    <span className="text-[#8E92A4]">{chapter.durationLabel.split(' ')[0]}</span>
                  </div>
                  <p className="mt-2 font-display text-base font-bold text-[#F4F4F6]">
                    {chapter.title}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
