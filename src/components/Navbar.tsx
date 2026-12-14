import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarCheck, ChevronDown, Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { LANG_META } from '../data/translations';
import { Language } from '../types';

interface NavbarProps {
  onNavigate: (target: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onPointerDownOutside = (e: PointerEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLangOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('pointerdown', onPointerDownOutside);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDownOutside);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const navItems = [
    { href: '#services', label: t.nav.services },
    { href: '#megagen', label: t.nav.implants },
    { href: '#beforeafter', label: t.nav.results },
    { href: '#videos', label: t.nav.videos },
    { href: '#team', label: t.nav.team },
    { href: '#tourism', label: t.nav.tourism },
    { href: '#contact', label: t.nav.contact },
  ];

  const handleLink = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <header ref={headerRef} className="fixed top-0 left-0 right-0 z-50">
      <nav
        className={`w-full transition-all duration-300 backdrop-blur-xl border-b ${
          scrolled
            ? 'bg-[#041C1D]/95 border-[#14D8C4]/25 shadow-[0_14px_45px_rgba(0,0,0,0.45)] py-3 sm:py-3.5 px-4 sm:px-6 xl:px-10'
            : 'bg-[#041C1D]/80 border-white/12 shadow-[0_10px_35px_rgba(0,0,0,0.28)] py-3.5 sm:py-4 px-4 sm:px-6 xl:px-10'
        }`}
      >
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-2 xl:gap-5">
          {/* Logo Wordmark */}
          <a
            href="#"
            onClick={(e) => handleLink(e, '#top')}
            className="flex items-center shrink-0 group"
          >
            <img
              src="/assets/images/logo-wordmark.png"
              alt="MEGADENT"
              className="h-6 sm:h-7 xl:h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </a>

          {/* Desktop Nav Links */}
          <ul className="hidden lg:flex items-center gap-0 xl:gap-1.5">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => handleLink(e, item.href)}
                  className="text-[0.78rem] xl:text-[0.95rem] font-semibold text-white/85 hover:text-white hover:bg-white/10 px-2 xl:px-3.5 py-2 xl:py-2.5 rounded-full whitespace-nowrap transition-all duration-200"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right Controls */}
          <div className="flex items-center gap-2 xl:gap-3 shrink-0">
            {/* Language Switcher */}
            <div className="relative" ref={langRef}>
              <button
                type="button"
                onClick={() => setLangOpen((o) => !o)}
                className="flex items-center gap-1.5 xl:gap-2 bg-white/10 hover:bg-white/15 border border-white/20 hover:border-[#14D8C4] text-white px-2.5 xl:px-4 py-2 xl:py-2.5 rounded-full text-xs xl:text-sm font-semibold transition-all cursor-pointer"
                aria-label="Select language"
                aria-expanded={langOpen}
              >
                <span>{LANG_META[lang].flag}</span>
                <span>{LANG_META[lang].code}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-200 ${
                    langOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    transition={{ duration: 0.16 }}
                    className="absolute right-0 mt-2.5 w-40 bg-[#06292A] border border-white/15 rounded-xl p-1.5 shadow-2xl z-50"
                  >
                    {(Object.keys(LANG_META) as Language[]).map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => {
                          setLang(code);
                          setLangOpen(false);
                        }}
                        className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                          lang === code
                            ? 'bg-[#14D8C4]/15 text-[#14D8C4]'
                            : 'text-white/75 hover:bg-[#14D8C4]/10 hover:text-white'
                        }`}
                      >
                        <span>{LANG_META[code].flag}</span>
                        <span>{LANG_META[code].name}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Book CTA */}
            <a
              href="#contact"
              onClick={(e) => handleLink(e, '#contact')}
              className="hidden sm:inline-flex items-center gap-1.5 xl:gap-2 bg-gradient-to-r from-[#14D8C4] to-[#0D9488] text-[#041C1D] font-bold px-3.5 xl:px-5 py-2 xl:py-2.5 rounded-full text-xs xl:text-[0.92rem] whitespace-nowrap shadow-[0_4px_18px_rgba(20,216,196,0.32)] hover:shadow-[0_6px_24px_rgba(20,216,196,0.48)] hover:-translate-y-0.5 transition-all"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>{t.nav.book}</span>
            </a>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              className="lg:hidden p-2 -mr-1 text-white hover:text-[#14D8C4] transition-colors cursor-pointer"
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-6 h-6 sm:w-7 sm:h-7" /> : <Menu className="w-6 h-6 sm:w-7 sm:h-7" />}
            </button>
          </div>
        </div>

        {/* End top bar */}
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            data-lenis-prevent
            className="lg:hidden bg-[#041C1D]/98 backdrop-blur-xl border-b border-[#14D8C4]/25 shadow-[0_20px_50px_rgba(0,0,0,0.65)] overflow-y-auto max-h-[calc(100dvh-68px)] px-4 sm:px-6"
          >
            <div className="py-3 pb-4 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLink(e, item.href)}
                  className="text-white/90 hover:text-[#14D8C4] active:bg-white/10 hover:bg-white/5 px-4 py-3 rounded-xl text-base font-medium transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={(e) => handleLink(e, '#contact')}
                className="sm:col-span-2 mt-2 flex items-center justify-center gap-2 bg-gradient-to-r from-[#14D8C4] to-[#0D9488] text-[#041C1D] font-bold px-5 py-3.5 rounded-xl text-base"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>{t.nav.book}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
