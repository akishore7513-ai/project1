import React from 'react';
import { motion } from 'framer-motion';
import { Download, FileCheck2, Mail, MapPin, Printer } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { SOCIAL_LINKS } from '../data/socialLinks';
import { PROJECTS_DATA } from '../data/projectsData';

interface ResumeProps {
  reducedMotion: boolean;
}

export const Resume: React.FC<ResumeProps> = ({ reducedMotion }) => {
  const hasPdf = Boolean(SITE_CONFIG.resumePdfUrl);

  const handlePrint = () => {
    window.print();
  };

  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className="relative z-10 px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="section-eyebrow">CURRICULUM VITAE</span>
            <h2
              id="resume-heading"
              className="mt-4 font-display text-3xl font-bold leading-tight text-[#F4F4F6] sm:text-5xl"
            >
              PROFESSIONAL <span className="text-gold-gradient">PROFILE</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#8E92A4]">
              A clean, print-ready summary containing genuine academic and project details. Upload your real PDF to <code className="rounded bg-white/8 px-1.5 py-0.5 font-mono text-xs text-[#F3D982]">public/resume/</code> to enable direct PDF download.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handlePrint}
              className="btn-glass"
            >
              <Printer className="h-4 w-4" />
              <span>Print / Save PDF</span>
            </button>

            {hasPdf ? (
              <a
                href={SITE_CONFIG.resumePdfUrl}
                download="A_Kishore_Resume.pdf"
                className="btn-gold"
              >
                <Download className="h-4 w-4" />
                <span>Download PDF</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={handlePrint}
                className="btn-gold"
                title="Opens print dialog so you can save this resume as PDF until a custom PDF is uploaded"
              >
                <Download className="h-4 w-4" />
                <span>Export as PDF</span>
              </button>
            )}
          </div>
        </div>

        {/* Printable Resume Sheet */}
        <motion.div
          id="printable-resume"
          initial={reducedMotion ? undefined : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65 }}
          className="glass-panel mt-10 rounded-[2rem] p-7 sm:p-12"
        >
          {/* Header */}
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-start">
            <div>
              <p className="print-accent-text font-mono text-xs uppercase tracking-[0.26em] text-[#D4AF37]">
                {SITE_CONFIG.brandName}
              </p>
              <h3 className="print-dark-text mt-2 font-display text-3xl font-extrabold text-[#F4F4F6] sm:text-4xl">
                {SITE_CONFIG.ownerName}
              </h3>
              <p className="print-muted-text mt-2 text-sm text-[#C2C6D4]">
                Aspiring Full Stack Developer · Graphic Designer · AI Enthusiast
              </p>
            </div>

            <div className="print-muted-text space-y-2 text-sm text-[#A8ACBC]">
              <p className="flex items-center gap-2 md:justify-end">
                <Mail className="h-4 w-4 text-[#D4AF37]" />
                <span>{SOCIAL_LINKS.email}</span>
              </p>
              <p className="flex items-center gap-2 md:justify-end">
                <MapPin className="h-4 w-4 text-[#38BDF8]" />
                <span>{SITE_CONFIG.locationLabel}</span>
              </p>
              <p className="print-hide flex items-center gap-2 md:justify-end">
                <FileCheck2 className="h-4 w-4 text-[#D4AF37]" />
                <span className="font-mono text-[11px] uppercase tracking-[0.16em]">
                  {hasPdf ? 'PDF Attached' : 'Live Preview — Replaceable PDF'}
                </span>
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-8 md:grid-cols-12">
            <div className="space-y-7 md:col-span-7">
              <div>
                <h4 className="print-accent-text font-mono text-xs uppercase tracking-[0.24em] text-[#D4AF37]">
                  Career Objective
                </h4>
                <p className="print-muted-text mt-3 text-sm leading-relaxed text-[#C2C6D4]">
                  {SITE_CONFIG.careerObjective}
                </p>
              </div>

              <div>
                <h4 className="print-accent-text font-mono text-xs uppercase tracking-[0.24em] text-[#D4AF37]">
                  Personal Projects &amp; Creative Work
                </h4>
                <div className="mt-4 space-y-4">
                  {PROJECTS_DATA.map((proj) => (
                    <div key={proj.id} className="border-l-2 border-[#D4AF37]/35 pl-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="print-dark-text font-semibold text-[#F4F4F6]">
                          {proj.fullTitle}
                        </p>
                        <span className="print-muted-text font-mono text-[10px] uppercase tracking-[0.16em] text-[#8E92A4]">
                          {proj.status}
                        </span>
                      </div>
                      <p className="print-muted-text mt-1 text-xs leading-relaxed text-[#A8ACBC]">
                        {proj.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-7 md:col-span-5">
              <div>
                <h4 className="print-accent-text font-mono text-xs uppercase tracking-[0.24em] text-[#D4AF37]">
                  Education
                </h4>
                <p className="print-dark-text mt-3 font-semibold text-[#F4F4F6]">
                  {SITE_CONFIG.education.degree}
                </p>
                <p className="print-muted-text mt-1 text-sm text-[#C2C6D4]">
                  {SITE_CONFIG.education.institution}
                </p>
                <p className="print-muted-text mt-1 font-mono text-[11px] text-[#8E92A4]">
                  {SITE_CONFIG.education.status}
                </p>
              </div>

              <div>
                <h4 className="print-accent-text font-mono text-xs uppercase tracking-[0.24em] text-[#D4AF37]">
                  Technical &amp; Creative Skills
                </h4>
                <ul className="print-muted-text mt-3 space-y-2 text-sm text-[#C2C6D4]">
                  <li>
                    <strong className="print-dark-text text-[#F4F4F6]">Programming:</strong> Python, JavaScript, HTML5, CSS3
                  </li>
                  <li>
                    <strong className="print-dark-text text-[#F4F4F6]">Web:</strong> Frontend Development, Responsive Design, Backend &amp; Full Stack (Learning)
                  </li>
                  <li>
                    <strong className="print-dark-text text-[#F4F4F6]">Tools:</strong> VS Code, Eclipse IDE, Git, GitHub
                  </li>
                  <li>
                    <strong className="print-dark-text text-[#F4F4F6]">Creative:</strong> Graphic Design, Gaming Posters, Photo &amp; Video Editing, AI Content
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="print-accent-text font-mono text-xs uppercase tracking-[0.24em] text-[#D4AF37]">
                  Achievements &amp; Certifications
                </h4>
                <p className="print-muted-text mt-3 text-xs leading-relaxed text-[#8E92A4]">
                  Placeholder — Add verified certificates, awards, or workshop achievements when available.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
