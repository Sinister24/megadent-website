import React from 'react';
import { Cookie, Instagram, Mail, MapPin, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCookieConsent } from '../context/CookieConsentContext';

interface FooterProps {
  onNavigate: (target: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { t } = useLanguage();
  const { openSettings } = useCookieConsent();

  const handleLink = (e: React.MouseEvent, target: string) => {
    e.preventDefault();
    onNavigate(target);
  };

  return (
    <footer className="bg-[#031516] text-[#8BB4B2] pt-14 sm:pt-16 pb-32 sm:pb-7 border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-8 sm:gap-10 mb-10 sm:mb-12">
          {/* Brand */}
          <div>
            <a
              href="#top"
              onClick={(e) => handleLink(e, '#top')}
              className="inline-block mb-4"
            >
              <img
                src="/assets/images/logo-wordmark.png"
                alt="MEGADENT"
                className="h-6 w-auto object-contain"
              />
            </a>
            <p className="text-sm leading-relaxed max-w-sm mb-5">{t.footer.desc}</p>
            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/megadent_/"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/12 hover:bg-[#14D8C4] hover:text-[#041C1D] hover:border-[#14D8C4] flex items-center justify-center transition-all hover:-translate-y-0.5"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/355682113025"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/12 hover:bg-[#14D8C4] hover:text-[#041C1D] hover:border-[#14D8C4] flex items-center justify-center transition-all hover:-translate-y-0.5"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="mailto:megadent1klinika@gmail.com"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/12 hover:bg-[#14D8C4] hover:text-[#041C1D] hover:border-[#14D8C4] flex items-center justify-center transition-all hover:-translate-y-0.5"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="https://maps.app.goo.gl/csbtba6xHdYNaVfY6"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/12 hover:bg-[#14D8C4] hover:text-[#041C1D] hover:border-[#14D8C4] flex items-center justify-center transition-all hover:-translate-y-0.5"
                aria-label="Google Maps"
              >
                <MapPin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Services Col */}
          <div>
            <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider mb-5">
              {t.footer.services}
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[t.footer.s1, t.footer.s2, t.footer.s3, t.footer.s4, t.footer.s5].map(
                (label) => (
                  <li key={label}>
                    <a
                      href="#services"
                      onClick={(e) => handleLink(e, '#services')}
                      className="hover:text-[#14D8C4] hover:translate-x-1 inline-block transition-all"
                    >
                      {label}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Clinic Col */}
          <div>
            <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider mb-5">
              {t.footer.clinic}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="#team"
                  onClick={(e) => handleLink(e, '#team')}
                  className="hover:text-[#14D8C4] hover:translate-x-1 inline-block transition-all"
                >
                  {t.footer.c1}
                </a>
              </li>
              <li>
                <a
                  href="#megagen"
                  onClick={(e) => handleLink(e, '#megagen')}
                  className="hover:text-[#14D8C4] hover:translate-x-1 inline-block transition-all"
                >
                  {t.footer.c2}
                </a>
              </li>
              <li>
                <a
                  href="#tourism"
                  onClick={(e) => handleLink(e, '#tourism')}
                  className="hover:text-[#14D8C4] hover:translate-x-1 inline-block transition-all"
                >
                  {t.footer.c3}
                </a>
              </li>
              <li>
                <a
                  href="#reviews"
                  onClick={(e) => handleLink(e, '#reviews')}
                  className="hover:text-[#14D8C4] hover:translate-x-1 inline-block transition-all"
                >
                  {t.footer.c4}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Col */}
          <div>
            <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider mb-5">
              {t.footer.contactTitle}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="https://maps.app.goo.gl/csbtba6xHdYNaVfY6"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#14D8C4] transition-colors"
                >
                  Rr. Ali Demi, Nr. 1004, Tiranë
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/355682113025"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#14D8C4] transition-colors"
                >
                  +355 68 211 3025
                </a>
              </li>
              <li>
                <a
                  href="mailto:megadent1klinika@gmail.com"
                  className="hover:text-[#14D8C4] transition-colors break-all"
                >
                  megadent1klinika@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <span>
            © 2026 Megadent. {t.footer.rights}
          </span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={openSettings}
              className="inline-flex items-center gap-1.5 text-[#8BB4B2] hover:text-[#14D8C4] transition-colors cursor-pointer"
            >
              <Cookie className="w-3.5 h-3.5" />
              <span>{t.cookies.settings}</span>
            </button>
            <span>{t.footer.made}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
