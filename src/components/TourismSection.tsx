import React from 'react';
import { motion } from 'framer-motion';
import {
  BadgeEuro,
  Building2,
  Languages,
  Plane,
  PlaneLanding,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const TourismSection: React.FC = () => {
  const { t } = useLanguage();

  const icons = [
    <PlaneLanding className="w-7 h-7" />,
    <Building2 className="w-7 h-7" />,
    <Stethoscope className="w-7 h-7" />,
    <Languages className="w-7 h-7" />,
    <BadgeEuro className="w-7 h-7" />,
    <ShieldCheck className="w-7 h-7" />,
  ];

  return (
    <section id="tourism" className="py-16 sm:py-20 lg:py-24 bg-[#F0F9F8]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.01 }}
          transition={{ duration: 0.35 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 bg-[#0D9488]/10 border border-[#0D9488]/20 text-[#0F766E] px-4 sm:px-5 py-2 rounded-full text-xs font-bold uppercase tracking-[0.18em] mb-4 sm:mb-5">
            <Plane className="w-3.5 h-3.5" />
            <span>{t.tourism.badge}</span>
          </div>
          <h2 className="font-display text-[1.7rem] leading-tight sm:text-4xl lg:text-5xl font-extrabold text-[#06292A] tracking-tight mb-4">
            {t.tourism.title}
          </h2>
          <p className="text-sm sm:text-lg text-[#456667] max-w-2xl mx-auto leading-relaxed">
            {t.tourism.subtitle}
          </p>
        </motion.div>

        {/* Featured Lifestyle Banner with Real Photos */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.01 }}
          transition={{ duration: 0.35 }}
          className="mt-10 sm:mt-12 rounded-3xl overflow-hidden bg-gradient-to-r from-[#041C1D] via-[#073335] to-[#0C4D4F] border border-[#14D8C4]/25 shadow-xl grid grid-cols-1 md:grid-cols-[1.15fr_1fr] items-center"
        >
          <div className="p-6 sm:p-8 lg:p-12 text-white">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#14D8C4]/15 border border-[#14D8C4]/35 text-[#14D8C4] text-xs font-bold uppercase tracking-widest mb-4">
              Tirana · Albania
            </span>
            <h3 className="font-display text-xl sm:text-2xl lg:text-3xl font-extrabold mb-3">
              {t.tourism.bannerTitle}
            </h3>
            <p className="text-sm sm:text-base text-[#B6D8D6] leading-relaxed">
              {t.tourism.bannerDesc}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:gap-3 p-4 pt-0 sm:p-6 sm:pt-0 md:pt-6">
            <div className="rounded-2xl overflow-hidden aspect-square border border-white/15 shadow-lg">
              <img
                src="/assets/images/clinic/one-day-smile.jpg"
                alt="One Day Smile at Megadent"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="rounded-2xl overflow-hidden aspect-square border border-white/15 shadow-lg">
              <img
                src="/assets/images/clinic/patient-mirror.jpg"
                alt="Happy Patient at Megadent"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </motion.div>

        {/* 6 Tourism Benefit Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 mt-8 sm:mt-10">
          {t.tourism.cards.map((card, idx) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.01 }}
              transition={{ duration: 0.3 }}
              whileHover={{ y: -6 }}
              className="group bg-white rounded-2xl p-6 sm:p-8 text-center border border-[#D5ECEA] hover:border-[#14D8C4] shadow-[0_4px_24px_rgba(6,41,42,0.04)] hover:shadow-[0_18px_50px_rgba(13,148,136,0.14)] transition-[border-color,box-shadow] duration-200"
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#06292A] to-[#0C4244] group-hover:from-[#14D8C4] group-hover:to-[#0D9488] text-[#14D8C4] group-hover:text-[#041C1D] flex items-center justify-center mx-auto mb-5 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 shadow-md">
                {icons[idx]}
              </div>
              <h3 className="font-display text-lg font-bold text-[#06292A] mb-2.5">
                {card.title}
              </h3>
              <p className="text-sm text-[#4A6A6B] leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
