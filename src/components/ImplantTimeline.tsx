import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Clock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const ImplantTimeline: React.FC = () => {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section id="timeline" className="py-16 sm:py-20 lg:py-24 bg-[#F0F9F8]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 bg-[#0D9488]/10 border border-[#0D9488]/20 text-[#0F766E] px-4 sm:px-5 py-2 rounded-full text-xs font-bold uppercase tracking-[0.18em] mb-4 sm:mb-5">
            <Clock className="w-3.5 h-3.5" />
            <span>{t.timeline.badge}</span>
          </div>
          <h2 className="font-display text-[1.7rem] leading-tight sm:text-4xl lg:text-5xl font-extrabold text-[#06292A] tracking-tight mb-4 sm:mb-5">
            {t.timeline.title}
          </h2>
          <p className="text-sm sm:text-lg text-[#456667] max-w-2xl mx-auto leading-relaxed">
            {t.timeline.subtitle}
          </p>
        </motion.div>

        {/* Timeline */}
        <div ref={containerRef} className="relative max-w-4xl mx-auto mt-10 sm:mt-14">
          {/* Track Line */}
          <div className="absolute left-3.5 sm:left-5 md:left-1/2 top-0 bottom-0 w-[3px] bg-[#D5ECEA] md:-translate-x-1/2 rounded-full overflow-hidden">
            <motion.div
              style={{ height: lineHeight }}
              className="w-full bg-gradient-to-b from-[#14D8C4] to-[#06292A] rounded-full"
            />
          </div>

          <div className="space-y-5 sm:space-y-8">
            {t.timeline.phases.map((item, idx) => {
              const isOdd = idx % 2 === 0;
              return (
                <motion.div
                  key={item.phase}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className={`relative flex items-start ${
                    isOdd ? 'md:flex-row-reverse md:text-right' : 'md:flex-row'
                  }`}
                >
                  {/* Node Dot */}
                  <div className="absolute left-3.5 sm:left-5 md:left-1/2 top-6 sm:top-7 -translate-x-1/2 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#14D8C4] border-[3px] sm:border-4 border-[#F0F9F8] shadow-[0_0_20px_rgba(20,216,196,0.5)] z-10" />

                  {/* Card */}
                  <div
                    className={`w-[calc(100%-36px)] ml-9 sm:w-[calc(100%-56px)] sm:ml-14 md:w-[calc(50%-42px)] md:ml-0 bg-white rounded-2xl p-5 sm:p-7 border border-[#D5ECEA] hover:border-[#14D8C4]/45 shadow-[0_4px_24px_rgba(6,41,42,0.04)] hover:shadow-lg transition-all duration-300 ${
                      isOdd ? 'md:mr-[42px]' : 'md:ml-[42px]'
                    }`}
                  >
                    <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#0D9488] mb-2">
                      {item.phase}
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#06292A] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#4A6A6B] leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
