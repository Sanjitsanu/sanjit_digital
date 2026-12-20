import React, { memo } from 'react';
import { motion } from 'motion/react';
import { Compass, Cpu, Lightbulb, Users } from 'lucide-react';
import { ABOUT_FEATURES, SITE_CONFIG } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { ImageWithFallback } from './ImageWithFallback';

const ABOUT_ICON_MAP = {
  Lightbulb,
  Compass,
  Cpu,
  Users,
};

export const AboutSection: React.FC = memo(() => {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      className="relative z-10 py-20 sm:py-24 border-b border-[var(--border)] theme-smooth scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between"
          >
            <div className="rounded-2xl glass-surface p-6 sm:p-8 h-full">
              <p className="text-xs sm:text-sm font-semibold tracking-wide text-[var(--accent-text)] mb-2.5 theme-smooth">
                {t.about.kicker}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[var(--text)] [text-wrap:balance] theme-smooth">
                {t.about.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--muted)] theme-smooth">
                {t.about.description}
              </p>

              <div className="mt-7 pt-6 border-t border-[var(--border)]">
                <h3 className="font-display text-sm font-semibold text-[var(--text)] mb-4">
                  {t.about.approachTitle}
                </h3>
                <ol className="space-y-2.5">
                  {t.about.approachPoints.map((point, idx) => (
                    <li
                      key={point}
                      className="flex items-baseline gap-3 text-sm sm:text-[15px] text-[var(--muted)] leading-relaxed"
                    >
                      <span className="font-semibold tabular-nums text-xs text-[var(--accent-text)] shrink-0">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </motion.div>

          {/* Right Studio Media Anchor with explicit intrinsic dimensions (zero CLS) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.38,
              delay: 0.06,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="lg:col-span-6 flex flex-col"
          >
            <div className="relative flex-1 min-h-[290px] sm:min-h-[360px] aspect-[16/10] lg:aspect-auto rounded-2xl overflow-hidden glass-surface">
              <ImageWithFallback
                src={SITE_CONFIG.assets.aboutStudioImage}
                alt="Smart Global Digital creative design, marketing, and engineering workspace"
                fallbackTitle="Smart Global Digital Workspace"
                width={1280}
                height={720}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent p-6">
                <p className="text-sm font-medium text-white">
                  {t.about.studioCaption}
                </p>
                <p className="text-xs text-slate-300 mt-1">
                  {t.about.studioSubcaption}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.05 } },
          }}
          className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {ABOUT_FEATURES.map((feature) => {
            const Icon =
              ABOUT_ICON_MAP[feature.iconName as keyof typeof ABOUT_ICON_MAP];
            const localized = t.about.features[feature.id];
            return (
              <motion.div
                key={feature.id}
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
                className="group rounded-2xl glass-surface p-6 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]"
              >
                <div className="w-11 h-11 rounded-xl bg-[var(--accent)] text-[var(--accent-fg)] shadow-[0_8px_20px_-6px_var(--glow)] flex items-center justify-center mb-4 theme-smooth">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-base font-bold text-[var(--text)]">
                  {localized ? localized.title : feature.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--muted)] leading-relaxed">
                  {localized ? localized.description : feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
});

AboutSection.displayName = 'AboutSection';

export default AboutSection;
