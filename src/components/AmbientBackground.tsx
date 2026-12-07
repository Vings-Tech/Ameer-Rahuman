import { motion, useReducedMotion } from 'motion/react';

export function AmbientBackground() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none"
    >
      {/* Base tinted canvas */}
      <div className="absolute inset-0 bg-[#F8F8FF] dark:bg-[#0F1221] transition-colors duration-300" />

      {/* Top-right soft violet orb */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, 18, 0],
                y: [0, -14, 0],
              }
        }
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -top-32 -right-24 w-[32rem] h-[32rem] sm:w-[42rem] sm:h-[42rem] rounded-full bg-[#6558F5]/16 dark:bg-[#6558F5]/20 blur-[110px]"
      />

      {/* Upper-left coral warm accent orb */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, -16, 0],
                y: [0, 20, 0],
              }
        }
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-[12%] -left-28 w-[26rem] h-[26rem] sm:w-[34rem] sm:h-[34rem] rounded-full bg-[#FF795E]/15 dark:bg-[#FF795E]/14 blur-[110px]"
      />

      {/* Mid-page electric blue ambient glow */}
      <div className="absolute top-[46%] right-[-10%] w-[28rem] h-[28rem] sm:w-[36rem] sm:h-[36rem] rounded-full bg-[#4D8DFF]/14 dark:bg-[#4D8DFF]/15 blur-[120px]" />

      {/* Lower-left mint + soft yellow pastel wash */}
      <div className="absolute bottom-[8%] left-[6%] w-[24rem] h-[24rem] sm:w-[32rem] sm:h-[32rem] rounded-full bg-[#BDEBD8]/30 dark:bg-[#6558F5]/12 blur-[110px]" />
      <div className="absolute bottom-[-8%] right-[14%] w-[22rem] h-[22rem] rounded-full bg-[#FFD166]/18 dark:bg-[#4D8DFF]/10 blur-[100px]" />
    </div>
  );
}
