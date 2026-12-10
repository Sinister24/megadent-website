import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Cookie } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCookieConsent } from '../context/CookieConsentContext';

export const CookieBanner: React.FC = () => {
  const { t } = useLanguage();
  const { bannerOpen, acceptAll, acceptEssential } = useCookieConsent();

  return (
    <AnimatePresence>
      {bannerOpen && (
        <motion.aside
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.25 }}
          aria-label={t.cookies.title}
          className="fixed bottom-4 left-4 right-20 sm:right-auto sm:bottom-6 sm:left-6 sm:max-w-[390px] z-40 bg-[#041C1D]/95 backdrop-blur-xl border border-[#14D8C4]/35 rounded-2xl p-4 sm:p-5 shadow-[0_18px_50px_rgba(0,0,0,0.55)] text-white"
        >
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#14D8C4]/15 border border-[#14D8C4]/30 text-[#14D8C4] flex items-center justify-center shrink-0 mt-0.5">
              <Cookie className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="font-display text-sm font-bold text-white mb-1">
                {t.cookies.title}
              </h3>
              <p className="text-xs text-[#99C2C0] leading-relaxed mb-3.5">
                {t.cookies.desc}
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={acceptAll}
                  className="px-3.5 py-2 rounded-full bg-gradient-to-r from-[#14D8C4] to-[#0D9488] text-[#041C1D] font-bold text-xs shadow-[0_4px_14px_rgba(20,216,196,0.3)] hover:brightness-105 transition-all cursor-pointer"
                >
                  {t.cookies.acceptAll}
                </button>
                <button
                  type="button"
                  onClick={acceptEssential}
                  className="px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white/90 font-semibold text-xs transition-all cursor-pointer"
                >
                  {t.cookies.essentialOnly}
                </button>
              </div>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};
