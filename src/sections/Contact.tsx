import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CONTACT_DATA } from '../data/portfolioData';
import { GlassCard } from '../components/GlassCard';
import { SectionHeading } from '../components/SectionHeading';

export function Contact() {
  const shouldReduceMotion = useReducedMotion();
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const copyToClipboard = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((curr) => (curr === field ? null : curr));
      }, 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <section id="contact" className="section-anchor py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={CONTACT_DATA.heading}
          title={CONTACT_DATA.mainHeading}
          description={CONTACT_DATA.supportingText}
          align="center"
        />

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {/* Email Card */}
          <GlassCard hoverLift className="p-6 flex flex-col justify-between gap-4">
            <div className="flex items-start justify-between gap-3">
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#6558F5]/14 dark:bg-[#6558F5]/22 text-[#6558F5] dark:text-[#9A90FF] shrink-0">
                <Mail className="w-5 h-5" aria-hidden="true" />
              </span>

              <button
                type="button"
                onClick={() => copyToClipboard(CONTACT_DATA.email, 'email')}
                aria-label="Copy email address"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#202438]/[0.05] dark:bg-white/10 text-[#575D72] dark:text-[#B3B8CE] hover:text-[#202438] dark:hover:text-white transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6558F5]"
              >
                {copiedField === 'email' ? (
                  <Check className="w-4 h-4 text-[#1E7E5C] dark:text-[#7BE0BA]" aria-hidden="true" />
                ) : (
                  <Copy className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>

            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#575D72] dark:text-[#9EA5C0]">
                Email
              </p>
              <a
                href={CONTACT_DATA.emailHref}
                className="mt-1.5 block text-sm sm:text-[15px] font-semibold text-[#202438] dark:text-[#F4F5FA] hover:text-[#6558F5] dark:hover:text-[#9A90FF] transition-colors break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6558F5] rounded"
              >
                {CONTACT_DATA.email}
              </a>
            </div>
          </GlassCard>

          {/* Phone Card */}
          <GlassCard hoverLift className="p-6 flex flex-col justify-between gap-4">
            <div className="flex items-start justify-between gap-3">
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#FF795E]/15 dark:bg-[#FF795E]/22 text-[#D84E34] dark:text-[#FF9580] shrink-0">
                <Phone className="w-5 h-5" aria-hidden="true" />
              </span>

              <button
                type="button"
                onClick={() => copyToClipboard(CONTACT_DATA.phoneDisplay, 'phone')}
                aria-label="Copy phone number"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#202438]/[0.05] dark:bg-white/10 text-[#575D72] dark:text-[#B3B8CE] hover:text-[#202438] dark:hover:text-white transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6558F5]"
              >
                {copiedField === 'phone' ? (
                  <Check className="w-4 h-4 text-[#1E7E5C] dark:text-[#7BE0BA]" aria-hidden="true" />
                ) : (
                  <Copy className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>

            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#575D72] dark:text-[#9EA5C0]">
                Phone
              </p>
              <a
                href={CONTACT_DATA.phoneHref}
                className="mt-1.5 block text-sm sm:text-[15px] font-semibold text-[#202438] dark:text-[#F4F5FA] hover:text-[#6558F5] dark:hover:text-[#9A90FF] transition-colors tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6558F5] rounded"
              >
                {CONTACT_DATA.phoneDisplay}
              </a>
            </div>
          </GlassCard>

          {/* WhatsApp Card */}
          <GlassCard hoverLift className="p-6 flex flex-col justify-between gap-4">
            <div className="flex items-start justify-between gap-3">
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#BDEBD8]/65 dark:bg-[#1E7E5C]/30 text-[#15694B] dark:text-[#7BE0BA] shrink-0">
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
              </span>

              <a
                href={CONTACT_DATA.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open WhatsApp chat"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#202438]/[0.05] dark:bg-white/10 text-[#575D72] dark:text-[#B3B8CE] hover:text-[#15694B] dark:hover:text-[#7BE0BA] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6558F5]"
              >
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#575D72] dark:text-[#9EA5C0]">
                WhatsApp
              </p>
              <a
                href={CONTACT_DATA.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-flex items-center gap-1.5 text-sm sm:text-[15px] font-semibold text-[#202438] dark:text-[#F4F5FA] hover:text-[#15694B] dark:hover:text-[#7BE0BA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6558F5] rounded"
              >
                <span>Message on WhatsApp</span>
              </a>
              <p className="mt-1 text-xs text-[#575D72] dark:text-[#9EA5C0] tabular-nums">
                {CONTACT_DATA.phoneDisplay}
              </p>
            </div>
          </GlassCard>

          {/* Location Card */}
          <GlassCard hoverLift className="p-6 flex flex-col justify-between gap-4">
            <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#4D8DFF]/15 dark:bg-[#4D8DFF]/22 text-[#2F70E5] dark:text-[#82B4FF] shrink-0">
              <MapPin className="w-5 h-5" aria-hidden="true" />
            </span>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#575D72] dark:text-[#9EA5C0]">
                Location
              </p>
              <p className="mt-1.5 text-sm sm:text-[15px] font-semibold text-[#202438] dark:text-[#F4F5FA]">
                {CONTACT_DATA.location}
              </p>
              <p className="mt-1 text-xs text-[#575D72] dark:text-[#9EA5C0]">
                Valid UAE Residency Visa &amp; Driving Licence
              </p>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
