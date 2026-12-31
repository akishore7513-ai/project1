import React from 'react';
import { motion } from 'framer-motion';
import {
  Compass,
  FileText,
  GraduationCap,
  Heart,
  Target,
  User,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { MagneticButton } from './MagneticButton';

interface AboutProps {
  onNavigate: (sectionId: string) => void;
  reducedMotion: boolean;
}

export const About: React.FC<AboutProps> = ({ onNavigate, reducedMotion }) => {
  const reveal = reducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 26 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative z-10 px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div {...reveal} className="max-w-3xl">
          <span className="section-eyebrow">ACT II · ABOUT ME</span>
          <h2
            id="about-heading"
            className="mt-4 font-display text-3xl font-bold leading-tight text-[#F4F4F6] sm:text-5xl"
          >
            {SITE_CONFIG.aboutHeading}
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Portrait Frame */}
          <motion.div {...reveal} className="lg:col-span-5">
            <div className="glass-panel group relative overflow-hidden rounded-[2rem] p-4">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] border border-white/8 bg-gradient-to-br from-[#141620] via-[#0B0D14] to-[#07080C]">
                {SITE_CONFIG.profileImageUrl ? (
                  <img
                    src={SITE_CONFIG.profileImageUrl}
                    alt={`${SITE_CONFIG.ownerName} portrait`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                    <div className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full bg-[#D4AF37]/18 blur-[70px]" />
                    <div className="pointer-events-none absolute -bottom-10 -left-10 h-52 w-52 rounded-full bg-[#38BDF8]/16 blur-[70px]" />
                    <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-dashed border-[#D4AF37]/50 bg-[#D4AF37]/10">
                      <User className="h-12 w-12 text-[#D4AF37]" />
                    </div>
                    <p className="relative mt-6 font-display text-xl font-bold text-[#F4F4F6]">
                      {SITE_CONFIG.ownerName}
                    </p>
                    <p className="relative mt-2 max-w-[220px] font-mono text-[10px] uppercase leading-relaxed tracking-[0.2em] text-[#8E92A4]">
                      Profile Photo Placeholder — Drop profile.webp into public/images/
                    </p>
                  </div>
                )}

                {/* Bottom info badge */}
                <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/10 bg-[#07080C]/80 p-4 backdrop-blur-md">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#D4AF37]">
                        {SITE_CONFIG.locationLabel}
                      </p>
                      <p className="mt-1 text-sm font-medium text-[#F4F4F6]">
                        {SITE_CONFIG.education.shortDegree}
                      </p>
                    </div>
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#38BDF8] shadow-[0_0_12px_#38BDF8]" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Editorial Content & Glass Cards */}
          <div className="space-y-6 lg:col-span-7">
            <motion.div {...reveal} className="glass-panel rounded-[2rem] p-7 sm:p-9">
              <div className="space-y-4 text-base leading-relaxed text-[#C2C6D4] sm:text-[17px]">
                {SITE_CONFIG.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <MagneticButton
                  onClick={() => onNavigate('resume')}
                  className="btn-gold"
                >
                  <FileText className="h-4 w-4" />
                  <span>View Resume Profile</span>
                </MagneticButton>
                <MagneticButton
                  onClick={() => onNavigate('contact')}
                  className="btn-glass"
                >
                  <span>Start a Conversation</span>
                </MagneticButton>
              </div>
            </motion.div>

            {/* Info Grid */}
            <div className="grid gap-4 sm:grid-cols-2">
              <motion.div {...reveal} className="glass-card rounded-3xl p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37]">
                  <Target className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[#F4F4F6]">
                  Career Objective
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#8E92A4]">
                  {SITE_CONFIG.careerObjective}
                </p>
              </motion.div>

              <motion.div {...reveal} className="glass-card rounded-3xl p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8]">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[#F4F4F6]">
                  Education
                </h3>
                <p className="mt-2 text-sm font-medium text-[#F4F4F6]">
                  {SITE_CONFIG.education.degree}
                </p>
                <p className="mt-1 text-sm text-[#8E92A4]">
                  {SITE_CONFIG.education.institution}
                </p>
                <p className="mt-2 inline-flex rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#D4AF37]">
                  {SITE_CONFIG.education.status}
                </p>
              </motion.div>

              <motion.div {...reveal} className="glass-card rounded-3xl p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37]">
                  <Heart className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[#F4F4F6]">
                  Core Interests
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {SITE_CONFIG.interests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-[#C2C6D4]"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </motion.div>

              <motion.div {...reveal} className="glass-card rounded-3xl p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8]">
                  <Compass className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[#F4F4F6]">
                  Learning Goals
                </h3>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#8E92A4]">
                  {SITE_CONFIG.education.learningGoals.slice(0, 4).map((goal) => (
                    <li key={goal} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8]" />
                      <span>{goal}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
