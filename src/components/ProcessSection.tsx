import React, { memo } from 'react';
import { motion } from 'motion/react';
import { PROCESS_STEPS } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';

interface ProcessSectionProps {
  reducedMotion?: boolean;
}

export const ProcessSection: React.FC<ProcessSectionProps> = memo(
  ({ reducedMotion = false }) => {
    const { t } = useLanguage();

    return (
      <section
        id="process"
        className="sgd-cv-auto relative z-10 py-20 sm:py-24 border-b border-[var(--border)] theme-smooth scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14 sm:mb-16">
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-[var(--accent-text)] mb-2.5 theme-smooth">
              {t.process.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text)] [text-wrap:balance] theme-smooth">
              {t.process.title}
            </h2>
            <p className="mt-3.5 text-base sm:text-lg text-[var(--muted)] leading-relaxed theme-smooth">
              {t.process.subtitle}
            </p>
          </div>

          <div className="relative perspective-1400">
            {/* Desktop 3D Luminous Progress Beam — compositor scaleX reveal without secondary scroll springs */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-7 left-7 right-7 h-[2px] bg-[var(--border)] rounded-full overflow-hidden"
            >
              <motion.div
                initial={reducedMotion ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full origin-left bg-[var(--accent)] shadow-[0_0_16px_var(--glow)]"
              />
            </div>

            <ol className="relative grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-6">
              {PROCESS_STEPS.map((step, index) => {
                const isLast = index === PROCESS_STEPS.length - 1;
                const localized = t.process.steps[step.stepNumber];

                return (
                  <motion.li
                    key={step.stepNumber}
                    initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{
                      duration: 0.42,
                      delay: index * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="group relative flex lg:block gap-5 perspective-1000"
                  >
                    {/* Mobile vertical timeline connector */}
                    {!isLast && (
                      <span
                        aria-hidden="true"
                        className="lg:hidden absolute left-7 top-14 -bottom-8 w-[2px] bg-[var(--border)]"
                      />
                    )}

                    {/* 3D Floating Step Cube Badge */}
                    <div className="relative z-10 w-14 h-14 rounded-2xl bg-[var(--accent)] text-[var(--accent-fg)] font-display text-sm font-bold tabular-nums shadow-[0_10px_26px_-6px_var(--glow)] flex items-center justify-center shrink-0 transition-[transform,background-color,color,box-shadow] duration-300 group-hover:-translate-y-1 group-hover:scale-105">
                      {step.stepNumber}
                    </div>

                    {/* 3D Tilt Stage Card */}
                    <div className="lg:mt-6 flex-1 rounded-2xl glass-surface p-6 transition-[transform,border-color,box-shadow] duration-200 group-hover:-translate-y-1 group-hover:border-[var(--accent)] group-hover:shadow-[0_18px_40px_-14px_var(--glow)]">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-xs font-semibold text-[var(--accent-text)]">
                          {t.process.stagePrefix} {step.stepNumber}
                        </span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-[var(--text)]">
                        {localized ? localized.title : step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                        {localized ? localized.description : step.description}
                      </p>
                    </div>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>
    );
  }
);

ProcessSection.displayName = 'ProcessSection';
export default ProcessSection;
