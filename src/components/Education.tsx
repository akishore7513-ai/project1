import React from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen, GraduationCap, MapPin } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

interface EducationProps {
  reducedMotion: boolean;
}

export const Education: React.FC<EducationProps> = ({ reducedMotion }) => {
  const reveal = reducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.65 },
      };

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative z-10 px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div {...reveal} className="max-w-3xl">
          <span className="section-eyebrow">ACADEMICS</span>
          <h2
            id="education-heading"
            className="mt-4 font-display text-3xl font-bold leading-tight text-[#F4F4F6] sm:text-5xl"
          >
            ACADEMIC <span className="text-cyan-gradient">BACKGROUND</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#8E92A4]">
            Grounded in Computer Applications coursework while independently expanding into modern web development, graphic design, and AI.
          </p>
        </motion.div>

        {/* Timeline Card */}
        <motion.div {...reveal} className="relative mt-12 border-l border-[#D4AF37]/30 pl-7 sm:pl-10">
          <span
            aria-hidden="true"
            className="absolute -left-[9px] top-8 flex h-4 w-4 items-center justify-center rounded-full border border-[#D4AF37] bg-[#07080C]"
          >
            <span className="h-2 w-2 rounded-full bg-[#D4AF37]" />
          </span>

          <div className="glass-panel rounded-[2rem] p-7 sm:p-10">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#F3D982]">
                  <GraduationCap className="h-3.5 w-3.5" />
                  <span>{SITE_CONFIG.education.status}</span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-[#F4F4F6] sm:text-3xl">
                  {SITE_CONFIG.education.degree}
                </h3>
                <p className="mt-2 flex flex-wrap items-center gap-2 text-base text-[#C2C6D4]">
                  <MapPin className="h-4 w-4 text-[#38BDF8]" />
                  <span>{SITE_CONFIG.education.institution}</span>
                </p>
              </div>

              <span className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#8E92A4]">
                {SITE_CONFIG.education.yearLabel}
              </span>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-white/8 bg-white/[0.025] p-6">
                <div className="flex items-center gap-2 text-[#38BDF8]">
                  <BookOpen className="h-4 w-4" />
                  <h4 className="font-mono text-xs uppercase tracking-[0.2em]">
                    Relevant Subjects
                  </h4>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-[#C2C6D4]">
                  {SITE_CONFIG.education.relevantSubjects.map((subject) => (
                    <li key={subject} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8]" />
                      <span>{subject}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-white/8 bg-white/[0.025] p-6">
                <div className="flex items-center gap-2 text-[#D4AF37]">
                  <Award className="h-4 w-4" />
                  <h4 className="font-mono text-xs uppercase tracking-[0.2em]">
                    Achievements (Editable)
                  </h4>
                </div>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#8E92A4]">
                  {SITE_CONFIG.education.achievementsPlaceholder.map((item) => (
                    <li
                      key={item}
                      className="rounded-xl border border-dashed border-white/12 bg-black/25 p-3.5"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
