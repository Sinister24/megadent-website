import React, { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, Expand, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { clinicPhotos } from '../data/media';
import { useModalLock } from '../hooks/useModalLock';
import { ClinicPhoto } from '../types';

export const ClinicGallery: React.FC = () => {
  const { lang, t } = useLanguage();
  const [selectedPhoto, setSelectedPhoto] = useState<ClinicPhoto | null>(null);
  const closeModal = useCallback(() => setSelectedPhoto(null), []);
  useModalLock(Boolean(selectedPhoto), closeModal);

  return (
    <section id="gallery" className="py-16 sm:py-20 lg:py-24 bg-[#F0F9F8] relative">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 bg-[#0D9488]/10 border border-[#0D9488]/20 text-[#0F766E] px-4 sm:px-5 py-2 rounded-full text-xs font-bold uppercase tracking-[0.18em] mb-4 sm:mb-5">
            <Camera className="w-3.5 h-3.5" />
            <span>{t.gallery.badge}</span>
          </div>
          <h2 className="font-display text-[1.7rem] leading-tight sm:text-4xl lg:text-5xl font-extrabold text-[#06292A] tracking-tight mb-4">
            {t.gallery.title}
          </h2>
          <p className="text-sm sm:text-lg text-[#456667] max-w-2xl mx-auto leading-relaxed">
            {t.gallery.subtitle}
          </p>
        </motion.div>

        {/* Editorial Gallery (Horizontal Snap Carousel on Mobile, Grid on Tablet/Desktop) */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-6 mt-10 sm:mt-14 slim-scroll">
          {clinicPhotos.map((photo, idx) => (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => setSelectedPhoto(photo)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.45, delay: (idx % 3) * 0.06 }}
              whileHover={{ y: -6 }}
              className="group relative flex flex-col w-[80vw] max-w-[320px] shrink-0 snap-center sm:w-auto sm:max-w-none text-left rounded-3xl overflow-hidden bg-white border border-[#D5ECEA] hover:border-[#14D8C4] shadow-[0_8px_30px_rgba(6,41,42,0.06)] hover:shadow-[0_20px_50px_rgba(13,148,136,0.2)] cursor-pointer transition-all duration-300"
            >
              <div className="relative overflow-hidden aspect-[4/4.2] w-full bg-[#06292A]">
                <img
                  src={photo.src}
                  alt={photo.title[lang]}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-[#041C1D]/75 backdrop-blur-md border border-[#14D8C4]/35 text-[#14D8C4] text-[11px] font-bold uppercase tracking-wider">
                    {photo.category[lang]}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[#041C1D]/75 backdrop-blur-md border border-white/20 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Expand className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>

              <div className="p-5 sm:p-6 bg-white flex-1">
                <h3 className="font-display text-lg font-bold text-[#06292A] mb-1">
                  {photo.title[lang]}
                </h3>
                <p className="text-xs sm:text-sm text-[#4A6A6B]">{photo.subtitle[lang]}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-50 bg-[#031718]/92 backdrop-blur-lg flex items-center justify-center p-3 sm:p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.93 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="relative max-w-2xl w-full max-h-[90dvh] flex flex-col bg-[#06292A] rounded-3xl overflow-hidden border border-[#14D8C4]/30 shadow-2xl"
            >
              <button
                type="button"
                onClick={closeModal}
                className="absolute top-3.5 right-3.5 z-10 w-10 h-10 rounded-full bg-[#041C1D]/85 text-white hover:bg-[#14D8C4] hover:text-[#041C1D] flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close photo"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.title[lang]}
                className="w-full max-h-[65dvh] sm:max-h-[75vh] object-contain bg-[#031718] shrink-0"
              />
              <div className="p-4 sm:p-6 overflow-y-auto">
                <span className="text-xs font-bold uppercase tracking-widest text-[#14D8C4]">
                  {selectedPhoto.category[lang]}
                </span>
                <h3 className="font-display text-xl font-bold text-white mt-1">
                  {selectedPhoto.title[lang]}
                </h3>
                <p className="text-sm text-[#99C2C0] mt-1">{selectedPhoto.subtitle[lang]}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
