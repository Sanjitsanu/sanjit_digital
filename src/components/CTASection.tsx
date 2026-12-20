import React, { memo } from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { scrollToSectionId } from '../utils/navigation';
import { Button } from './Button';
import { WhatsAppButton } from './WhatsAppButton';

export const CTASection: React.FC = memo(() => {
  const { t } = useLanguage();

  const handleStartProject = (
    e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>
  ) => {
    e.preventDefault();
    scrollToSectionId('contact');
  };

  return (
    <section
      aria-labelledby="cta-heading"
      className="sgd-cv-auto relative z-10 py-16 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl glass-surface border-[var(--accent)]/40 px-6 py-12 sm:px-12 sm:py-16 lg:px-16 shadow-[0_24px_60px_-18px_var(--glow)]">
          {/* Zero-filter-blur theme-reactive radial glow & spatial grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 sgd-ambient-glow-tr"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:44px_44px] opacity-35"
          />

          <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-semibold tracking-wide text-[var(--accent-text)] mb-2.5 theme-smooth">
                {t.cta.kicker}
              </p>
              <h2
                id="cta-heading"
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text)] [text-wrap:balance] theme-smooth"
              >
                {t.cta.title}
              </h2>
              <p className="mt-3.5 text-base sm:text-lg text-[var(--muted)] leading-relaxed max-w-[56ch] theme-smooth">
                {t.cta.subtitle}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
              <Button
                variant="primary"
                size="lg"
                href="#contact"
                onClick={handleStartProject}
                className="rounded-full"
              >
                <span>{t.cta.startProject}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Button>

              <WhatsAppButton
                label={t.cta.chatWhatsapp}
                variant="whatsapp"
                size="lg"
                className="rounded-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

CTASection.displayName = 'CTASection';
export default CTASection;
