import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Globe, Handshake, MessageSquareText, MapPin } from 'lucide-react';
import { PORTFOLIO_ASSETS } from '../assets/portraitAsset';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

const HIGHLIGHT_ICONS = [MessageSquareText, Globe, Handshake] as const;

const ACCENT_COLORS = {
  violet: 'text-[#6558F5] dark:text-[#9A90FF] bg-[#6558F5]/12 dark:bg-[#6558F5]/20',
  coral: 'text-[#E55E43] dark:text-[#FF9580] bg-[#FF795E]/14 dark:bg-[#FF795E]/20',
  blue: 'text-[#2F70E5] dark:text-[#7BB0FF] bg-[#4D8DFF]/14 dark:bg-[#4D8DFF]/20',
} as const;

export function PortraitFrame() {
  const shouldReduceMotion = useReducedMotion();
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = Boolean(PORTFOLIO_ASSETS.portraitImage) && !imageFailed;

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full max-w-[420px] mx-auto lg:ml-auto lg:mr-0"
    >
      {/* Subtle layered colorful ambient aura behind the glass frame */}
      <div
        aria-hidden="true"
        className="absolute -inset-4 rounded-[2.25rem] bg-gradient-to-tr from-[#6558F5]/25 via-[#FF795E]/20 to-[#4D8DFF]/25 blur-2xl opacity-85 dark:opacity-65 pointer-events-none"
      />

      {/* Main Clear Glass Frame */}
      <div className="relative glass-surface rounded-[2rem] p-3 sm:p-4">
        <div className="relative overflow-hidden rounded-[1.5rem] aspect-[3/4] bg-gradient-to-br from-white/75 via-[#F4F3FF]/70 to-[#EEF5FF]/75 dark:from-[#1B2038]/90 dark:via-[#1E2340]/85 dark:to-[#17213B]/90 border border-white/70 dark:border-white/10 flex flex-col justify-between">
          {showImage ? (
            <>
              <img
                src={PORTFOLIO_ASSETS.portraitImage!}
                alt={PORTFOLIO_ASSETS.portraitAlt}
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="w-full h-full object-cover object-top"
              />
              {/* Measured bottom gradient scrim for crisp legibility */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#141729]/75 via-[#141729]/30 to-transparent pointer-events-none"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between text-white">
                <div>
                  <p className="font-display font-bold text-sm sm:text-base leading-tight">
                    {PORTFOLIO_PROFILE.fullName}
                  </p>
                  <p className="text-xs text-white/85 mt-0.5">
                    {PORTFOLIO_PROFILE.locationSummary}
                  </p>
                </div>
                <span className="text-[11px] font-medium text-white/80 tabular-nums">
                  B.Tech CS (IoT)
                </span>
              </div>
            </>
          ) : (
            /* Fallback Executive Clear-Glass Frame if image asset fails to load */
            <div className="relative w-full h-full p-6 sm:p-8 flex flex-col justify-between">
              <div className="relative z-10 flex items-center justify-between text-xs font-medium text-[#575D72] dark:text-[#A9B0C9]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#6558F5] dark:text-[#9A90FF]" aria-hidden="true" />
                  <span>{PORTFOLIO_PROFILE.locationSummary}</span>
                </span>
                <span className="tabular-nums">B.Tech CS (IoT)</span>
              </div>

              <div className="relative z-10 my-auto flex flex-col items-center text-center">
                <div className="w-28 h-28 rounded-[2rem] bg-gradient-to-br from-[#6558F5] via-[#5144DB] to-[#4D8DFF] flex items-center justify-center shadow-[0_18px_40px_rgba(101,88,245,0.28)]">
                  <span className="font-display font-extrabold text-4xl tracking-tight text-white">
                    {PORTFOLIO_PROFILE.monogram}
                  </span>
                </div>
                <p className="mt-5 font-display font-bold text-lg text-[#202438] dark:text-[#F4F5FA]">
                  {PORTFOLIO_PROFILE.fullName}
                </p>
                <p className="mt-1 text-xs font-medium text-[#575D72] dark:text-[#B3B8CE]">
                  {PORTFOLIO_PROFILE.designation}
                </p>
              </div>

              <div className="relative z-10 pt-4 border-t border-[#202438]/10 dark:border-white/10 flex items-center justify-between text-xs text-[#575D72] dark:text-[#A9B0C9]">
                <span>Business Operations</span>
                <span aria-hidden="true">·</span>
                <span>Digital Growth</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Floating Glass Information Chips */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5 lg:mt-0">
        {PORTFOLIO_PROFILE.heroHighlights.map((chip, index) => {
          const Icon = HIGHLIGHT_ICONS[index];
          const positionClasses =
            index === 0
              ? 'lg:absolute lg:-left-10 lg:top-10'
              : index === 1
                ? 'lg:absolute lg:-right-6 lg:top-1/2 lg:-translate-y-1/2'
                : 'lg:absolute lg:-left-6 lg:bottom-8';

          return (
            <motion.div
              key={chip.label}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: 0.28 + index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`glass-nav rounded-xl px-3 py-2.5 flex items-center justify-center sm:justify-start gap-2.5 ${positionClasses}`}
            >
              <span
                className={`inline-flex items-center justify-center w-7 h-7 rounded-lg shrink-0 ${ACCENT_COLORS[chip.accent]}`}
              >
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
              <span className="text-xs font-semibold text-[#202438] dark:text-[#F4F5FA] whitespace-nowrap">
                {chip.label}
              </span>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
