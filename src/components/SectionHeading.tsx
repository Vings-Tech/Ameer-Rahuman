import { motion, useReducedMotion } from 'motion/react';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) {
  const shouldReduceMotion = useReducedMotion();
  const alignmentClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={`max-w-2xl mb-10 sm:mb-12 ${alignmentClass}`}
    >
      <p className="text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-[#6558F5] dark:text-[#9A90FF] mb-2.5">
        {eyebrow}
      </p>
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#202438] dark:text-[#F4F5FA] text-balance leading-[1.18]">
        {title}
      </h2>
      {description && (
        <p className="mt-3.5 text-base sm:text-lg text-[#575D72] dark:text-[#B3B8CE] leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
