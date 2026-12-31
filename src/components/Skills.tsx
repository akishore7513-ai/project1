import React, { useState } from 'react';
import { motion, AnimatePresence, type MotionStyle } from 'framer-motion';
import {
  Camera,
  Code2,
  Cpu,
  Film,
  GitBranch,
  Github,
  Globe,
  Layers,
  Layout,
  Palette,
  Server,
  Smartphone,
  Sparkles,
  Terminal,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES, SKILLS_DATA, type SkillCategory, type SkillItem } from '../data/skillsData';

interface SkillsProps {
  reducedMotion: boolean;
}

function getSkillIcon(iconKey: SkillItem['iconKey']) {
  switch (iconKey) {
    case 'python':
      return Terminal;
    case 'javascript':
      return Code2;
    case 'html':
      return Globe;
    case 'css':
      return Layout;
    case 'frontend':
      return Layers;
    case 'backend':
      return Server;
    case 'responsive':
      return Smartphone;
    case 'fullstack':
      return Cpu;
    case 'vscode':
      return Code2;
    case 'eclipse':
      return Wrench;
    case 'git':
      return GitBranch;
    case 'github':
      return Github;
    case 'graphic':
      return Palette;
    case 'poster':
      return Sparkles;
    case 'photo':
      return Camera;
    case 'video':
      return Film;
    case 'ai':
      return Sparkles;
    default:
      return Code2;
  }
}

export const Skills: React.FC<SkillsProps> = ({ reducedMotion }) => {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('All');

  const filtered =
    activeCategory === 'All'
      ? SKILLS_DATA
      : SKILLS_DATA.filter((item) => item.category === activeCategory);

  const handleSpotlightMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative z-10 px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="section-eyebrow">TECHNICAL &amp; CREATIVE STACK</span>
            <h2
              id="skills-heading"
              className="mt-4 font-display text-3xl font-bold leading-tight text-[#F4F4F6] sm:text-5xl"
            >
              MY TECHNICAL <span className="text-cyan-gradient">UNIVERSE</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#8E92A4]">
              An honest snapshot of technologies, creative disciplines, and tools I actively practice — with learning-stage areas clearly identified.
            </p>
          </div>

          {/* Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap gap-2"
          >
            {SKILL_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-all ${
                    active
                      ? 'border-[#D4AF37]/50 bg-[#D4AF37]/15 text-[#F3D982]'
                      : 'border-white/10 bg-white/[0.03] text-[#8E92A4] hover:border-white/25 hover:text-[#F4F4F6]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Skills Grid */}
        <motion.div
          layout={!reducedMotion}
          className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((skill) => {
              const Icon = getSkillIcon(skill.iconKey);
              const isLearning = skill.level === 'Learning';
              const isCreative = skill.level === 'Creative Focus';

              return (
                <motion.div
                  key={skill.id}
                  layout={!reducedMotion}
                  initial={reducedMotion ? undefined : { opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  onMouseMove={handleSpotlightMove}
                  style={
                    {
                      '--spot-color': isLearning
                        ? 'rgba(56, 189, 248, 0.16)'
                        : 'rgba(212, 175, 55, 0.16)',
                    } as MotionStyle
                  }
                  className="glass-card spotlight-card group flex flex-col justify-between rounded-3xl p-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-105 ${
                          isLearning
                            ? 'border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8]'
                            : 'border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37]'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <span
                        className={`rounded-full border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] ${
                          isLearning
                            ? 'border-[#38BDF8]/35 bg-[#38BDF8]/10 text-[#38BDF8]'
                            : isCreative
                              ? 'border-[#F59E0B]/35 bg-[#F59E0B]/10 text-[#FCD34D]'
                              : 'border-[#D4AF37]/35 bg-[#D4AF37]/10 text-[#F3D982]'
                        }`}
                      >
                        {skill.level}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-lg font-bold text-[#F4F4F6]">
                      {skill.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#8E92A4]">
                      {skill.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/6 pt-3.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8E92A4]">
                      {skill.category}
                    </span>
                    {typeof skill.optionalProficiency === 'number' && (
                      <span className="font-mono text-[10px] text-[#D4AF37]">
                        {skill.optionalProficiency}%
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
