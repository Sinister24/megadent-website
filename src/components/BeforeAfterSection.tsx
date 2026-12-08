import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Clock, MoveHorizontal, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { beforeAfterCases } from '../data/media';

export const BeforeAfterSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef<{
    active: boolean;
    lockedAxis: 'horizontal' | null;
    startX: number;
    startY: number;
    moved: boolean;
  }>({ active: false, lockedAxis: null, startX: 0, startY: 0, moved: false });

  const activeCase = beforeAfterCases[activeIndex];

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    setSliderPos(pct);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>, immediateLock = false) => {
    if (immediateLock) {
      e.stopPropagation();
      e.currentTarget.setPointerCapture(e.pointerId);
      dragStateRef.current = {
        active: true,
        lockedAxis: 'horizontal',
        startX: e.clientX,
        startY: e.clientY,
        moved: false,
      };
      updateFromClientX(e.clientX);
      return;
    }

    // For mouse, lock immediately; for touch outside handle, wait for swipe direction
    const isMouse = e.pointerType === 'mouse';
    if (isMouse) {
      e.currentTarget.setPointerCapture(e.pointerId);
      updateFromClientX(e.clientX);
    }
    dragStateRef.current = {
      active: true,
      lockedAxis: isMouse ? 'horizontal' : null,
      startX: e.clientX,
      startY: e.clientY,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragStateRef.current;
    if (!state.active) return;

    const dx = Math.abs(e.clientX - state.startX);
    const dy = Math.abs(e.clientY - state.startY);

    if (state.lockedAxis === null) {
      if (dx < 6 && dy < 6) return;
      if (dy > dx) {
        // Vertical page scroll — let browser scroll naturally
        state.active = false;
        return;
      }
      state.lockedAxis = 'horizontal';
      state.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    } else if (dx > 4) {
      state.moved = true;
    }

    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragStateRef.current;
    if (state.active && !state.moved && state.lockedAxis === null) {
      // Quick tap anywhere on image jumps divider there
      updateFromClientX(e.clientX);
    }
    dragStateRef.current = {
      active: false,
      lockedAxis: null,
      startX: 0,
      startY: 0,
      moved: false,
    };
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSliderPos((p) => Math.max(0, p - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSliderPos((p) => Math.min(100, p + 5));
    }
  };

  const goTo = (nextIdx: number) => {
    setActiveIndex((nextIdx + beforeAfterCases.length) % beforeAfterCases.length);
    setSliderPos(50);
  };

  return (
    <section
      id="beforeafter"
      className="py-16 sm:py-20 lg:py-24 bg-[#06292A] text-white relative overflow-hidden"
    >
      <div className="absolute bottom-0 left-1/4 w-[320px] h-[320px] sm:w-[480px] sm:h-[480px] rounded-full bg-[#14D8C4] opacity-10 blur-[140px] sm:blur-[170px] pointer-events-none" />

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 bg-[#14D8C4]/15 border border-[#14D8C4]/30 text-[#14D8C4] px-4 sm:px-5 py-2 rounded-full text-xs font-bold uppercase tracking-[0.18em] mb-4 sm:mb-5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.ba.badge}</span>
          </div>
          <h2 className="font-display text-[1.7rem] leading-tight sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            {t.ba.title}
          </h2>
          <p className="text-sm sm:text-lg text-[#99C2C0] max-w-2xl mx-auto leading-relaxed">
            {t.ba.subtitle}
          </p>
        </motion.div>

        {/* Case Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mt-8 sm:mt-10">
          {beforeAfterCases.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => goTo(idx)}
                className={`px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                  isActive
                    ? 'bg-gradient-to-r from-[#14D8C4] to-[#0D9488] text-[#041C1D] border-transparent shadow-[0_6px_25px_rgba(20,216,196,0.35)]'
                    : 'bg-white/5 text-white/80 border-white/15 hover:bg-white/10 hover:border-[#14D8C4]/40'
                }`}
              >
                {item.title[lang]}
              </button>
            );
          })}
        </div>

        {/* Main Split Comparison Layout */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-6 sm:gap-10 items-center max-w-5xl mx-auto">
          {/* Interactive Drag Comparison Slider */}
          <div className="flex flex-col items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCase.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                ref={containerRef}
                role="slider"
                tabIndex={0}
                aria-label={`${activeCase.title[lang]} comparison slider`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(sliderPos)}
                onKeyDown={handleKeyDown}
                onPointerDown={(e) => handlePointerDown(e, false)}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className={`relative w-full overflow-hidden rounded-2xl sm:rounded-3xl border-2 border-[#14D8C4]/35 bg-[#041C1D] shadow-[0_25px_70px_rgba(0,0,0,0.45)] select-none touch-pan-y cursor-ew-resize focus:outline-none focus:ring-2 focus:ring-[#14D8C4] ${
                  activeCase.aspectRatio === '16/9'
                    ? 'max-w-[640px] aspect-[16/9]'
                    : activeCase.aspectRatio === '5/9'
                      ? 'max-w-[300px] sm:max-w-[340px] aspect-[5/9]'
                      : 'max-w-[400px] sm:max-w-[440px] aspect-[4/5]'
                }`}
              >
                {/* AFTER image (bottom layer) */}
                <img
                  src={activeCase.afterImg}
                  alt={`${activeCase.title[lang]} - ${t.ba.after}`}
                  draggable={false}
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />

                {/* BEFORE image (top clipped layer) */}
                <img
                  src={activeCase.beforeImg}
                  alt={`${activeCase.title[lang]} - ${t.ba.before}`}
                  draggable={false}
                  style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />

                {/* Corner Labels */}
                <span className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10 bg-[#041C1D]/80 backdrop-blur-md border border-white/20 text-white text-[10px] sm:text-[11px] font-bold uppercase tracking-widest px-2.5 sm:px-3 py-1 rounded-full pointer-events-none">
                  {t.ba.before}
                </span>
                <span className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 bg-[#14D8C4]/90 backdrop-blur-md text-[#041C1D] text-[10px] sm:text-[11px] font-extrabold uppercase tracking-widest px-2.5 sm:px-3 py-1 rounded-full pointer-events-none">
                  {t.ba.after}
                </span>

                {/* Drag Handle Line & Knob */}
                <div
                  style={{ left: `${sliderPos}%` }}
                  onPointerDown={(e) => handlePointerDown(e, true)}
                  className="absolute top-0 bottom-0 w-10 -translate-x-1/2 z-20 touch-none flex items-center justify-center"
                >
                  <div className="w-[3px] h-full bg-[#14D8C4] shadow-[0_0_20px_rgba(20,216,196,0.8)] pointer-events-none" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#14D8C4] text-[#041C1D] flex items-center justify-center shadow-[0_0_25px_rgba(20,216,196,0.75)] border-2 border-white pointer-events-none">
                    <MoveHorizontal className="w-5 h-5" />
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <p className="mt-3.5 sm:mt-4 text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#99C2C0] font-semibold">
              {t.ba.dragHint}
            </p>
          </div>

          {/* Case Details & Controls */}
          <div className="bg-white/[0.06] border border-white/12 rounded-2xl sm:rounded-3xl p-5 sm:p-8 backdrop-blur-md">
            <div className="flex items-center justify-between gap-4 mb-4 sm:mb-5">
              <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#14D8C4]/15 border border-[#14D8C4]/30 text-[#14D8C4] text-xs font-bold uppercase tracking-wider">
                {activeCase.tag[lang]}
              </span>
              <span className="text-xs font-semibold text-[#99C2C0]">
                0{activeIndex + 1} / 0{beforeAfterCases.length}
              </span>
            </div>

            <h3 className="font-display text-xl sm:text-3xl font-extrabold text-white mb-3 sm:mb-4">
              {activeCase.title[lang]}
            </h3>
            <p className="text-[#B6D8D6] text-sm sm:text-base leading-relaxed mb-5 sm:mb-6">
              {activeCase.description[lang]}
            </p>

            <div className="flex items-center gap-2.5 text-sm font-medium text-white/90 bg-white/5 border border-white/10 rounded-xl px-4 py-3 mb-6 sm:mb-7">
              <Clock className="w-4 h-4 text-[#14D8C4] shrink-0" />
              <span>{activeCase.duration[lang]}</span>
            </div>

            {/* Prev / Dots / Next */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {beforeAfterCases.map((c, idx) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => goTo(idx)}
                    aria-label={c.title[lang]}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      idx === activeIndex
                        ? 'w-8 bg-[#14D8C4] shadow-[0_0_12px_rgba(20,216,196,0.6)]'
                        : 'w-2.5 bg-white/25 hover:bg-white/50'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => goTo(activeIndex - 1)}
                  className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#14D8C4] text-white hover:text-[#041C1D] border border-white/15 flex items-center justify-center transition-all cursor-pointer"
                  aria-label="Previous case"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => goTo(activeIndex + 1)}
                  className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#14D8C4] text-white hover:text-[#041C1D] border border-white/15 flex items-center justify-center transition-all cursor-pointer"
                  aria-label="Next case"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
