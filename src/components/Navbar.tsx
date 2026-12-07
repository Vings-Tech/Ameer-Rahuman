import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Menu } from 'lucide-react';
import { NAV_ITEMS, PORTFOLIO_PROFILE, type NavSectionId } from '../data/portfolioData';
import type { ThemeMode } from '../hooks/useTheme';
import { ThemeToggle } from './ThemeToggle';
import { MobileMenu } from './MobileMenu';

interface NavbarProps {
  activeSection: NavSectionId;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onSelectSection: (id: NavSectionId) => void;
}

export function Navbar({
  activeSection,
  theme,
  onToggleTheme,
  onSelectSection,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleNavigate = (id: NavSectionId) => {
    onSelectSection(id);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <>
      <header className="fixed top-3 sm:top-4 inset-x-0 z-40 px-3 sm:px-4 pointer-events-none">
        <div className="pointer-events-auto max-w-5xl mx-auto glass-nav rounded-full px-2.5 md:px-3 lg:px-4 py-1.5 sm:py-2 flex items-center justify-between gap-2 md:gap-3 lg:gap-6">
          {/* Zone 1: Brand mark & wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavigate('home');
            }}
            className="flex items-center gap-2 sm:gap-2.5 pl-0.5 pr-1.5 py-1 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6558F5] whitespace-nowrap shrink-0"
          >
            <span
              aria-hidden="true"
              className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-[#6558F5] to-[#4D8DFF] text-white font-display font-bold text-xs tracking-tight shadow-sm shrink-0"
            >
              {PORTFOLIO_PROFILE.monogram}
            </span>
            <span className="font-display font-semibold text-[13px] sm:text-sm lg:text-[15px] tracking-tight text-[#202438] dark:text-[#F4F5FA] whitespace-nowrap shrink-0">
              {PORTFOLIO_PROFILE.fullName}
            </span>
          </a>

          {/* Zone 2: Desktop & Tablet centered navigation container */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-0.5 lg:gap-1 p-1 rounded-full bg-[#202438]/[0.045] dark:bg-white/[0.06] border border-white/60 dark:border-white/10"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;

              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative md:px-2.5 lg:px-4 py-1.5 rounded-full text-[13px] lg:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6558F5] ${
                    isActive
                      ? 'text-white'
                      : 'text-[#4D526B] dark:text-[#B8BDD4] hover:text-[#202438] dark:hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId={shouldReduceMotion ? undefined : 'activeDesktopNavPill'}
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-[#6558F5] shadow-[0_6px_18px_rgba(101,88,245,0.34)] -z-10"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Theme Toggle + Mobile Menu Trigger */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/75 dark:bg-white/10 border border-[#202438]/10 dark:border-white/15 text-[#202438] dark:text-[#F4F5FA] hover:bg-white dark:hover:bg-white/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6558F5] shrink-0 cursor-pointer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileMenuOpen}
        activeSection={activeSection}
        onClose={() => setMobileMenuOpen(false)}
        onNavigate={handleNavigate}
      />
    </>
  );
}
