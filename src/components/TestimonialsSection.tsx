import React, { memo } from 'react';
import { motion } from 'motion/react';
import { MessageSquareQuote } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';

export const TestimonialsSection: React.FC = memo(() => {
  const { t } = useLanguage();

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="sgd-cv-auto relative z-10 py-20 sm:py-24 border-b border-[var(--border)] theme-smooth"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 sm:mb-14">
          <p className="text-xs sm:text-sm font-semibold tracking-wide text-[var(--accent-text)] mb-2.5 theme-smooth">
            {t.testimonials.kicker}
          </p>
          <h2
            id="testimonials-heading"
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text)] [text-wrap:balance] theme-smooth"
          >
            {t.testimonials.title}
          </h2>
          <p className="mt-3.5 text-base sm:text-lg text-[var(--muted)] leading-relaxed theme-smooth">
            {t.testimonials.subtitle}
          </p>
        </div>

        {/* Staggered 3-card entrance (#10) with honest Demo Placeholder labels */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.06 } },
          }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {TESTIMONIALS_DATA.map((item) => {
            const localized = t.testimonials.items[item.id];
            return (
              <motion.article
                key={item.id}
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.38,
                      ease: [0.16, 1, 0.3, 1] as const,
                    },
                  },
                }}
                className="flex flex-col justify-between rounded-2xl glass-surface border-dashed p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-text)] flex items-center justify-center shrink-0 theme-smooth">
                      <MessageSquareQuote
                        className="w-5 h-5"
                        aria-hidden="true"
                      />
                    </div>
                    <span className="text-xs font-medium text-[var(--status-demo)]">
                      {t.testimonials.placeholderBadge} · {item.serviceTag}
                    </span>
                  </div>

                  <blockquote className="text-sm sm:text-[15px] leading-relaxed text-[var(--muted)] italic">
                    &ldquo;{localized?.quote ?? item.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-6 pt-5 border-t border-[var(--border)]">
                  <p className="font-display text-sm font-bold text-[var(--text)]">
                    {localized?.authorLabel ?? item.authorLabel}
                  </p>
                  <p className="text-xs text-[var(--muted)] mt-0.5">
                    {localized?.roleLabel ?? item.roleLabel}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
});

TestimonialsSection.displayName = 'TestimonialsSection';
export default TestimonialsSection;
