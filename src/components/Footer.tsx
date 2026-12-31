import React from 'react';
import { ArrowUp, Instagram, Mail, MessageCircle } from 'lucide-react';
import { AkMonogram } from './AkMonogram';
import { NAV_ITEMS } from './Navbar';
import { SITE_CONFIG } from '../data/siteConfig';
import { SOCIAL_LINKS, buildWhatsAppUrl } from '../data/socialLinks';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="relative z-10 border-t border-white/8 bg-[#050609]/80 px-5 py-14 backdrop-blur-xl sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-start">
          {/* Brand block */}
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <AkMonogram size={42} />
              <div>
                <p className="font-display text-lg font-bold tracking-[0.14em] text-[#F4F4F6]">
                  {SITE_CONFIG.brandName}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#D4AF37]">
                  {SITE_CONFIG.ownerName}
                </p>
              </div>
            </div>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[#8E92A4]">
              {SITE_CONFIG.tagline}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#8E92A4]">
              DESIGN THE EXPERIENCE. BUILD THE FUTURE.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#D4AF37]">
              Navigation
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2.5 text-sm text-[#A8ACBC]">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="transition-colors hover:text-[#F3D982]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Back to Top */}
          <div className="flex flex-col items-start gap-5 lg:items-end">
            <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#D4AF37]">
              Direct Channels
            </p>
            <div className="flex items-center gap-2.5">
              <a
                href={`mailto:${SOCIAL_LINKS.email}`}
                aria-label="Email A. Kishore"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-[#8E92A4] transition-all hover:border-[#D4AF37]/50 hover:text-[#F3D982]"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-[#8E92A4] transition-all hover:border-[#D4AF37]/50 hover:text-[#F3D982]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={buildWhatsAppUrl('Hi Kishore, I visited your portfolio.')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-[#8E92A4] transition-all hover:border-[#38BDF8]/50 hover:text-[#38BDF8]"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#C2C6D4] transition-colors hover:border-[#D4AF37]/45 hover:text-[#F3D982]"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/8 pt-6 text-center text-xs text-[#8E92A4] sm:flex-row">
          <p>© 2026 A. KISHORE | AK DESIGN STUDIO. All rights reserved.</p>
          <a
            href={`mailto:${SOCIAL_LINKS.email}`}
            className="font-mono text-[11px] text-[#A8ACBC] hover:text-[#F3D982]"
          >
            {SOCIAL_LINKS.email}
          </a>
        </div>
      </div>
    </footer>
  );
};
