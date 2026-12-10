import React, { useCallback, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { LanguageProvider } from './context/LanguageContext';
import { CookieConsentProvider } from './context/CookieConsentContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { MegagenSection } from './components/MegagenSection';
import { ImplantTimeline } from './components/ImplantTimeline';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { VideoShowcase } from './components/VideoShowcase';
import { ClinicGallery } from './components/ClinicGallery';
import { TeamSection } from './components/TeamSection';
import { TourismSection } from './components/TourismSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingButtons } from './components/FloatingButtons';
import { CookieBanner } from './components/CookieBanner';

const AppContent: React.FC = () => {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const isDesktopPointer =
      window.matchMedia('(pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isDesktopPointer) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const navigateTo = useCallback((target: string) => {
    if (target === '#top' || target === '#') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1.0 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const el = document.querySelector(target);
    if (el) {
      const navOffset = window.innerWidth < 1024 ? -72 : -80;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(el as HTMLElement, { offset: navOffset, duration: 1.0 });
      } else {
        const y = el.getBoundingClientRect().top + window.scrollY + navOffset;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip">
      <Navbar onNavigate={navigateTo} />
      <main className="flex-1">
        <Hero onNavigate={navigateTo} />
        <Services onBookService={() => navigateTo('#contact')} />
        <MegagenSection />
        <ImplantTimeline />
        <BeforeAfterSection />
        <VideoShowcase />
        <ClinicGallery />
        <TeamSection />
        <TourismSection />
        <ReviewsSection />
        <ContactSection />
      </main>
      <Footer onNavigate={navigateTo} />
      <FloatingButtons />
      <CookieBanner />
    </div>
  );
};

export const App: React.FC = () => (
  <LanguageProvider>
    <CookieConsentProvider>
      <AppContent />
    </CookieConsentProvider>
  </LanguageProvider>
);

export default App;
