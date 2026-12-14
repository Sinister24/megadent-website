import React from 'react';
import { motion } from 'framer-motion';
import { Award, Cpu, Dna, ShieldCheck, Zap } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const MegagenSection: React.FC = () => {
  const { t } = useLanguage();

  const features = [
    { icon: <Dna className="w-5 h-5" />, title: t.megagen.f1Title, desc: t.megagen.f1Desc },
    { icon: <ShieldCheck className="w-5 h-5" />, title: t.megagen.f2Title, desc: t.megagen.f2Desc },
    { icon: <Zap className="w-5 h-5" />, title: t.megagen.f3Title, desc: t.megagen.f3Desc },
    { icon: <Award className="w-5 h-5" />, title: t.megagen.f4Title, desc: t.megagen.f4Desc },
  ];

  return (
    <section
      id="megagen"
      className="py-16 sm:py-20 lg:py-24 bg-[#06292A] text-white relative overflow-hidden"
    >
      {/* Ambient Aqua Glow */}
      <div className="hidden sm:block absolute -top-32 -right-32 w-[520px] h-[520px] rounded-full bg-[#14D8C4] opacity-10 blur-[180px] pointer-events-none" />

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Features Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.01 }}
            transition={{ duration: 0.35 }}
          >
            <div className="inline-flex items-center gap-2 bg-[#14D8C4]/15 border border-[#14D8C4]/30 text-[#14D8C4] px-4 sm:px-5 py-2 rounded-full text-xs font-bold uppercase tracking-[0.18em] mb-4 sm:mb-5">
              <Cpu className="w-3.5 h-3.5" />
              <span>{t.megagen.badge}</span>
            </div>

            <h2 className="font-display text-[1.7rem] leading-tight sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
              {t.megagen.title}
            </h2>
            <p className="text-[#99C2C0] text-sm sm:text-lg leading-relaxed mb-7 sm:mb-8">
              {t.megagen.desc}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-3.5 sm:gap-4">
              {features.map((f) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.01 }}
                  transition={{ duration: 0.3 }}
                  className="flex gap-3.5 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-white/[0.06] border border-white/12 hover:bg-[#14D8C4]/10 hover:border-[#14D8C4]/35 transition-[border-color,background-color] duration-200"
                >
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#14D8C4]/15 text-[#14D8C4] flex items-center justify-center shrink-0">
                    {f.icon}
                  </div>
                  <div>
                    <h4 className="font-display text-base font-bold text-white mb-1">
                      {f.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#99C2C0] leading-relaxed">{f.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Visual Column — Real Surgical Photo + Futuristic Turquoise HUD */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.01 }}
            transition={{ duration: 0.35 }}
            className="order-first lg:order-last"
          >
            <div className="relative rounded-3xl overflow-hidden border border-[#14D8C4]/30 shadow-[0_25px_70px_rgba(0,0,0,0.45)] aspect-[4/4.5] sm:aspect-[4/5] max-w-[440px] lg:max-w-[480px] mx-auto group">
              <img
                src="/assets/images/clinic/surgical-team.jpg"
                alt="Megadent Surgical Implantology Team"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#041C1D]/90 via-[#041C1D]/20 to-transparent" />

              {/* Animated HUD Ring Badge */}
              <div className="absolute top-5 left-5 flex items-center gap-2.5 bg-[#041C1D]/80 backdrop-blur-md border border-[#14D8C4]/35 px-4 py-2 rounded-full">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#14D8C4] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#14D8C4]" />
                </span>
                <span className="text-xs font-bold tracking-wider uppercase text-white">
                  MegaGen AnyRidge®
                </span>
              </div>

              <div className="absolute bottom-5 left-5 right-5 bg-[#041C1D]/85 backdrop-blur-xl border border-white/15 rounded-2xl p-4 sm:p-5">
                <div className="text-xs font-bold uppercase tracking-widest text-[#14D8C4] mb-1">
                  3D CBCT & XPEED®
                </div>
                <p className="text-sm text-white/90 font-medium">
                  {t.megagen.liveCaption}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
