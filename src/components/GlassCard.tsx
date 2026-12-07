import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  subtle?: boolean;
  hoverLift?: boolean;
}

export function GlassCard({
  children,
  className = '',
  subtle = false,
  hoverLift = false,
}: GlassCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const surfaceClass = subtle ? 'glass-surface-subtle' : 'glass-surface';

  if (hoverLift && !shouldReduceMotion) {
    return (
      <motion.div
        whileHover={{ y: -3 }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className={`${surfaceClass} rounded-2xl transition-colors duration-200 ${className}`}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div className={`${surfaceClass} rounded-2xl transition-colors duration-200 ${className}`}>
      {children}
    </div>
  );
}
