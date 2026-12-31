import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Loader2,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { SOCIAL_LINKS, buildWhatsAppUrl } from '../data/socialLinks';

interface ContactProps {
  reducedMotion: boolean;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // Honeypot field for spam protection
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

export const Contact: React.FC<ContactProps> = ({ reducedMotion }) => {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
    website: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = 'Please enter your full name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) next.subject = 'Please enter a subject.';
    if (form.message.trim().length < 10) {
      next.message = 'Please write at least 10 characters in your message.';
    }
    return next;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SOCIAL_LINKS.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback textarea copy
      const el = document.createElement('textarea');
      el.value = SOCIAL_LINKS.email;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'submitting') return;
    if (form.website.trim() !== '') {
      // Honeypot triggered — silently abort spam bot submission
      return;
    }

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    if (!SITE_CONFIG.formEndpoint) {
      setStatus('error');
      setStatusMessage(
        'Form backend is not configured yet. Add your Formspree endpoint in src/data/siteConfig.ts, or send your message directly via Email or WhatsApp.'
      );
      return;
    }

    setStatus('submitting');
    setStatusMessage('');

    try {
      const response = await fetch(SITE_CONFIG.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      setStatus('success');
      setStatusMessage('Thank you! Your message has been sent successfully.');
      setForm({ name: '', email: '', subject: '', message: '', website: '' });
    } catch {
      setStatus('error');
      setStatusMessage(
        'Could not deliver the message right now. Please try again later or reach out via Email / WhatsApp.'
      );
    }
  };

  const mailtoHref = `mailto:${SOCIAL_LINKS.email}?subject=${encodeURIComponent(
    form.subject || 'Portfolio Enquiry'
  )}&body=${encodeURIComponent(
    form.message
      ? `${form.message}\n\n— ${form.name || 'Visitor'} (${form.email || ''})`
      : 'Hi A. Kishore,\n\nI would like to connect regarding...'
  )}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-10 px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <span className="section-eyebrow">ACT V · CONTACT</span>
          <h2
            id="contact-heading"
            className="mt-4 font-display text-3xl font-bold leading-tight text-[#F4F4F6] sm:text-5xl"
          >
            LET&apos;S BUILD SOMETHING <span className="text-gold-gradient">UNFORGETTABLE.</span>
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#8E92A4] sm:text-lg">
            &ldquo;Have a creative idea, development project or business opportunity? Let&apos;s connect and create something amazing together.&rdquo;
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Contact Details Column */}
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="space-y-4 lg:col-span-5"
          >
            {/* Email Card with one-click copy */}
            <div className="glass-card rounded-3xl p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8E92A4]">
                      Email
                    </p>
                    <a
                      href={`mailto:${SOCIAL_LINKS.email}`}
                      className="mt-0.5 block break-all text-sm font-medium text-[#F4F4F6] hover:text-[#F3D982]"
                    >
                      {SOCIAL_LINKS.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#C2C6D4] transition-colors hover:border-[#D4AF37]/50 hover:text-[#F3D982]"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-[#38BDF8]" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            {/* WhatsApp Card */}
            <a
              href={buildWhatsAppUrl('Hi Kishore (AK Design Studio), I would like to discuss a project or collaboration.')}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card flex items-center justify-between gap-4 rounded-3xl p-6"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8]">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8E92A4]">
                    WhatsApp
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#F4F4F6]">
                    {SOCIAL_LINKS.whatsappDisplay}
                  </p>
                </div>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#38BDF8]">
                Chat →
              </span>
            </a>

            {/* Instagram Card */}
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card flex items-center justify-between gap-4 rounded-3xl p-6"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37]">
                  <Instagram className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8E92A4]">
                    Instagram
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#F4F4F6]">
                    @akdesignstudio
                  </p>
                </div>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D4AF37]">
                Follow →
              </span>
            </a>

            {/* LinkedIn & GitHub Placeholders */}
            <div className="grid grid-cols-2 gap-4">
              {SOCIAL_LINKS.linkedin ? (
                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card flex items-center gap-3 rounded-2xl p-4"
                >
                  <Linkedin className="h-4 w-4 text-[#38BDF8]" />
                  <span className="text-xs font-medium text-[#F4F4F6]">LinkedIn</span>
                </a>
              ) : (
                <div className="rounded-2xl border border-dashed border-white/12 bg-white/[0.02] p-4">
                  <div className="flex items-center gap-2 text-[#8E92A4]">
                    <Linkedin className="h-4 w-4" />
                    <span className="text-xs font-medium">LinkedIn</span>
                  </div>
                  <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-[#8E92A4]">
                    Placeholder URL
                  </p>
                </div>
              )}

              {SOCIAL_LINKS.github ? (
                <a
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card flex items-center gap-3 rounded-2xl p-4"
                >
                  <Github className="h-4 w-4 text-[#D4AF37]" />
                  <span className="text-xs font-medium text-[#F4F4F6]">GitHub</span>
                </a>
              ) : (
                <div className="rounded-2xl border border-dashed border-white/12 bg-white/[0.02] p-4">
                  <div className="flex items-center gap-2 text-[#8E92A4]">
                    <Github className="h-4 w-4" />
                    <span className="text-xs font-medium">GitHub</span>
                  </div>
                  <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-[#8E92A4]">
                    Placeholder URL
                  </p>
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-white/8 bg-white/[0.02] px-5 py-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#38BDF8]">
                Availability
              </p>
              <p className="mt-1 text-sm text-[#C2C6D4]">{SITE_CONFIG.availabilityLabel}</p>
            </div>
          </motion.div>

          {/* Contact Form Column */}
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="glass-panel rounded-[2rem] p-7 sm:p-9 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Honeypot anti-spam field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-[10px] uppercase tracking-[0.22em] text-[#C2C6D4]"
                  >
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="w-full rounded-2xl border border-white/12 bg-black/40 px-4 py-3.5 text-sm text-[#F4F4F6] placeholder-[#6B7085] transition-colors focus:border-[#D4AF37]/60 focus:outline-none"
                  />
                  {errors.name && (
                    <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-amber-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-[10px] uppercase tracking-[0.22em] text-[#C2C6D4]"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className="w-full rounded-2xl border border-white/12 bg-black/40 px-4 py-3.5 text-sm text-[#F4F4F6] placeholder-[#6B7085] transition-colors focus:border-[#D4AF37]/60 focus:outline-none"
                  />
                  {errors.email && (
                    <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-amber-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono text-[10px] uppercase tracking-[0.22em] text-[#C2C6D4]"
                >
                  Subject *
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => {
                    setForm({ ...form, subject: e.target.value });
                    if (errors.subject) setErrors({ ...errors, subject: undefined });
                  }}
                    placeholder="Project enquiry, design work, collaboration..."
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    className="w-full rounded-2xl border border-white/12 bg-black/40 px-4 py-3.5 text-sm text-[#F4F4F6] placeholder-[#6B7085] transition-colors focus:border-[#D4AF37]/60 focus:outline-none"
                  />
                  {errors.subject && (
                    <p id="contact-subject-error" role="alert" className="mt-1.5 text-xs text-amber-400">{errors.subject}</p>
                  )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-[10px] uppercase tracking-[0.22em] text-[#C2C6D4]"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: undefined });
                  }}
                  placeholder="Tell me about your idea, timeline, or goals..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className="w-full resize-none rounded-2xl border border-white/12 bg-black/40 px-4 py-3.5 text-sm text-[#F4F4F6] placeholder-[#6B7085] transition-colors focus:border-[#D4AF37]/60 focus:outline-none"
                />
                {errors.message && (
                  <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-amber-400">{errors.message}</p>
                )}
              </div>

              {/* Status feedback banner */}
              {status !== 'idle' && statusMessage && (
                <div
                  role="status"
                  className={`flex items-start gap-3 rounded-2xl border p-4 text-sm ${
                    status === 'success'
                      ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-200'
                      : 'border-amber-500/35 bg-amber-500/10 text-amber-200'
                  }`}
                >
                  {status === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                  )}
                  <div className="space-y-2">
                    <p>{statusMessage}</p>
                    {status === 'error' && (
                      <div className="flex flex-wrap gap-2">
                        <a
                          href={mailtoHref}
                          className="rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white hover:bg-white/20"
                        >
                          Open in Email App
                        </a>
                        <a
                          href={buildWhatsAppUrl(
                            `Hi Kishore, ${form.subject ? `regarding "${form.subject}": ` : ''}${form.message || 'I would like to connect.'}`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#BAE6FD] hover:bg-[#38BDF8]/25"
                        >
                          Send via WhatsApp
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="btn-gold disabled:opacity-70"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8E92A4]">
                  {SITE_CONFIG.formEndpoint ? 'Protected Formspree Endpoint' : 'Static Host · Configure Endpoint'}
                </span>
              </div>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Toast notification for email copy */}
      {copied && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-[95] flex items-center gap-2 rounded-full border border-[#38BDF8]/40 bg-[#0B0D14]/95 px-5 py-3 font-mono text-xs text-[#E0F2FE] shadow-2xl backdrop-blur-xl"
        >
          <Check className="h-4 w-4 text-[#38BDF8]" />
          <span>Email copied to clipboard</span>
        </div>
      )}
    </section>
  );
};
