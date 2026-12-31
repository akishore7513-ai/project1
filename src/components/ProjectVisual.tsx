import React from 'react';
import { Activity, BookOpen, Cpu, Layers, Palette } from 'lucide-react';
import type { ProjectItem } from '../data/projectsData';

interface ProjectVisualProps {
  project: ProjectItem;
  variant?: 'card' | 'modal';
  slideLabel?: string;
}

/**
 * Designed procedural artwork placeholder for each project so the portfolio looks ultra-premium
 * even before real screenshots/thumbnails are dropped into `public/images/`.
 */
export const ProjectVisual: React.FC<ProjectVisualProps> = ({
  project,
  variant = 'card',
  slideLabel,
}) => {
  if (project.thumbnailUrl && variant === 'card') {
    return (
      <img
        src={project.thumbnailUrl}
        alt={`${project.fullTitle} preview`}
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        loading="lazy"
      />
    );
  }

  const isGold = project.accent === 'gold';
  const Icon =
    project.id === 'fitbuddy'
      ? Activity
      : project.id === 'comic-craft'
        ? BookOpen
        : project.id === 'kishore-ai'
          ? Cpu
          : Palette;

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden ${
        isGold
          ? 'bg-gradient-to-br from-[#14110A] via-[#0B0C12] to-[#07080C]'
          : 'bg-gradient-to-br from-[#071521] via-[#0A0D14] to-[#07080C]'
      }`}
    >
      {/* Ambient volumetric light pools */}
      <div
        className={`pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full blur-[70px] ${
          isGold ? 'bg-[#D4AF37]/25' : 'bg-[#38BDF8]/25'
        }`}
      />
      <div
        className={`pointer-events-none absolute -bottom-16 -left-12 h-48 w-48 rounded-full blur-[64px] ${
          isGold ? 'bg-[#38BDF8]/15' : 'bg-[#D4AF37]/15'
        }`}
      />

      {/* Precision wireframe grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)',
          backgroundSize: '34px 34px',
        }}
      />

      {/* Orbital rings graphic */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div
          className={`h-44 w-44 rounded-full border sm:h-52 sm:w-52 ${
            isGold ? 'border-[#D4AF37]/25' : 'border-[#38BDF8]/25'
          }`}
        />
        <div
          className={`absolute h-28 w-28 rotate-45 rounded-2xl border sm:h-36 sm:w-36 ${
            isGold ? 'border-[#38BDF8]/25' : 'border-[#D4AF37]/25'
          }`}
        />
        <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-black/50 backdrop-blur-md">
          <Icon className={`h-8 w-8 ${isGold ? 'text-[#D4AF37]' : 'text-[#38BDF8]'}`} />
        </div>
      </div>

      {/* Top metadata */}
      <div className="relative z-10 flex items-center justify-between p-5">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/40 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#F4F4F6]/85 backdrop-blur-md">
          <Layers className="h-3 w-3 text-[#D4AF37]" />
          {slideLabel || `PROJECT ${project.index}`}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8E92A4]">
          PREVIEW PLACEHOLDER
        </span>
      </div>

      {/* Bottom project typography */}
      <div className="relative z-10 flex items-end justify-between bg-gradient-to-t from-[#07080C] via-[#07080C]/70 to-transparent p-5 pt-12">
        <div>
          <p className={`font-mono text-[10px] uppercase tracking-[0.24em] ${isGold ? 'text-[#D4AF37]' : 'text-[#38BDF8]'}`}>
            {project.category}
          </p>
          <p className="mt-1 font-display text-xl font-bold tracking-wide text-[#F4F4F6] sm:text-2xl">
            {project.name}
          </p>
        </div>
        <span className="font-display text-4xl font-extrabold leading-none text-white/[0.08] sm:text-5xl">
          {project.index}
        </span>
      </div>
    </div>
  );
};
