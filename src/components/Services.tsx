import React, { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Baby,
  Check,
  Crown,
  Droplets,
  Gem,
  HeartPulse,
  Layers,
  ScanLine,
  ShieldPlus,
  SlidersHorizontal,
  Smile,
  Sparkles,
  Stethoscope,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { servicesData } from '../data/services';
import { useModalLock } from '../hooks/useModalLock';
import { ServiceItem } from '../types';

const iconMap: Record<ServiceItem['iconName'], React.ReactNode> = {
  implants: <ShieldPlus className="w-6 h-6" />,
  allon: <Layers className="w-6 h-6" />,
  veneers: <Gem className="w-6 h-6" />,
  zirconia: <Crown className="w-6 h-6" />,
  surgery: <Stethoscope className="w-6 h-6" />,
  fillings: <Droplets className="w-6 h-6" />,
  whitening: <Sparkles className="w-6 h-6" />,
  prosthetics: <Smile className="w-6 h-6" />,
  orthodontics: <SlidersHorizontal className="w-6 h-6" />,
  radiology: <ScanLine className="w-6 h-6" />,
  endodontics: <HeartPulse className="w-6 h-6" />,
  pediatric: <Baby className="w-6 h-6" />,
};

interface ServicesProps {
  onBookService: () => void;
}

export const Services: React.FC<ServicesProps> = ({ onBookService }) => {
  const { lang, t } = useLanguage();
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);
  const items = servicesData[lang];
  const closeModal = useCallback(() => setActiveService(null), []);
  useModalLock(Boolean(activeService), closeModal);

  return (
    <section id="services" className="py-16 sm:py-20 lg:py-24 bg-[#F0F9F8] relative">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 bg-[#0D9488]/10 border border-[#0D9488]/20 text-[#0F766E] px-4 sm:px-5 py-2 rounded-full text-xs font-bold uppercase tracking-[0.18em] mb-4 sm:mb-5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.services.badge}</span>
          </div>
          <h2 className="font-display text-[1.7rem] leading-tight sm:text-4xl lg:text-5xl font-extrabold text-[#06292A] tracking-tight mb-4 sm:mb-5">
            {t.services.title}
          </h2>
          <p className="text-sm sm:text-lg text-[#456667] max-w-2xl mx-auto leading-relaxed">
            {t.services.subtitle}
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mt-10 sm:mt-14">
          {items.map((service, idx) => (
            <motion.button
              key={service.id}
              type="button"
              onClick={() => setActiveService(service)}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.45, delay: (idx % 3) * 0.06 }}
              whileHover={{ y: -6 }}
              className="group relative text-left bg-white rounded-2xl p-5 sm:p-7 border border-[#D5ECEA] hover:border-[#14D8C4]/50 shadow-[0_4px_24px_rgba(6,41,42,0.04)] hover:shadow-[0_18px_50px_rgba(13,148,136,0.14)] active:scale-[0.99] transition-all duration-300 overflow-hidden cursor-pointer"
            >
              {/* Top Turquoise Accent Bar */}
              <span className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#14D8C4] to-[#0D9488] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />

              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#14D8C4]/15 to-[#0D9488]/10 text-[#0D9488] group-hover:from-[#14D8C4] group-hover:to-[#0D9488] group-hover:text-white flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-105">
                {iconMap[service.iconName]}
              </div>

              <h3 className="font-display text-lg font-bold text-[#06292A] mb-2.5">
                {service.title}
              </h3>
              <p className="text-sm text-[#4A6A6B] leading-relaxed mb-4">
                {service.desc}
              </p>

              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D9488] group-hover:text-[#06292A] group-hover:gap-2.5 transition-all">
                <span>{t.services.more}</span>
                <ArrowRight className="w-4 h-4" />
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {activeService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-50 bg-[#041C1D]/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-5"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="relative bg-white rounded-3xl max-w-xl w-full max-h-[88dvh] overflow-y-auto p-6 sm:p-10 shadow-2xl border border-[#D5ECEA]"
            >
              <button
                type="button"
                onClick={closeModal}
                className="sticky sm:absolute top-0 sm:top-5 right-0 sm:right-5 ml-auto w-10 h-10 rounded-full bg-[#F0F9F8] hover:bg-[#06292A] text-[#06292A] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-[#14D8C4] to-[#0D9488] text-white flex items-center justify-center mb-4 sm:mb-5 -mt-6 sm:mt-0 shadow-lg">
                {iconMap[activeService.iconName]}
              </div>

              <h3 className="font-display text-xl sm:text-3xl font-extrabold text-[#06292A] mb-3 pr-8 sm:pr-0">
                {activeService.title}
              </h3>
              <p className="text-[#456667] leading-relaxed mb-6">{activeService.detail}</p>

              <ul className="space-y-3 mb-8">
                {activeService.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3 text-sm sm:text-base text-[#0D2B2C]">
                    <span className="w-5 h-5 rounded-full bg-[#14D8C4]/20 text-[#0D9488] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => {
                  setActiveService(null);
                  onBookService();
                }}
                className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#14D8C4] to-[#0D9488] text-[#041C1D] font-bold text-sm sm:text-base shadow-lg hover:shadow-xl transition-all cursor-pointer"
              >
                {t.hero.cta}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
