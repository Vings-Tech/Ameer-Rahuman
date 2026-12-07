import { motion, useReducedMotion } from 'motion/react';
import {
  BriefcaseBusiness,
  CheckCircle2,
  Clock,
  Globe,
  MapPin,
  TrainFront,
} from 'lucide-react';
import { EXPERIENCE_DATA } from '../data/portfolioData';
import { GlassCard } from '../components/GlassCard';
import { SectionHeading } from '../components/SectionHeading';

export function Experience() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="experience" className="section-anchor py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={EXPERIENCE_DATA.heading}
          title={EXPERIENCE_DATA.subheading}
        />

        <div className="relative space-y-6 lg:space-y-8">
          {EXPERIENCE_DATA.items.map((item, idx) => {
            const isCoral = item.accent === 'coral';
            const Icon = item.featured ? BriefcaseBusiness : TrainFront;

            return (
              <motion.div
                key={item.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <GlassCard
                  hoverLift
                  className={`relative overflow-hidden p-6 sm:p-8 lg:p-9 ${
                    item.featured
                      ? 'ring-1 ring-[#FF795E]/25 dark:ring-[#FF795E]/25'
                      : ''
                  }`}
                >
                  {/* Subtle accent wash */}
                  <div
                    aria-hidden="true"
                    className={`absolute -top-20 -right-20 w-64 h-64 rounded-full blur-3xl pointer-events-none ${
                      isCoral
                        ? 'bg-gradient-to-br from-[#FF795E]/18 to-[#6558F5]/16'
                        : 'bg-gradient-to-br from-[#4D8DFF]/18 to-[#6558F5]/14'
                    }`}
                  />

                  <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                    {/* Left Identity Column */}
                    <div className="lg:col-span-5">
                      <div className="flex items-start gap-4">
                        <span
                          className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl shrink-0 shadow-sm ${
                            isCoral
                              ? 'bg-gradient-to-br from-[#FF795E] to-[#6558F5] text-white'
                              : 'bg-gradient-to-br from-[#4D8DFF] to-[#6558F5] text-white'
                          }`}
                        >
                          <Icon className="w-6 h-6" aria-hidden="true" />
                        </span>

                        <div className="min-w-0">
                          <h3 className="text-xl sm:text-2xl font-bold text-[#202438] dark:text-[#F4F5FA] tracking-tight">
                            {item.organization}
                          </h3>
                          <p
                            className={`mt-1 text-sm sm:text-base font-semibold ${
                              isCoral
                                ? 'text-[#D84E34] dark:text-[#FF9A85]'
                                : 'text-[#2F70E5] dark:text-[#82B4FF]'
                            }`}
                          >
                            {item.position}
                          </p>
                        </div>
                      </div>

                      {/* Verified metadata (no invented dates) */}
                      {(item.duration || item.location || item.website) && (
                        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-[#575D72] dark:text-[#A9B0C9]">
                          {item.duration && (
                            <span className="inline-flex items-center gap-1.5 font-medium tabular-nums">
                              <Clock className="w-4 h-4 text-[#4D8DFF]" aria-hidden="true" />
                              <span>Duration: {item.duration}</span>
                            </span>
                          )}
                          {item.location && (
                            <span className="inline-flex items-center gap-1.5">
                              <MapPin className="w-4 h-4 text-[#6558F5] dark:text-[#9A90FF]" aria-hidden="true" />
                              <span>{item.location}</span>
                            </span>
                          )}
                          {item.website && (
                            <span className="inline-flex items-center gap-1.5">
                              <Globe className="w-4 h-4 text-[#FF795E]" aria-hidden="true" />
                              <span>theelroz.com</span>
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Right Responsibilities Column */}
                    <div className="lg:col-span-7 lg:pl-6 lg:border-l lg:border-[#202438]/10 lg:dark:border-white/10">
                      <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#575D72] dark:text-[#9EA5C0] mb-4">
                        Key Responsibilities &amp; Exposure
                      </h4>
                      <ul className="space-y-3.5">
                        {item.responsibilities.map((resp) => (
                          <li
                            key={resp}
                            className="flex items-start gap-3 text-sm sm:text-base text-[#373D54] dark:text-[#D5D9EA] leading-relaxed"
                          >
                            <CheckCircle2
                              className={`w-4 h-4 mt-1 shrink-0 ${
                                isCoral
                                  ? 'text-[#E55E43] dark:text-[#FF9580]'
                                  : 'text-[#4D8DFF] dark:text-[#82B4FF]'
                              }`}
                              aria-hidden="true"
                            />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
