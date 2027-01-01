import React from 'react';
import { motion } from 'framer-motion';
import {
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Printer,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { SOCIAL_LINKS } from '../data/socialLinks';

interface ResumeProps {
  reducedMotion: boolean;
}

export const Resume: React.FC<ResumeProps> = ({ reducedMotion }) => {
  const hasPdf = Boolean(SITE_CONFIG.resumePdfUrl);
  const technicalSkills = [
    'Python – Beginner',
    'C++ – Academic Knowledge',
    'HTML & CSS – Beginner',
    'JavaScript – Beginner',
    'FastAPI – Basic Exposure',
    'AI API Integration – Basic Exposure',
    'Git & GitHub – Basic Knowledge',
    'Visual Studio Code – Development Tool',
  ];
  const interests = [
    'Artificial Intelligence',
    'Machine Learning',
    'Python Development',
    'AI Application Development',
    'Software Engineering',
  ];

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
              PROFESSIONAL <span className="text-gold-gradient">RESUME</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#8E92A4]">
              A responsive, print-ready summary of academic background, technical skills and project experience.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handlePrint}
              className="btn-glass"
            >
              <Printer className="h-4 w-4" />
              <span>Print / Save as PDF</span>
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
            ) : null}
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
                BCA Student | Aspiring AI Developer
              </p>
            </div>

            <address className="print-muted-text not-italic space-y-2 text-sm text-[#A8ACBC]">
              <p className="flex items-center gap-2 md:justify-end">
                <MapPin className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                <span>Chennai, Tamil Nadu, India</span>
              </p>
              <p className="flex items-center gap-2 md:justify-end">
                <Phone className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                <a className="hover:text-[#F4F4F6]" href="tel:+918148060421">
                  {SOCIAL_LINKS.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2 md:justify-end">
                <Mail className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                <a className="hover:text-[#F4F4F6]" href={`mailto:${SOCIAL_LINKS.email}`}>
                  {SOCIAL_LINKS.email}
                </a>
              </p>
              <p className="flex items-center gap-2 md:justify-end">
                <Github className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                <a
                  className="hover:text-[#F4F4F6]"
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              </p>
              <p className="flex items-center gap-2 md:justify-end">
                <Linkedin className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                <a
                  className="hover:text-[#F4F4F6]"
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
              </p>
            </address>
          </div>

          <div className="mt-8 grid gap-8 md:grid-cols-12">
            <div className="space-y-7 md:col-span-7">
              <div>
                <h4 className="print-accent-text font-mono text-xs uppercase tracking-[0.24em] text-[#D4AF37]">
                  Professional Summary
                </h4>
                <p className="print-muted-text mt-3 text-sm leading-relaxed text-[#C2C6D4]">
                  Motivated BCA student aspiring to build a career in Artificial Intelligence and software development. Possesses beginner-level knowledge of Python, C++, HTML, CSS and JavaScript, with basic exposure to FastAPI and AI API integration. Interested in developing practical AI applications and improving technical skills through real-world projects. Seeking an AI Developer Internship to gain industry experience and grow as a developer.
                </p>
              </div>

              <div>
                <h4 className="print-accent-text font-mono text-xs uppercase tracking-[0.24em] text-[#D4AF37]">
                  Projects
                </h4>
                <div className="mt-4 space-y-4">
                  <div className="border-l-2 border-[#D4AF37]/35 pl-4">
                    <p className="print-dark-text font-semibold text-[#F4F4F6]">
                      1. JARVIS – AI Personal Assistant
                    </p>
                    <ul className="print-muted-text mt-2 list-disc space-y-1 pl-4 text-xs leading-relaxed text-[#A8ACBC]">
                      <li>Developing a personal AI assistant using Python.</li>
                      <li>Working with FastAPI for backend development.</li>
                      <li>Exploring AI model and API integration.</li>
                      <li>Developing a web-based user interface.</li>
                    </ul>
                  </div>
                  <div className="border-l-2 border-[#38BDF8]/35 pl-4">
                    <p className="print-dark-text font-semibold text-[#F4F4F6]">
                      2. AK DESIGN STUDIO – Portfolio Website
                    </p>
                    <ul className="print-muted-text mt-2 list-disc space-y-1 pl-4 text-xs leading-relaxed text-[#A8ACBC]">
                      <li>Developing a professional portfolio website.</li>
                      <li>Exploring responsive web design.</li>
                      <li>Working with modern web development tools.</li>
                      <li>Exploring AI-assisted creative design.</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="print-accent-text font-mono text-xs uppercase tracking-[0.24em] text-[#D4AF37]">
                  Career Objective
                </h4>
                <p className="print-muted-text mt-3 text-sm leading-relaxed text-[#C2C6D4]">
                  To obtain an AI Developer Internship where I can apply my foundational programming knowledge, gain practical development experience, and contribute to AI-based software projects.
                </p>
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
                  Lakshmi Bangaru Arts and Science College
                </p>
                <p className="print-muted-text mt-1 text-sm text-[#C2C6D4]">
                  University of Madras
                </p>
                <p className="print-muted-text mt-1 text-xs text-[#8E92A4]">
                  Currently pursuing – Second Year
                </p>
                <p className="print-muted-text mt-1 text-xs text-[#8E92A4]">
                  Expected Graduation: 2028
                </p>
              </div>

              <div>
                <h4 className="print-accent-text font-mono text-xs uppercase tracking-[0.24em] text-[#D4AF37]">
                  Technical Skills
                </h4>
                <ul className="print-muted-text mt-3 space-y-2 text-sm text-[#C2C6D4]">
                  {technicalSkills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="print-accent-text font-mono text-xs uppercase tracking-[0.24em] text-[#D4AF37]">
                  Areas of Interest
                </h4>
                <ul className="print-muted-text mt-3 space-y-1 text-sm text-[#C2C6D4]">
                  {interests.map((interest) => (
                    <li key={interest}>{interest}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="print-accent-text font-mono text-xs uppercase tracking-[0.24em] text-[#D4AF37]">
                  Languages
                </h4>
                <p className="print-muted-text mt-3 text-sm text-[#C2C6D4]">
                  Tamil · English
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
