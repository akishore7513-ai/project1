import React from 'react';
import { motion, type MotionStyle } from 'framer-motion';
import { ArrowUpRight, Check, Code2, Film, Palette, Sparkles } from 'lucide-react';
import { SERVICES_DATA, type ServiceItem } from '../data/servicesData';
import { buildWhatsAppUrl } from '../data/socialLinks';

interface ServicesProps {
  reducedMotion: boolean;
}

function getServiceIcon(key: ServiceItem['iconKey']) {
  switch (key) {
    case 'palette':
      return Palette;
    case 'code':
      return Code2;
    case 'film':
      return Film;
    case 'sparkles':
      return Sparkles;
  }
}

export const Services: React.FC<ServicesProps> = ({ reducedMotion }) => {
  const handleTiltMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--spot-x', `${x}px`);
    e.currentTarget.style.setProperty('--spot-y', `${y}px`);
    if (reducedMotion) return;
    const rx = ((y / rect.height) - 0.5) * -7;
    const ry = ((x / rect.width) - 0.5) * 7;
    e.currentTarget.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
  };

  const handleTiltLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)';
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative z-10 px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <span className="section-eyebrow">AK DESIGN STUDIO · SERVICES</span>
          <h2
            id="services-heading"
            className="mt-4 font-display text-3xl font-bold leading-tight text-[#F4F4F6] sm:text-5xl"
          >
            WHAT I <span className="text-gold-gradient">CREATE</span>
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#8E92A4]">
            Creative design, responsive websites, visual editing, and AI-powered solutions tailored for creators, gamers, and businesses.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {SERVICES_DATA.map((service, index) => {
            const Icon = getServiceIcon(service.iconKey);
            const isGold = service.accent === 'gold';

            return (
              <motion.div
                key={service.id}
                initial={reducedMotion ? undefined : { opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: index * 0.08 }}
                onMouseMove={handleTiltMove}
                onMouseLeave={handleTiltLeave}
                style={
                  {
                    '--spot-color': isGold
                      ? 'rgba(212, 175, 55, 0.18)'
                      : 'rgba(56, 189, 248, 0.18)',
                    transformStyle: 'preserve-3d',
                  } as MotionStyle
                }
                className="glass-card spotlight-card flex flex-col justify-between rounded-[2rem] p-7 transition-transform duration-200 ease-out sm:p-9"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl border ${
                        isGold
                          ? 'border-[#D4AF37]/35 bg-[#D4AF37]/12 text-[#D4AF37]'
                          : 'border-[#38BDF8]/35 bg-[#38BDF8]/12 text-[#38BDF8]'
                      }`}
                    >
                      <Icon className="h-7 w-7" />
                    </div>
                    <span className="font-display text-4xl font-extrabold leading-none text-white/[0.08]">
                      {service.number}
                    </span>
                  </div>

                  <p
                    className={`mt-6 font-mono text-[10px] uppercase tracking-[0.26em] ${
                      isGold ? 'text-[#D4AF37]' : 'text-[#38BDF8]'
                    }`}
                  >
                    SERVICE {service.number}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#F4F4F6] sm:text-3xl">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A8ACBC] sm:text-base">
                    {service.description}
                  </p>

                  <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                    {service.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2.5 text-sm text-[#D6D9E4]">
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            isGold ? 'bg-[#D4AF37]/15 text-[#D4AF37]' : 'bg-[#38BDF8]/15 text-[#38BDF8]'
                          }`}
                        >
                          <Check className="h-3 w-3" />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 border-t border-white/8 pt-6">
                  <a
                    href={buildWhatsAppUrl(service.enquiryMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 rounded-full border px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] transition-all ${
                      isGold
                        ? 'border-[#D4AF37]/40 bg-[#D4AF37]/12 text-[#F3D982] hover:bg-[#D4AF37] hover:text-[#07080C]'
                        : 'border-[#38BDF8]/40 bg-[#38BDF8]/12 text-[#BAE6FD] hover:bg-[#38BDF8] hover:text-[#07080C]'
                    }`}
                  >
                    <span>Enquire on WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
