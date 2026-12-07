import { useCallback, useMemo } from 'react';
import { MotionConfig, useReducedMotion } from 'motion/react';
import { NAV_ITEMS, type NavSectionId } from './data/portfolioData';
import { useTheme } from './hooks/useTheme';
import { useActiveSection } from './hooks/useActiveSection';
import { AmbientBackground } from './components/AmbientBackground';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './sections/Home';
import { About } from './sections/About';
import { Experience } from './sections/Experience';
import { Contact } from './sections/Contact';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const shouldReduceMotion = useReducedMotion();

  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);
  const { activeSection, setActiveSection } = useActiveSection(sectionIds);

  const handleNavigate = useCallback(
    (id: NavSectionId) => {
      setActiveSection(id);
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({
          behavior: shouldReduceMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    },
    [setActiveSection, shouldReduceMotion]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-[#6558F5] focus:text-white focus:text-sm focus:font-semibold"
        >
          Skip to main content
        </a>

        <AmbientBackground />

        <Navbar
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={toggleTheme}
          onSelectSection={setActiveSection}
        />

        <main id="main-content" className="flex-1">
          <Home onNavigate={handleNavigate} />
          <About />
          <Experience />
          <Contact />
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  );
}
