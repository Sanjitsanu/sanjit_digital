import React, { memo, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_DATA } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { Button } from './Button';

/**
 * Accessible FAQ accordion section using compositor-friendly CSS Grid collapse (.sgd-grid-collapse)
 * with zero JS height reflows, unified Button press/ripple feedback, and bilingual EN/Hindi support.
 */
export const FAQ: React.FC = memo(() => {
  const { t } = useLanguage();
  const [openId, setOpenId] = useState<string | null>(FAQ_DATA[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="sgd-cv-auto relative z-10 py-20 sm:py-24 border-b border-[var(--border)] theme-smooth scroll-mt-16"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="text-xs sm:text-sm font-semibold tracking-wide text-[var(--accent-text)] mb-2.5 theme-smooth">
            {t.faq.kicker}
          </p>
          <h2
            id="faq-heading"
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text)] [text-wrap:balance] theme-smooth"
          >
            {t.faq.title}
          </h2>
          <p className="mt-3 text-base text-[var(--muted)] theme-smooth">
            {t.faq.subtitle}
          </p>
        </div>

        <div className="space-y-3.5">
          {FAQ_DATA.map((faq) => {
            const isOpen = openId === faq.id;
            const panelId = `${faq.id}-panel`;
            const buttonId = `${faq.id}-button`;
            const localized = t.faq.items[faq.id];
            const question = localized ? localized.question : faq.question;
            const answer = localized ? localized.answer : faq.answer;

            return (
              <div
                key={faq.id}
                className={`rounded-2xl glass-surface overflow-hidden transition-colors duration-200 ${
                  isOpen ? 'border-[var(--accent)]/60' : ''
                }`}
              >
                <h3>
                  <Button
                    id={buttonId}
                    variant="ghost"
                    disableTilt
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(faq.id)}
                    className="w-full justify-between px-6 py-5 rounded-none border-0 font-display text-base sm:text-lg font-semibold text-[var(--text)] whitespace-normal text-left"
                  >
                    <span className="flex-1 pr-3">{question}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`w-5 h-5 shrink-0 text-[var(--muted)] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[var(--accent-text)]' : ''
                      }`}
                    />
                  </Button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  aria-hidden={!isOpen}
                  data-open={isOpen ? 'true' : 'false'}
                  className="sgd-grid-collapse"
                >
                  <div className="sgd-grid-collapse-inner">
                    <p className="border-t border-[var(--border)] px-6 pb-5 pt-4 text-sm sm:text-[15px] leading-relaxed text-[var(--muted)]">
                      {answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
});

FAQ.displayName = 'FAQ';
export default FAQ;
