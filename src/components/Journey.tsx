import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Sparkles } from 'lucide-react';
import { JOURNEY_MILESTONES } from '../data/siteConfig';

interface JourneyProps {
  reducedMotion: boolean;
}

export const Journey: React.FC<JourneyProps> = ({ reducedMotion }) => {
  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="relative z-10 px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <span className="section-eyebrow">LEARNING &amp; PERSONAL PROJECTS</span>
          <h2
            id="journey-heading"
            className="mt-4 font-display text-3xl font-bold leading-tight text-[#F4F4F6] sm:text-5xl"
          >
            MY DEVELOPMENT <span className="text-gold-gradient">JOURNEY</span>
          </h2>
          <p className="mt-4 flex items-center gap-2 text-sm text-[#8E92A4] sm:text-base">
            <Compass className="h-4 w-4 shrink-0 text-[#38BDF8]" />
            <span>
              These milestones highlight independent learning, creative studio work, and personal projects — distinct from formal employment.
            </span>
          </p>
        </div>

        <div className="relative mt-14">
          {/* Vertical track line */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-4 top-0 w-px bg-gradient-to-b from-[#D4AF37]/60 via-[#38BDF8]/40 to-transparent md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-8">
            {JOURNEY_MILESTONES.map((milestone, idx) => {
              const isLeft = idx % 2 === 0;
              const isProject = milestone.category === 'Personal Project';
              const isCreative = milestone.category === 'Creative Practice';

              return (
                <motion.div
                  key={milestone.id}
                  initial={reducedMotion ? undefined : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.04 }}
                  className={`relative grid items-center pl-12 md:grid-cols-2 md:gap-10 md:pl-0 ${
                    isLeft ? '' : 'md:[&>*:first-child]:order-2'
                  }`}
                >
                  {/* Node marker */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-[10px] top-6 h-3.5 w-3.5 rounded-full border-2 bg-[#07080C] md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 ${
                      isProject
                        ? 'border-[#D4AF37] shadow-[0_0_14px_rgba(212,175,55,0.65)]'
                        : isCreative
                          ? 'border-[#F59E0B]'
                          : 'border-[#38BDF8]'
                    }`}
                  />

                  <div className={isLeft ? 'md:text-right' : 'md:text-left'}>
                    <div className="glass-card rounded-3xl p-6 sm:p-7">
                      <div
                        className={`flex flex-wrap items-center gap-2 ${
                          isLeft ? 'md:justify-end' : 'md:justify-start'
                        }`}
                      >
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#D4AF37]">
                          <Sparkles className="h-3 w-3" />
                          {milestone.category}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8E92A4]">
                          {milestone.phase}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-xl font-bold text-[#F4F4F6]">
                        {milestone.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#A8ACBC]">
                        {milestone.description}
                      </p>

                      <div
                        className={`mt-4 flex flex-wrap gap-1.5 ${
                          isLeft ? 'md:justify-end' : 'md:justify-start'
                        }`}
                      >
                        {milestone.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/8 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-[#C2C6D4]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Empty spacer column for alternating layout */}
                  <div className="hidden md:block" aria-hidden="true" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
