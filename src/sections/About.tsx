import { motion, useReducedMotion } from 'motion/react';
import {
  BarChart3,
  Briefcase,
  Car,
  Clock,
  Compass,
  Cpu,
  Globe,
  GraduationCap,
  Handshake,
  Lightbulb,
  MapPin,
  Megaphone,
  MessageSquare,
  Share2,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { ABOUT_DATA } from '../data/portfolioData';
import { GlassCard } from '../components/GlassCard';
import { SectionHeading } from '../components/SectionHeading';

const COMPETENCY_ICONS = [
  MessageSquare,
  Users,
  Handshake,
  Share2,
  Megaphone,
  Globe,
  Briefcase,
  Compass,
  Lightbulb,
  Clock,
] as const;

const COMPETENCY_ACCENT_STYLES = {
  violet: 'text-[#6558F5] dark:text-[#9A90FF] bg-[#6558F5]/12 dark:bg-[#6558F5]/20',
  coral: 'text-[#E55E43] dark:text-[#FF9580] bg-[#FF795E]/14 dark:bg-[#FF795E]/20',
  blue: 'text-[#2F70E5] dark:text-[#7BB0FF] bg-[#4D8DFF]/14 dark:bg-[#4D8DFF]/20',
  mint: 'text-[#1E7E5C] dark:text-[#7BE0BA] bg-[#BDEBD8]/55 dark:bg-[#1E7E5C]/25',
} as const;

const STRENGTH_ICONS = [MessageSquare, Sparkles, BarChart3, Cpu] as const;

const STRENGTH_ACCENT_STYLES = {
  violet: 'text-[#6558F5] dark:text-[#9A90FF] bg-[#6558F5]/12 dark:bg-[#6558F5]/20',
  coral: 'text-[#E55E43] dark:text-[#FF9580] bg-[#FF795E]/14 dark:bg-[#FF795E]/20',
  blue: 'text-[#2F70E5] dark:text-[#7BB0FF] bg-[#4D8DFF]/14 dark:bg-[#4D8DFF]/20',
  amber: 'text-[#B37B00] dark:text-[#FFD166] bg-[#FFD166]/30 dark:bg-[#FFD166]/18',
} as const;

const QUALIFICATION_ICONS = [MapPin, ShieldCheck, Car] as const;

export function About() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="section-anchor py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={ABOUT_DATA.heading} title={ABOUT_DATA.subheading} />

        {/* Top Row: Professional Summary + Education */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Professional Introduction & UAE Qualifications */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex"
          >
            <GlassCard className="p-6 sm:p-8 flex flex-col justify-between w-full">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-[#202438] dark:text-[#F4F5FA]">
                  Professional Profile
                </h3>
                <p className="mt-3.5 text-base text-[#4A5068] dark:text-[#B8BDD4] leading-relaxed">
                  {ABOUT_DATA.summary}
                </p>
              </div>

              {/* Additional Qualifications / UAE Logistics */}
              <div className="mt-7 pt-6 border-t border-[#202438]/10 dark:border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {ABOUT_DATA.qualifications.map((item, idx) => {
                  const Icon = QUALIFICATION_ICONS[idx];
                  return (
                    <div key={item.label} className="flex items-start gap-2.5">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#6558F5]/12 dark:bg-[#6558F5]/20 text-[#6558F5] dark:text-[#9A90FF] shrink-0 mt-0.5">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-[#575D72] dark:text-[#9EA5C0]">
                          {item.label}
                        </p>
                        <p className="mt-0.5 text-xs sm:text-[13px] font-semibold text-[#202438] dark:text-[#F4F5FA] leading-snug">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </GlassCard>
          </motion.div>

          {/* Education Card */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <GlassCard className="p-6 sm:p-8 flex flex-col justify-between w-full relative overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute -top-12 -right-12 w-36 h-36 rounded-full bg-gradient-to-br from-[#6558F5]/20 to-[#4D8DFF]/20 blur-2xl pointer-events-none"
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-[#6558F5] to-[#4D8DFF] text-white shadow-sm">
                    <GraduationCap className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-semibold text-[#6558F5] dark:text-[#9A90FF] tabular-nums">
                    {ABOUT_DATA.education.duration}
                  </span>
                </div>

                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.12em] text-[#575D72] dark:text-[#9EA5C0]">
                  Education
                </p>

                <h3 className="mt-1.5 text-lg sm:text-xl font-bold text-[#202438] dark:text-[#F4F5FA] leading-snug">
                  {ABOUT_DATA.education.degree}
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#5144DB] dark:text-[#A59DFF]">
                  {ABOUT_DATA.education.specialization}
                </p>
                <p className="mt-3 text-sm text-[#4A5068] dark:text-[#B8BDD4] leading-relaxed">
                  {ABOUT_DATA.education.institution}
                </p>
              </div>

              <div className="relative z-10 mt-6 pt-5 border-t border-[#202438]/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-3 text-sm">
                <div className="flex items-center gap-1.5 text-[#575D72] dark:text-[#A9B0C9]">
                  <MapPin className="w-4 h-4 text-[#FF795E]" aria-hidden="true" />
                  <span>{ABOUT_DATA.education.location}</span>
                </div>
                <div className="font-semibold text-[#202438] dark:text-[#F4F5FA] tabular-nums">
                  CGPA {ABOUT_DATA.education.cgpa}
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>

        {/* Core Competencies Grid */}
        <div className="mt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
            <h3 className="text-lg sm:text-xl font-bold text-[#202438] dark:text-[#F4F5FA]">
              Core Competencies
            </h3>
            <p className="text-xs sm:text-sm text-[#575D72] dark:text-[#9EA5C0]">
              Business · Digital · Operations
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {ABOUT_DATA.competencies.map((item, idx) => {
              const Icon = COMPETENCY_ICONS[idx % COMPETENCY_ICONS.length];
              return (
                <GlassCard
                  key={item.title}
                  subtle
                  hoverLift
                  className="p-4 flex items-center gap-3"
                >
                  <span
                    className={`inline-flex items-center justify-center w-9 h-9 rounded-xl shrink-0 ${COMPETENCY_ACCENT_STYLES[item.accent]}`}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#202438] dark:text-[#F4F5FA] leading-snug">
                      {item.title}
                    </p>
                    <p className="text-[11px] text-[#575D72] dark:text-[#9EA5C0] mt-0.5">
                      {item.category}
                    </p>
                  </div>
                </GlassCard>
              );
            })}
          </div>
        </div>

        {/* Professional Strengths Row */}
        <div className="mt-12">
          <h3 className="text-lg sm:text-xl font-bold text-[#202438] dark:text-[#F4F5FA] mb-5">
            Professional Strengths
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ABOUT_DATA.strengths.map((strength, idx) => {
              const Icon = STRENGTH_ICONS[idx % STRENGTH_ICONS.length];
              return (
                <GlassCard key={strength.title} hoverLift className="p-5 sm:p-6">
                  <span
                    className={`inline-flex items-center justify-center w-10 h-10 rounded-xl ${STRENGTH_ACCENT_STYLES[strength.accent]}`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h4 className="mt-4 text-base font-bold text-[#202438] dark:text-[#F4F5FA]">
                    {strength.title}
                  </h4>
                  <p className="mt-2 text-sm text-[#4A5068] dark:text-[#B3B8CE] leading-relaxed">
                    {strength.description}
                  </p>
                </GlassCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
