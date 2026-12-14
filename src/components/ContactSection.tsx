import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  AlertCircle,
  CheckCircle2,
  Instagram,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCookieConsent } from '../context/CookieConsentContext';

export const ContactSection: React.FC = () => {
  const { t } = useLanguage();
  const { consent, acceptAll } = useCookieConsent();
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [mapLoadedManually, setMapLoadedManually] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'sending') return;

    const form = e.currentTarget;
    const data = new FormData(form);
    const fname = String(data.get('fname') || '').trim();
    const lname = String(data.get('lname') || '').trim();
    const email = String(data.get('email') || '').trim();
    const phone = String(data.get('phone') || '').trim();
    const serviceVal = String(data.get('service') || '');
    const serviceLabel =
      t.contact.serviceOptions.find((opt) => opt.value === serviceVal)?.label || serviceVal;
    const message = String(data.get('message') || '').trim();
    const honey = String(data.get('_honey') || '');

    setStatus('sending');

    try {
      const requestPromise = fetch('https://formsubmit.co/ajax/megadent1klinika@gmail.com', {
        method: 'POST',
        keepalive: true,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          Emri: `${fname} ${lname}`.trim(),
          Email: email,
          Telefon: phone || '-',
          Sherbimi: serviceLabel || '-',
          Mesazhi: message || '-',
          _replyto: email,
          _subject: `Megadent Website — ${fname} ${lname}`.trim(),
          _template: 'table',
          _captcha: 'false',
          _honey: honey,
        }),
      }).then(async (response) => {
        const result = await response.json().catch(() => null);
        if (!response.ok || (result && result.success === false)) {
          throw new Error('Submission failed');
        }
        return 'ok' as const;
      });

      // Prevent unhandled rejection if background keepalive finishes after UI advances
      requestPromise.catch(() => {});

      // Cap UI wait at 500ms while keepalive finishes SMTP delivery in the background
      await Promise.race([
        requestPromise,
        new Promise<'optimistic'>((resolve) => setTimeout(() => resolve('optimistic'), 500)),
      ]);

      // Celebratory turquoise + gold confetti burst
      confetti({
        particleCount: 75,
        spread: 70,
        origin: { y: 0.7 },
        colors: ['#14D8C4', '#0D9488', '#C9A84C', '#FFFFFF'],
      });

      form.reset();
      setStatus('sent');
      setTimeout(() => setStatus('idle'), 6000);
    } catch {
      setStatus('error');
    }
  };

  const contactItems = [
    {
      icon: <MapPin className="w-5 h-5" />,
      title: t.contact.address,
      value: 'Rruga Ali Demi, Nr. 1004, Tiranë, Shqipëri',
      href: 'https://maps.app.goo.gl/csbtba6xHdYNaVfY6',
      external: true,
    },
    {
      icon: <MessageCircle className="w-5 h-5" />,
      title: 'WhatsApp',
      value: '+355 68 211 3025',
      href: 'https://wa.me/355682113025',
      external: true,
    },
    {
      icon: <Mail className="w-5 h-5" />,
      title: 'Email',
      value: 'megadent1klinika@gmail.com',
      href: 'mailto:megadent1klinika@gmail.com',
      external: false,
    },
    {
      icon: <Instagram className="w-5 h-5" />,
      title: 'Instagram',
      value: '@megadent_',
      href: 'https://www.instagram.com/megadent_/',
      external: true,
    },
  ];

  return (
    <section
      id="contact"
      className="py-16 sm:py-20 lg:py-24 bg-[#06292A] text-white relative overflow-hidden"
    >
      <div className="hidden sm:block absolute -top-24 -left-24 w-[440px] h-[440px] rounded-full bg-[#14D8C4] opacity-10 blur-[170px] pointer-events-none" />

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.01 }}
          transition={{ duration: 0.35 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 bg-[#14D8C4]/15 border border-[#14D8C4]/30 text-[#14D8C4] px-4 sm:px-5 py-2 rounded-full text-xs font-bold uppercase tracking-[0.18em] mb-4 sm:mb-5">
            <Send className="w-3.5 h-3.5" />
            <span>{t.contact.badge}</span>
          </div>
          <h2 className="font-display text-[1.7rem] leading-tight sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            {t.contact.title}
          </h2>
          <p className="text-sm sm:text-lg text-[#99C2C0] max-w-2xl mx-auto leading-relaxed">
            {t.contact.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 mt-10 sm:mt-14 items-start">
          {/* Left Column — Contact Cards, Hours, Google Map */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.01 }}
            transition={{ duration: 0.35 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-3.5 sm:gap-4 mb-6 sm:mb-8">
              {contactItems.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noreferrer' : undefined}
                  className="flex items-center gap-3.5 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-white/[0.06] border border-white/12 hover:bg-[#14D8C4]/10 hover:border-[#14D8C4]/40 transition-all group"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#14D8C4]/15 text-[#14D8C4] flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#99C2C0] mb-0.5">
                      {item.title}
                    </h4>
                    <span className="text-sm sm:text-base font-medium text-white group-hover:text-[#14D8C4] transition-colors break-words">
                      {item.value}
                    </span>
                  </div>
                </a>
              ))}
            </div>

            {/* Hours */}
            <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-5 sm:p-6 mb-6 sm:mb-8">
              <h4 className="font-display text-base font-bold text-white mb-4">
                {t.contact.hours}
              </h4>
              <div className="flex justify-between gap-3 py-2.5 border-b border-white/10 text-sm">
                <span className="text-[#99C2C0]">{t.contact.monFri}</span>
                <span className="font-semibold text-white shrink-0">09:00 – 18:00</span>
              </div>
              <div className="flex justify-between gap-3 py-2.5 border-b border-white/10 text-sm">
                <span className="text-[#99C2C0]">{t.contact.sat}</span>
                <span className="font-semibold text-white shrink-0">08:00 – 14:00</span>
              </div>
              <div className="flex justify-between gap-3 pt-2.5 text-sm">
                <span className="text-[#99C2C0]">{t.contact.sun}</span>
                <span className="font-semibold text-[#14D8C4] shrink-0">{t.contact.closed}</span>
              </div>
            </div>

            {/* Map */}
            <div className="rounded-2xl overflow-hidden border-2 border-[#14D8C4]/25 shadow-xl bg-[#041C1D]">
              {consent === 'all' || mapLoadedManually ? (
                <iframe
                  src="https://maps.google.com/maps?q=41.3273064,19.8344093&z=16&output=embed"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Klinika Dentare Megadent Tirana"
                  className="w-full h-[240px] sm:h-[280px] border-0 block"
                />
              ) : (
                <div className="w-full h-[240px] sm:h-[280px] flex flex-col items-center justify-center text-center p-6 bg-gradient-to-br from-[#041C1D] to-[#073234]">
                  <div className="w-11 h-11 rounded-xl bg-[#14D8C4]/15 border border-[#14D8C4]/30 text-[#14D8C4] flex items-center justify-center mb-3">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <h4 className="font-display text-base font-bold text-white mb-1">
                    {t.cookies.mapTitle}
                  </h4>
                  <p className="text-xs text-[#99C2C0] max-w-xs leading-relaxed mb-4">
                    {t.cookies.mapDesc}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setMapLoadedManually(true);
                        acceptAll();
                      }}
                      className="px-4 py-2 rounded-full bg-gradient-to-r from-[#14D8C4] to-[#0D9488] text-[#041C1D] font-bold text-xs shadow-md hover:brightness-105 transition-all cursor-pointer"
                    >
                      {t.cookies.loadMap}
                    </button>
                    <a
                      href="https://maps.app.goo.gl/csbtba6xHdYNaVfY6"
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs font-semibold transition-all"
                    >
                      {t.cookies.openMaps}
                    </a>
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Right Column — Consultation Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.01 }}
            transition={{ duration: 0.35 }}
          >
            <form
              onSubmit={handleSubmit}
              className="bg-white/[0.07] border border-white/15 rounded-3xl p-5 sm:p-9 backdrop-blur-md shadow-2xl"
            >
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-6 flex items-center gap-2.5">
                <Send className="w-5 h-5 text-[#14D8C4]" />
                <span>{t.contact.formTitle}</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label
                    htmlFor="fname"
                    className="block text-xs font-bold uppercase tracking-wider text-[#99C2C0] mb-2"
                  >
                    {t.contact.fname}
                  </label>
                  <input
                    id="fname"
                    name="fname"
                    type="text"
                    required
                    placeholder={t.contact.fnamePlaceholder}
                    className="w-full px-4 py-3.5 rounded-xl bg-white/[0.06] border border-white/15 focus:border-[#14D8C4] focus:ring-2 focus:ring-[#14D8C4]/20 text-white placeholder-white/35 text-base sm:text-sm outline-none transition-all"
                  />
                </div>
                <div>
                  <label
                    htmlFor="lname"
                    className="block text-xs font-bold uppercase tracking-wider text-[#99C2C0] mb-2"
                  >
                    {t.contact.lname}
                  </label>
                  <input
                    id="lname"
                    name="lname"
                    type="text"
                    required
                    placeholder={t.contact.lnamePlaceholder}
                    className="w-full px-4 py-3.5 rounded-xl bg-white/[0.06] border border-white/15 focus:border-[#14D8C4] focus:ring-2 focus:ring-[#14D8C4]/20 text-white placeholder-white/35 text-base sm:text-sm outline-none transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-bold uppercase tracking-wider text-[#99C2C0] mb-2"
                  >
                    {t.contact.email}
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder={t.contact.emailPlaceholder}
                    className="w-full px-4 py-3.5 rounded-xl bg-white/[0.06] border border-white/15 focus:border-[#14D8C4] focus:ring-2 focus:ring-[#14D8C4]/20 text-white placeholder-white/35 text-base sm:text-sm outline-none transition-all"
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-bold uppercase tracking-wider text-[#99C2C0] mb-2"
                  >
                    {t.contact.phone}
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder={t.contact.phonePlaceholder}
                    className="w-full px-4 py-3.5 rounded-xl bg-white/[0.06] border border-white/15 focus:border-[#14D8C4] focus:ring-2 focus:ring-[#14D8C4]/20 text-white placeholder-white/35 text-base sm:text-sm outline-none transition-all"
                  />
                </div>
              </div>

              <div className="mb-4">
                <label
                  htmlFor="service"
                  className="block text-xs font-bold uppercase tracking-wider text-[#99C2C0] mb-2"
                >
                  {t.contact.serviceLabel}
                </label>
                <select
                  id="service"
                  name="service"
                  defaultValue=""
                  className="w-full px-4 py-3.5 rounded-xl bg-white/[0.06] border border-white/15 focus:border-[#14D8C4] focus:ring-2 focus:ring-[#14D8C4]/20 text-white text-base sm:text-sm outline-none transition-all"
                >
                  <option value="" className="bg-[#06292A] text-white">
                    {t.contact.serviceDefault}
                  </option>
                  {t.contact.serviceOptions.map((opt) => (
                    <option
                      key={opt.value}
                      value={opt.value}
                      className="bg-[#06292A] text-white"
                    >
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <input
                type="text"
                name="_honey"
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <div className="mb-6">
                <label
                  htmlFor="message"
                  className="block text-xs font-bold uppercase tracking-wider text-[#99C2C0] mb-2"
                >
                  {t.contact.message}
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  placeholder={t.contact.messagePlaceholder}
                  className="w-full px-4 py-3.5 rounded-xl bg-white/[0.06] border border-white/15 focus:border-[#14D8C4] focus:ring-2 focus:ring-[#14D8C4]/20 text-white placeholder-white/35 text-base sm:text-sm outline-none transition-all resize-y"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className={`w-full py-4 rounded-full font-bold text-sm sm:text-base flex items-center justify-center gap-2.5 transition-all cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed ${
                  status === 'sent'
                    ? 'bg-[#25D366] text-white shadow-[0_8px_30px_rgba(37,211,102,0.45)]'
                    : 'bg-gradient-to-r from-[#14D8C4] to-[#0D9488] text-[#041C1D] shadow-[0_6px_28px_rgba(20,216,196,0.4)] hover:shadow-[0_10px_36px_rgba(20,216,196,0.55)] hover:-translate-y-0.5'
                }`}
              >
                {status === 'sending' ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>{t.contact.sending}</span>
                  </>
                ) : status === 'sent' ? (
                  <>
                    <CheckCircle2 className="w-5 h-5" />
                    <span>{t.contact.sent}</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>{t.contact.submit}</span>
                  </>
                )}
              </button>

              {status === 'sent' && (
                <p className="mt-4 text-center text-xs sm:text-sm text-[#6EE7B7] font-medium">
                  {t.contact.toastMsg}
                </p>
              )}

              {status === 'error' && (
                <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs sm:text-sm text-amber-300 font-medium">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{t.contact.errorMsg}</span>
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
