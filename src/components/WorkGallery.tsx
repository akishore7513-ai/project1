import React, { useState } from 'react';
import { motion, type MotionStyle } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { PROJECTS_DATA, type ProjectItem } from '../data/projectsData';
import { ProjectVisual } from './ProjectVisual';
import { ProjectModal } from './ProjectModal';

interface WorkGalleryProps {
  reducedMotion: boolean;
}

export const WorkGallery: React.FC<WorkGalleryProps> = ({ reducedMotion }) => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const handleTiltMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--spot-x', `${x}px`);
    e.currentTarget.style.setProperty('--spot-y', `${y}px`);
    if (reducedMotion) return;
    const rx = ((y / rect.height) - 0.5) * -6;
    const ry = ((x / rect.width) - 0.5) * 6;
    e.currentTarget.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
  };

  const handleTiltLeave = (e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative z-10 px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <span className="section-eyebrow">ACT III · PROJECT SHOWCASE</span>
            <h2
              id="projects-heading"
              className="mt-4 font-display text-3xl font-bold leading-tight text-[#F4F4F6] sm:text-5xl"
            >
              SELECTED <span className="text-gold-gradient">WORKS</span>
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#8E92A4]">
              AI experiments, Python assistant concepts, and graphic design showcases. Status badges reflect each project&apos;s genuine current stage.
            </p>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#8E92A4]">
            {PROJECTS_DATA.length} FEATURED ENTRIES
          </span>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {PROJECTS_DATA.map((project, idx) => {
            const isGold = project.accent === 'gold';

            return (
              <motion.article
                key={project.id}
                initial={reducedMotion ? undefined : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: idx * 0.08 }}
                onMouseMove={handleTiltMove}
                onMouseLeave={handleTiltLeave}
                style={
                  {
                    '--spot-color': isGold
                      ? 'rgba(212, 175, 55, 0.16)'
                      : 'rgba(56, 189, 248, 0.16)',
                  } as MotionStyle
                }
                className="glass-card spotlight-card group flex flex-col overflow-hidden rounded-[2rem] transition-transform duration-200 ease-out"
              >
                {/* Cinematic Thumbnail */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`View details for ${project.fullTitle}`}
                  className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/8 text-left focus-visible:outline-offset-[-4px]"
                >
                  <ProjectVisual project={project} />
                </button>

                {/* Project Body */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[10px] uppercase tracking-[0.22em] ${
                          isGold ? 'text-[#D4AF37]' : 'text-[#38BDF8]'
                        }`}
                      >
                        {project.index} · {project.category}
                      </span>
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-[#C2C6D4]">
                        {project.status}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-bold text-[#F4F4F6] sm:text-2xl">
                      {project.fullTitle}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#A8ACBC]">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[10px] text-[#C2C6D4]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions — only display real links */}
                  <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/8 pt-5">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] transition-all ${
                        isGold
                          ? 'border-[#D4AF37]/40 bg-[#D4AF37]/12 text-[#F3D982] hover:bg-[#D4AF37] hover:text-[#07080C]'
                          : 'border-[#38BDF8]/40 bg-[#38BDF8]/12 text-[#BAE6FD] hover:bg-[#38BDF8] hover:text-[#07080C]'
                      }`}
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>

                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/12 px-4 py-2.5 text-xs uppercase tracking-[0.14em] text-[#C2C6D4] transition-colors hover:border-white/30 hover:text-white"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Live Demo</span>
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/12 px-4 py-2.5 text-xs uppercase tracking-[0.14em] text-[#C2C6D4] transition-colors hover:border-white/30 hover:text-white"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
