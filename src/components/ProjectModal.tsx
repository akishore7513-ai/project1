import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Lightbulb,
  Target,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../data/projectsData';
import { ProjectVisual } from './ProjectVisual';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    setSlideIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  const gallery = project?.gallery ?? [];
  const currentSlide = gallery[slideIdx];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[2rem] border border-white/12 bg-[#0B0D14] shadow-[0_30px_100px_rgba(0,0,0,0.8)]"
          >
            {/* Sticky close header */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/8 bg-[#0B0D14]/90 px-6 py-4 backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#D4AF37]">
                  PROJECT {project.index}
                </span>
                <span className="h-3 w-px bg-white/15" />
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#38BDF8]">
                  {project.status}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-[#F4F4F6] transition-colors hover:border-[#D4AF37]/50 hover:text-[#F3D982]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              {/* Gallery carousel */}
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10">
                {currentSlide?.imageUrl ? (
                  <img
                    src={currentSlide.imageUrl}
                    alt={`${project.name} — ${currentSlide.label}`}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <ProjectVisual
                    project={project}
                    variant="modal"
                    slideLabel={currentSlide ? `${currentSlide.label} (${slideIdx + 1}/${gallery.length})` : undefined}
                  />
                )}

                {gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => setSlideIdx((prev) => (prev - 1 + gallery.length) % gallery.length)}
                      aria-label="Previous slide"
                      className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-md transition-colors hover:border-[#D4AF37]"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSlideIdx((prev) => (prev + 1) % gallery.length)}
                      aria-label="Next slide"
                      className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-md transition-colors hover:border-[#D4AF37]"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {currentSlide && (
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#8E92A4]">
                  <span className="font-mono uppercase tracking-[0.16em] text-[#D4AF37]">
                    Slide {slideIdx + 1}: {currentSlide.label}
                  </span>
                  <span>{currentSlide.caption}</span>
                </div>
              )}

              {/* Heading & Description */}
              <div className="mt-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#38BDF8]">
                  {project.category}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl font-bold text-[#F4F4F6] sm:text-3xl"
                >
                  {project.fullTitle}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#C2C6D4] sm:text-base">
                  {project.longDescription}
                </p>
              </div>

              {/* Challenge & Solution */}
              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/8 bg-white/[0.025] p-5">
                  <div className="flex items-center gap-2 text-[#D4AF37]">
                    <Target className="h-4 w-4" />
                    <h4 className="font-mono text-xs uppercase tracking-[0.2em]">Challenge</h4>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#A8ACBC]">{project.challenge}</p>
                </div>
                <div className="rounded-2xl border border-white/8 bg-white/[0.025] p-5">
                  <div className="flex items-center gap-2 text-[#38BDF8]">
                    <Lightbulb className="h-4 w-4" />
                    <h4 className="font-mono text-xs uppercase tracking-[0.2em]">Solution</h4>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#A8ACBC]">{project.solution}</p>
                </div>
              </div>

              {/* Technologies */}
              <div className="mt-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#8E92A4]">
                  Technologies &amp; Focus Areas
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[11px] text-[#E4E7F0]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Real links only */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/8 pt-6">
                <div className="flex flex-wrap gap-3">
                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gold"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>Live Demo</span>
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-glass"
                    >
                      <Github className="h-4 w-4" />
                      <span>GitHub</span>
                    </a>
                  )}
                  {!project.liveDemoUrl && !project.githubUrl && (
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8E92A4]">
                      Live demo &amp; repository links will appear here once published.
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-white/12 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#8E92A4] transition-colors hover:border-white/30 hover:text-white"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
