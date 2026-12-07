import { ArrowUp, Mail, Phone } from 'lucide-react';
import {
  CONTACT_DATA,
  NAV_ITEMS,
  PORTFOLIO_PROFILE,
  type NavSectionId,
} from '../data/portfolioData';

interface FooterProps {
  onNavigate: (id: NavSectionId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-8 pb-10 pt-4">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-surface rounded-3xl p-6 sm:p-8">
          {/* First Footer Section: Center-Aligned */}
          <div className="flex flex-col items-center text-center gap-5 pb-6 border-b border-[#202438]/10 dark:border-white/10">
            <div>
              <p className="font-display text-lg sm:text-xl font-bold text-[#202438] dark:text-[#F4F5FA]">
                {PORTFOLIO_PROFILE.fullName}
              </p>
              <p className="mt-1 text-sm text-[#575D72] dark:text-[#A9B0C9]">
                {PORTFOLIO_PROFILE.designation}
              </p>
            </div>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.id);
                  }}
                  className="text-sm font-medium text-[#4A5068] dark:text-[#B8BDD4] hover:text-[#6558F5] dark:hover:text-[#9A90FF] transition-colors whitespace-nowrap"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <button
              type="button"
              onClick={handleScrollTop}
              aria-label="Back to top"
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#202438]/[0.05] dark:bg-white/10 hover:bg-[#6558F5] hover:text-white text-xs font-semibold text-[#202438] dark:text-[#F4F5FA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6558F5] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to Top</span>
            </button>
          </div>

          <div className="pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs sm:text-sm text-[#575D72] dark:text-[#9EA5C0] text-center sm:text-left">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-5 gap-y-2">
              <a
                href={CONTACT_DATA.emailHref}
                className="inline-flex items-center gap-1.5 hover:text-[#6558F5] dark:hover:text-[#9A90FF] transition-colors"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{CONTACT_DATA.email}</span>
              </a>
              <a
                href={CONTACT_DATA.phoneHref}
                className="inline-flex items-center gap-1.5 hover:text-[#6558F5] dark:hover:text-[#9A90FF] transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{CONTACT_DATA.phoneDisplay}</span>
              </a>
            </div>

            <p className="tabular-nums">
              © {currentYear} {PORTFOLIO_PROFILE.fullName}. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
