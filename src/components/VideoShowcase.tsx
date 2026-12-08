import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Film, Maximize2, Volume2, VolumeX, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { videoReels } from '../data/media';
import { useModalLock } from '../hooks/useModalLock';
import { VideoReel } from '../types';

const ReelCard: React.FC<{
  reel: VideoReel;
  index: number;
  onExpand: (reel: VideoReel) => void;
}> = ({ reel, index, onExpand }) => {
  const { lang, t } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            vid.play().catch(() => {});
          } else {
            vid.pause();
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(vid);
    return () => observer.disconnect();
  }, []);

  const toggleSound = (e: React.MouseEvent) => {
    e.stopPropagation();
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setMuted(vid.muted);
    if (vid.paused) vid.play().catch(() => {});
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.08 }}
      whileHover={{ y: -6 }}
      onClick={() => onExpand(reel)}
      className="group relative w-[78vw] max-w-[300px] shrink-0 snap-center sm:w-auto sm:max-w-none rounded-3xl overflow-hidden bg-[#041C1D] border border-[#D5ECEA] hover:border-[#14D8C4] shadow-[0_12px_40px_rgba(6,41,42,0.12)] hover:shadow-[0_22px_55px_rgba(13,148,136,0.25)] aspect-[9/15] cursor-pointer transition-all duration-300"
    >
      <video
        ref={videoRef}
        src={reel.src}
        muted
        loop
        playsInline
        preload="metadata"
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#031718]/95 via-[#031718]/20 to-[#031718]/30 pointer-events-none" />

      {/* Top Controls */}
      <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 z-10">
        <span className="px-3 py-1 rounded-full bg-[#041C1D]/75 backdrop-blur-md border border-[#14D8C4]/35 text-[#14D8C4] text-[11px] font-bold uppercase tracking-wider">
          {reel.category[lang]}
        </span>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggleSound}
            className="w-10 h-10 sm:w-8 sm:h-8 rounded-full bg-[#041C1D]/80 backdrop-blur-md border border-white/20 text-white hover:bg-[#14D8C4] hover:text-[#041C1D] flex items-center justify-center transition-colors cursor-pointer"
            title={t.videos.tapSound}
            aria-label={t.videos.tapSound}
          >
            {muted ? <VolumeX className="w-4 h-4 sm:w-3.5 sm:h-3.5" /> : <Volume2 className="w-4 h-4 sm:w-3.5 sm:h-3.5" />}
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onExpand(reel);
            }}
            className="w-10 h-10 sm:w-8 sm:h-8 rounded-full bg-[#041C1D]/80 backdrop-blur-md border border-white/20 text-white hover:bg-[#14D8C4] hover:text-[#041C1D] flex items-center justify-center transition-colors cursor-pointer"
            title={t.videos.watchFull}
            aria-label={t.videos.watchFull}
          >
            <Maximize2 className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
          </button>
        </div>
      </div>

      {/* Bottom Caption */}
      <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
        <h3 className="font-display text-lg font-bold text-white mb-1">
          {reel.title[lang]}
        </h3>
        <p className="text-xs text-white/80 leading-relaxed line-clamp-2">
          {reel.caption[lang]}
        </p>
      </div>
    </motion.div>
  );
};

export const VideoShowcase: React.FC = () => {
  const { lang, t } = useLanguage();
  const [modalReel, setModalReel] = useState<VideoReel | null>(null);
  const closeModal = useCallback(() => setModalReel(null), []);
  useModalLock(Boolean(modalReel), closeModal);

  return (
    <section id="videos" className="py-16 sm:py-20 lg:py-24 bg-white relative">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 bg-[#0D9488]/10 border border-[#0D9488]/20 text-[#0F766E] px-4 sm:px-5 py-2 rounded-full text-xs font-bold uppercase tracking-[0.18em] mb-4 sm:mb-5">
            <Film className="w-3.5 h-3.5" />
            <span>{t.videos.badge}</span>
          </div>
          <h2 className="font-display text-[1.7rem] leading-tight sm:text-4xl lg:text-5xl font-extrabold text-[#06292A] tracking-tight mb-4">
            {t.videos.title}
          </h2>
          <p className="text-sm sm:text-lg text-[#456667] max-w-2xl mx-auto leading-relaxed">
            {t.videos.subtitle}
          </p>
        </motion.div>

        {/* 6 Video Reels (Horizontal Snap Carousel on Mobile, Grid on Tablet/Desktop) */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-6 mt-10 sm:mt-14 slim-scroll">
          {videoReels.map((reel, idx) => (
            <ReelCard
              key={reel.id}
              reel={reel}
              index={idx}
              onExpand={(r) => setModalReel(r)}
            />
          ))}
        </div>
      </div>

      {/* Fullscreen Video Lightbox */}
      <AnimatePresence>
        {modalReel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-50 bg-[#031718]/92 backdrop-blur-lg flex items-center justify-center p-3 sm:p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="relative max-w-md w-full max-h-[90dvh] flex flex-col bg-[#06292A] rounded-3xl overflow-hidden border border-[#14D8C4]/35 shadow-2xl"
            >
              <button
                type="button"
                onClick={closeModal}
                className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-[#041C1D]/85 text-white hover:bg-[#14D8C4] hover:text-[#041C1D] flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close video"
              >
                <X className="w-5 h-5" />
              </button>

              <video
                src={modalReel.src}
                controls
                autoPlay
                playsInline
                className="w-full max-h-[65dvh] sm:max-h-[75vh] object-contain bg-black shrink-0"
              />
              <div className="p-4 sm:p-5 overflow-y-auto">
                <div className="text-xs font-bold uppercase tracking-widest text-[#14D8C4] mb-1">
                  {modalReel.category[lang]}
                </div>
                <h3 className="font-display text-lg font-bold text-white">
                  {modalReel.title[lang]}
                </h3>
                <p className="text-sm text-[#99C2C0] mt-1">{modalReel.caption[lang]}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
