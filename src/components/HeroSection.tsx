import React, { memo } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { scrollToSectionId } from '../utils/navigation';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { Button } from './Button';
import { WhatsAppIcon } from './WhatsAppButton';

export const HeroSection: React.FC = memo(() => {
  const { t } = useLanguage();

  const handleScroll = (
    e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    id: string
  ) => {
    e.preventDefault();
    scrollToSectionId(id);
  };

  return (
    <section
      id="home"
      className="relative z-10 min-h-[calc(100vh-4.5rem)] flex items-center py-16 sm:py-20 lg:py-24 border-b border-[var(--border)] theme-smooth"
    >
      {/* Subtle left contrast vignette so typography stays legible over every 3D theme */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hero-scrim"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Semantic Overlay Content with zero-FOUC CSS GPU entrance */}
          <div className="lg:col-span-7 max-w-2xl sgd-hero-enter">
            <div className="inline-flex items-center gap-3 mb-5">
              <span
                aria-hidden="true"
                className="w-8 h-[2px] bg-[var(--accent)] theme-smooth"
              />
              <span className="text-xs sm:text-sm font-semibold tracking-wider text-[var(--accent-text)] theme-smooth">
                {t.hero.kicker}
              </span>
            </div>

            <h1 className="font-display text-[clamp(2.25rem,4.3vw,3.85rem)] font-bold leading-[1.12] tracking-tight text-[var(--text)] [text-wrap:balance] theme-smooth">
              {t.hero.titleStart}{' '}
              <span className="text-[var(--accent-text)] theme-smooth">
                {t.hero.titleAccent}
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-[var(--muted)] max-w-[58ch] theme-smooth">
              {t.hero.subtitle}
            </p>

            {/* Primary & Secondary Animated CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <Button
                variant="primary"
                size="lg"
                href="#contact"
                onClick={(e) => handleScroll(e, 'contact')}
                className="rounded-full"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Button>

              <Button
                variant="outline"
                size="lg"
                href="#services"
                onClick={(e) => handleScroll(e, 'services')}
                className="rounded-full"
              >
                <span>{t.hero.secondaryCta}</span>
              </Button>
            </div>

            {/* Direct WhatsApp Touchpoint & Scroll Cue */}
            <div className="mt-8 pt-6 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-4 text-sm text-[var(--muted)] theme-smooth">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-semibold text-[var(--status-whatsapp)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-xs whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>
                  {t.hero.instantWhatsapp} ({SITE_CONFIG.whatsappDisplay})
                </span>
              </a>

              <a
                href="#services"
                onClick={(e) => handleScroll(e, 'services')}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--muted)] hover:text-[var(--accent-text)] transition-colors whitespace-nowrap"
              >
                <span>{t.hero.scrollCue}</span>
                <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Unobstructed 3D Viewport Stage Space on Desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block lg:col-span-5 min-h-[420px]"
          />
        </div>
      </div>
    </section>
  );
});

HeroSection.displayName = 'HeroSection';
