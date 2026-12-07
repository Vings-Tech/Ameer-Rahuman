import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Mail, MapPin } from 'lucide-react';
import { PORTFOLIO_PROFILE, type NavSectionId } from '../data/portfolioData';
import { PortraitFrame } from '../components/PortraitFrame';
import { Download } from 'lucide-react';
interface HomeProps {
  onNavigate: (id: NavSectionId) => void;
}

export function Home({ onNavigate }: HomeProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="section-anchor relative pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Introduction, Headline, Supporting Info, CTAs */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 text-center lg:text-left"
          >
            <p className="text-xs sm:text-sm font-semibold tracking-[0.16em] uppercase text-[#6558F5] dark:text-[#9A90FF]">
              {PORTFOLIO_PROFILE.greeting}
            </p>

            <h1 className="mt-3 text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-[#202438] dark:text-[#F4F5FA] leading-[1.08] text-balance">
              {PORTFOLIO_PROFILE.fullName}
            </h1>

            <p className="mt-3 text-lg sm:text-2xl font-bold text-[#5144DB] dark:text-[#A59DFF] tracking-tight">
              {PORTFOLIO_PROFILE.designation}
            </p>

            {/* Unboxed typographic supporting identity line */}
            <div className="mt-3.5 flex flex-wrap items-center justify-center lg:justify-start gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-[#575D72] dark:text-[#B3B8CE]">
              {PORTFOLIO_PROFILE.supportingPillars.map((pillar, idx) => (
                <span key={pillar} className="inline-flex items-center gap-2.5">
                  <span>{pillar}</span>
                  {idx < PORTFOLIO_PROFILE.supportingPillars.length - 1 && (
                    <span aria-hidden="true" className="text-[#6558F5]/50 dark:text-[#9A90FF]/50">
                      |
                    </span>
                  )}
                </span>
              ))}
            </div>

            <h2 className="mt-6 text-xl sm:text-2xl font-semibold text-[#202438] dark:text-[#E8EAF6] leading-snug text-balance max-w-2xl mx-auto lg:mx-0">
              {PORTFOLIO_PROFILE.heroHeadline}
            </h2>

            <p className="mt-4 text-base sm:text-[17px] text-[#4E546B] dark:text-[#B8BDD4] leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {PORTFOLIO_PROFILE.heroDescription}
            </p>

            {/* Primary & Secondary Action Row: Equal-sized & center-aligned on mobile */}
            <div className="mt-8 w-full max-w-[270px] mx-auto sm:max-w-none sm:mx-0 flex flex-col sm:flex-row sm:flex-wrap items-center justify-center lg:justify-start gap-3">
              <a
                href="/Ameer%20Rahuman%20-%20Resume.pdf"
                download="Ameer-Rahuman-Resume.pdf"
                className="w-full sm:w-auto sm:min-w-[210px] lg:min-w-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#6558F5] hover:bg-[#5144DB] text-white text-sm font-semibold shadow-[0_10px_26px_rgba(101,88,245,0.3)] transition-all duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6558F5] focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Download Resume</span>
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="w-full sm:w-auto sm:min-w-[210px] lg:min-w-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl glass-surface text-[#202438] dark:text-[#F4F5FA] hover:bg-white/75 dark:hover:bg-white/10 text-sm font-semibold transition-all duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6558F5] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Mail className="w-4 h-4 shrink-0 text-[#FF795E]" aria-hidden="true" />
                <span>Contact Me</span>
              </button>
            </div>

            {/* Verified factual UAE indicator */}
            <div className="mt-7 pt-5 border-t border-[#202438]/10 dark:border-white/10 flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 text-xs sm:text-sm text-[#575D72] dark:text-[#A9B0C9]">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#202438] dark:text-[#E8EAF6]">
                <MapPin className="w-4 h-4 text-[#6558F5] dark:text-[#9A90FF]" aria-hidden="true" />
                <span>Based in Umm Al Quwain, UAE</span>
              </span>
              <span aria-hidden="true">·</span>
              <span>Valid UAE Residency Visa &amp; Driving Licence</span>
            </div>
          </motion.div>

          {/* Right Column: Clear Glass Portrait Frame */}
          <div className="lg:col-span-5">
            <PortraitFrame />
          </div>
        </div>
      </div>
    </section>
  );
}
