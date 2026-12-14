import React from 'react';
import { motion } from 'framer-motion';
import { UserCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { teamMembers } from '../data/media';

export const TeamSection: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <section id="team" className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.01 }}
          transition={{ duration: 0.35 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 bg-[#0D9488]/10 border border-[#0D9488]/20 text-[#0F766E] px-4 sm:px-5 py-2 rounded-full text-xs font-bold uppercase tracking-[0.18em] mb-4 sm:mb-5">
            <UserCheck className="w-3.5 h-3.5" />
            <span>{t.team.badge}</span>
          </div>
          <h2 className="font-display text-[1.7rem] leading-tight sm:text-4xl lg:text-5xl font-extrabold text-[#06292A] tracking-tight mb-4">
            {t.team.title}
          </h2>
          <p className="text-sm sm:text-lg text-[#456667] max-w-2xl mx-auto leading-relaxed">
            {t.team.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-5 lg:gap-7 mt-10 sm:mt-14">
          {teamMembers.map((member) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.01 }}
              transition={{ duration: 0.3 }}
              whileHover={{ y: -6 }}
              className="group bg-[#F0F9F8] rounded-2xl overflow-hidden border border-[#D5ECEA] hover:border-[#14D8C4] shadow-[0_4px_24px_rgba(6,41,42,0.04)] hover:shadow-[0_20px_50px_rgba(13,148,136,0.16)] transition-[border-color,box-shadow] duration-200"
            >
              <div className="overflow-hidden aspect-[3/4]">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-3.5 sm:p-6 text-center">
                <h3 className="font-display text-sm sm:text-lg font-bold text-[#06292A] mb-1 sm:mb-1.5">
                  {member.name}
                </h3>
                <p className="text-[11px] sm:text-sm font-semibold text-[#0D9488] leading-snug">
                  {member.role[lang]}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
