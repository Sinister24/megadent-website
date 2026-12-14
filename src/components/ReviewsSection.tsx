import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { reviewsData } from '../data/media';

export const ReviewsSection: React.FC = () => {
  const { t } = useLanguage();
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const gap = window.innerWidth >= 640 ? 24 : 16;
    const step = firstCard ? firstCard.getBoundingClientRect().width + gap : 340;
    el.scrollTo({ left: el.scrollLeft + dir * step, behavior: 'smooth' });
  };

  return (
    <section id="reviews" className="py-16 sm:py-20 lg:py-24 bg-white relative overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.01 }}
          transition={{ duration: 0.35 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 bg-[#0D9488]/10 border border-[#0D9488]/20 text-[#0F766E] px-4 sm:px-5 py-2 rounded-full text-xs font-bold uppercase tracking-[0.18em] mb-4 sm:mb-5">
            <Star className="w-3.5 h-3.5 fill-[#0F766E]" />
            <span>{t.reviews.badge}</span>
          </div>
          <h2 className="font-display text-[1.7rem] leading-tight sm:text-4xl lg:text-5xl font-extrabold text-[#06292A] tracking-tight mb-4">
            {t.reviews.title}
          </h2>
          <p className="text-sm sm:text-lg text-[#456667] max-w-2xl mx-auto leading-relaxed">
            {t.reviews.subtitle}
          </p>
        </motion.div>

        {/* Scroll Controls */}
        <div className="flex justify-end gap-2 mt-6 sm:mt-8 mb-4">
          <button
            type="button"
            onClick={() => scrollBy(-1)}
            className="w-11 h-11 rounded-full bg-[#F0F9F8] hover:bg-[#06292A] text-[#06292A] hover:text-white border border-[#D5ECEA] flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Scroll reviews left"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollBy(1)}
            className="w-11 h-11 rounded-full bg-[#F0F9F8] hover:bg-[#06292A] text-[#06292A] hover:text-white border border-[#D5ECEA] flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Scroll reviews right"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Horizontal Reviews Carousel */}
        <div
          ref={scrollRef}
          className="flex gap-4 sm:gap-6 overflow-x-auto pb-5 -mx-4 px-4 sm:mx-0 sm:px-0 snap-x snap-proximity slim-scroll"
        >
          {reviewsData.map((r) => (
            <div
              key={r.id}
              className="min-w-[82vw] max-w-[82vw] sm:min-w-[340px] sm:max-w-[340px] shrink-0 snap-center sm:snap-start bg-[#F0F9F8] rounded-2xl p-5 sm:p-7 border border-[#D5ECEA] hover:border-[#14D8C4] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-0.5 text-[#C9A84C]">
                    {Array.from({ length: r.stars }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#C9A84C]" />
                    ))}
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0D9488] bg-[#14D8C4]/15 px-2.5 py-0.5 rounded-full">
                    {r.treatment}
                  </span>
                </div>
                <p className="text-sm text-[#355455] leading-relaxed italic mb-6">
                  "{r.text}"
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#06292A] text-[#14D8C4] flex items-center justify-center font-display font-bold text-sm">
                  {r.author.charAt(0)}
                </div>
                <div>
                  <h4 className="font-display text-sm font-bold text-[#06292A]">
                    {r.author}
                  </h4>
                  <span className="text-xs text-[#5E8283]">{r.from}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <a
            href="https://maps.app.goo.gl/csbtba6xHdYNaVfY6"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2.5 bg-[#06292A] hover:bg-[#0B3D3E] text-white px-7 py-3.5 rounded-full text-sm font-semibold shadow-lg hover:-translate-y-0.5 transition-all"
          >
            <span>{t.reviews.cta}</span>
            <ExternalLink className="w-4 h-4 text-[#14D8C4]" />
          </a>
        </div>
      </div>
    </section>
  );
};
