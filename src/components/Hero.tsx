import React from 'react';
import { motion } from 'framer-motion';
import { CalendarCheck, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface HeroProps {
  onNavigate: (target: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const { t } = useLanguage();

  return (
    <section
      id="top"
      className="relative lg:min-h-[100svh] flex items-center bg-gradient-to-b from-[#031E1F] via-[#063839] to-[#084443] lg:bg-[#031718] pt-20 pb-12 sm:pt-24 sm:pb-14 lg:pt-28 lg:pb-14 xl:pt-32 xl:pb-20 overflow-hidden"
    >
      {/* Desktop Full-Bleed Background Clinic Reception Image */}
      <div className="hidden lg:block absolute inset-0 pointer-events-none">
        <img
          src="/assets/images/clinic/hero-reception.jpg?v=5"
          alt="Klinika Dentare Megadent — Reception"
          className="w-full h-full object-cover object-center"
        />
        {/* Subtle overall contrast scrim for right side */}
        <div className="absolute inset-0 bg-[#041C1D]/10" />

        {/* Desktop Vector-Sharp Diagonal Greenish-Turquoise Tinted Area */}
        <div
          style={{ clipPath: 'polygon(0 0, 64% 0, 55% 100%, 0 100%)' }}
          className="absolute inset-0 bg-gradient-to-br from-[#031E1F]/76 via-[#063B3B]/68 to-[#0E5E59]/58"
        />
        <div
          style={{ clipPath: 'polygon(63.88% 0, 64.05% 0, 55.05% 100%, 54.88% 100%)' }}
          className="absolute inset-0 bg-[#14D8C4]/55"
        />

        {/* Soft Ambient Turquoise Glow inside tinted side */}
        <motion.div
          animate={{ x: [0, 20, 0], y: [0, -18, 0], scale: [1, 1.06, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-32 -left-24 w-[480px] h-[480px] rounded-full bg-[#14D8C4] opacity-20 blur-[130px]"
        />
      </div>

      <div className="relative z-10 w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Mobile & Tablet Portrait Compact Clinic Reception Crop */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="lg:hidden relative mb-5 md:mb-7 rounded-2xl overflow-hidden border border-[#14D8C4]/35 shadow-[0_16px_40px_rgba(0,0,0,0.4)] max-w-[520px] md:max-w-[640px] mx-auto aspect-[16/9]"
        >
          <img
            src="/assets/images/clinic/hero-reception-mobile.jpg"
            alt="Klinika Dentare Megadent — Reception"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#031718]/35 via-transparent to-transparent pointer-events-none" />
        </motion.div>

        <div className="max-w-[600px] lg:max-w-[500px] xl:max-w-[600px] text-center lg:text-left mx-auto lg:mx-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 bg-[#14D8C4]/15 border border-[#14D8C4]/35 text-[#14D8C4] px-4 py-1.5 sm:py-2 rounded-full font-display text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase mb-4 sm:mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[#14D8C4] shadow-[0_0_12px_#14D8C4]" />
            <span>{t.hero.tagline}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-[2rem] sm:text-5xl lg:text-[3.1rem] xl:text-[4.15rem] font-extrabold text-white tracking-tight leading-[1.08] mb-3.5 sm:mb-5 xl:mb-6"
          >
            {t.hero.titleStart}
            <span className="bg-gradient-to-r from-white via-[#14D8C4] to-[#6EE7B7] bg-clip-text text-transparent">
              {t.hero.titleHighlight}
            </span>
            {t.hero.titleEnd}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-sm sm:text-lg text-white/85 max-w-[540px] mx-auto lg:mx-0 leading-relaxed mb-6 sm:mb-9"
          >
            {t.hero.desc}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-3.5"
          >
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#contact');
              }}
              className="w-full sm:w-auto justify-center inline-flex items-center gap-2.5 bg-gradient-to-r from-[#14D8C4] to-[#0D9488] text-[#041C1D] font-bold px-7 py-3.5 rounded-full text-sm sm:text-base shadow-[0_8px_30px_rgba(20,216,196,0.38)] hover:shadow-[0_12px_40px_rgba(20,216,196,0.55)] hover:-translate-y-0.5 transition-all"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>{t.hero.cta}</span>
            </a>
            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#services');
              }}
              className="w-full sm:w-auto justify-center inline-flex items-center gap-2.5 bg-white/10 hover:bg-white/15 text-white border border-white/30 hover:border-[#14D8C4] px-7 py-3.5 rounded-full text-sm sm:text-base font-semibold hover:-translate-y-0.5 transition-all backdrop-blur-sm"
            >
              <Sparkles className="w-4 h-4 text-[#14D8C4]" />
              <span>{t.hero.cta2}</span>
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.42 }}
            className="grid grid-cols-3 gap-3 sm:flex sm:flex-wrap sm:items-center sm:justify-center lg:justify-start sm:gap-10 mt-6 pt-5 sm:mt-10 sm:pt-7 lg:mt-8 lg:pt-6 xl:mt-12 xl:pt-8 border-t border-white/15"
          >
            <div>
              <div className="font-display text-2xl sm:text-4xl font-extrabold text-white leading-none">
                15<span className="text-[#14D8C4]">+</span>
              </div>
              <div className="text-[10px] sm:text-xs text-[#B2DFDB] mt-1.5 uppercase tracking-wider font-semibold">
                {t.hero.stat1}
              </div>
            </div>
            <div>
              <div className="font-display text-2xl sm:text-4xl font-extrabold text-white leading-none">
                10K<span className="text-[#14D8C4]">+</span>
              </div>
              <div className="text-[10px] sm:text-xs text-[#B2DFDB] mt-1.5 uppercase tracking-wider font-semibold">
                {t.hero.stat2}
              </div>
            </div>
            <div>
              <div className="font-display text-2xl sm:text-4xl font-extrabold text-white leading-none">
                6
              </div>
              <div className="text-[10px] sm:text-xs text-[#B2DFDB] mt-1.5 uppercase tracking-wider font-semibold">
                {t.hero.stat3}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
