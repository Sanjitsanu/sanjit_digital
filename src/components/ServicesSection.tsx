import React, { memo } from 'react';
import { motion } from 'motion/react';
import { SERVICES_DATA } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { ServiceCard3D } from './ServiceCard3D';

interface ServicesSectionProps {
  reducedMotion?: boolean;
  onSelectService: (serviceTitle: string) => void;
}

const GRID_VARIANTS = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const CARD_VARIANTS = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.36, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export const ServicesSection: React.FC<ServicesSectionProps> = memo(
  ({ reducedMotion = false, onSelectService }) => {
    const { t } = useLanguage();

    return (
      <section
        id="services"
        className="relative z-10 py-20 sm:py-24 border-b border-[var(--border)] theme-smooth scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 sm:mb-14">
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-[var(--accent-text)] mb-2.5 theme-smooth">
              {t.services.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text)] [text-wrap:balance] theme-smooth">
              {t.services.title}
            </h2>
            <p className="mt-3.5 text-base sm:text-lg text-[var(--muted)] leading-relaxed theme-smooth">
              {t.services.subtitle}
            </p>
          </div>

          <motion.div
            variants={GRID_VARIANTS}
            initial={reducedMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {SERVICES_DATA.map((service, index) => {
              const isFullSpan = index === SERVICES_DATA.length - 1;
              return (
                <motion.div
                  key={service.id}
                  variants={CARD_VARIANTS}
                  className={isFullSpan ? 'md:col-span-2 lg:col-span-3' : ''}
                >
                  <ServiceCard3D
                    service={service}
                    isFullSpan={isFullSpan}
                    reducedMotion={reducedMotion}
                    onSelectForForm={onSelectService}
                  />
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>
    );
  }
);

ServicesSection.displayName = 'ServicesSection';
