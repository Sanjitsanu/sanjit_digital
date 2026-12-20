import React, { memo } from 'react';
import { motion } from 'motion/react';
import { Layers, PenTool, Sliders, Target } from 'lucide-react';
import { WHY_CHOOSE_US_DATA } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';

const WHY_ICON_MAP = {
  Sliders,
  Sparkles: PenTool,
  Layers,
  Target,
};

export const WhyChooseUs: React.FC = memo(() => {
  const { t } = useLanguage();

  return (
    <section
      aria-labelledby="why-choose-heading"
      className="sgd-cv-auto relative z-10 py-20 sm:py-24 border-b border-[var(--border)] theme-smooth"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 sm:mb-14">
          <p className="text-xs sm:text-sm font-semibold tracking-wide text-[var(--accent-text)] mb-2.5 theme-smooth">
            {t.whyChoose.kicker}
          </p>
          <h2
            id="why-choose-heading"
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text)] [text-wrap:balance] theme-smooth"
          >
            {t.whyChoose.title}
          </h2>
          <p className="mt-3.5 text-base sm:text-lg text-[var(--muted)] leading-relaxed theme-smooth">
            {t.whyChoose.subtitle}
          </p>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.05 } },
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {WHY_CHOOSE_US_DATA.map((item, idx) => {
            const Icon =
              WHY_ICON_MAP[item.iconName as keyof typeof WHY_ICON_MAP];
            const localized = t.whyChoose.items[item.id];
            return (
              <motion.article
                key={item.id}
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.36,
                      ease: [0.16, 1, 0.3, 1] as const,
                    },
                  },
                }}
                className="rounded-2xl glass-surface p-6 sm:p-7 hover:-translate-y-0.5 hover:border-[var(--accent)] transition-[transform,border-color] duration-200"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-text)] border border-[var(--border)] flex items-center justify-center theme-smooth">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-semibold tabular-nums text-[var(--muted)]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-[var(--text)]">
                  {localized ? localized.title : item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">
                  {localized ? localized.description : item.description}
                </p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
});

WhyChooseUs.displayName = 'WhyChooseUs';

export default WhyChooseUs;
