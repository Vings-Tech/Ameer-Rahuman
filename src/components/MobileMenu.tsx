import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  BriefcaseBusiness,
  House,
  Mail,
  UserRound,
  X,
} from 'lucide-react';
import { NAV_ITEMS, type NavSectionId } from '../data/portfolioData';

interface MobileMenuProps {
  isOpen: boolean;
  activeSection: NavSectionId;
  onClose: () => void;
  onNavigate: (id: NavSectionId) => void;
}

const ICON_MAP: Record<NavSectionId, typeof House> = {
  home: House,
  about: UserRound,
  experience: BriefcaseBusiness,
  contact: Mail,
};

export function MobileMenu({
  isOpen,
  activeSection,
  onClose,
  onNavigate,
}: MobileMenuProps) {
  const shouldReduceMotion = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Move focus to close button when opened for keyboard accessibility
    const timer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          {/* Translucent blurred backdrop */}
          <div
            onClick={onClose}
            aria-hidden="true"
            className="absolute inset-0 bg-[#141729]/55 backdrop-blur-md"
          />

          {/* Centered rounded glass panel */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-sm rounded-3xl glass-nav p-5 sm:p-6"
          >
            <div className="flex items-center justify-between pb-4 mb-3 border-b border-[#202438]/10 dark:border-white/10">
              <h2 className="text-lg font-bold tracking-tight text-[#202438] dark:text-[#F4F5FA]">
                Menu
              </h2>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#202438]/[0.06] dark:bg-white/10 text-[#202438] dark:text-[#F4F5FA] hover:bg-[#202438]/10 dark:hover:bg-white/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6558F5] cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile sections" className="flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => {
                const Icon = ICON_MAP[item.id];
                const isActive = activeSection === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onNavigate(item.id);
                      onClose();
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-full flex items-center gap-3.5 px-4 py-3.5 rounded-2xl text-base font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6558F5] cursor-pointer ${
                      isActive
                        ? 'bg-[#6558F5] text-white shadow-[0_8px_22px_rgba(101,88,245,0.32)]'
                        : 'text-[#202438] dark:text-[#E8EAF6] hover:bg-[#202438]/[0.05] dark:hover:bg-white/10'
                    }`}
                  >
                    <Icon
                      className={`w-5 h-5 shrink-0 ${
                        isActive ? 'text-white' : 'text-[#6558F5] dark:text-[#9A90FF]'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="whitespace-nowrap">{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
