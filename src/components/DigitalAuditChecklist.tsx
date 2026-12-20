import React, { memo, useState } from 'react';
import { Check, CheckCircle2, Circle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { buildAuditWhatsAppUrl } from '../utils/whatsapp';
import { Button } from './Button';
import { WhatsAppIcon } from './WhatsAppButton';

/**
 * Interactive 5-Point Digital Presence Self-Audit Checklist (#25).
 * Helps prospective clients identify gaps in their current setup and connect via WhatsApp
 * with tailored service suggestions — zero fake metrics or invented scores.
 */
export const DigitalAuditChecklist: React.FC = memo(() => {
  const { t } = useLanguage();
  const [checkedIds, setCheckedIds] = useState<string[]>(['fast-website']);

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const items = t.audit.items;
  const uncheckedItems = items.filter((item) => !checkedIds.includes(item.id));
  const missingLabels = uncheckedItems.map((item) => item.label);
  const recommendedServices = Array.from(
    new Set(
      uncheckedItems.flatMap((item) =>
        item.recommendedService.split(',').map((s) => s.trim())
      )
    )
  );

  const whatsappHref = buildAuditWhatsAppUrl(
    missingLabels,
    recommendedServices
  );

  return (
    <section
      aria-labelledby="audit-heading"
      className="sgd-cv-auto relative z-10 py-20 sm:py-24 border-b border-[var(--border)] theme-smooth"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Intro + Readiness Summary Card */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs sm:text-sm font-semibold tracking-wide text-[var(--accent-text)] mb-2.5 theme-smooth">
                {t.audit.kicker}
              </p>
              <h2
                id="audit-heading"
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text)] [text-wrap:balance] theme-smooth"
              >
                {t.audit.title}
              </h2>
              <p className="mt-3.5 text-base text-[var(--muted)] leading-relaxed theme-smooth">
                {t.audit.subtitle}
              </p>
            </div>

            <div className="rounded-2xl glass-surface p-6 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-semibold text-[var(--muted)]">
                  {t.audit.scoreLabel}
                </span>
                <span className="font-display text-xl font-bold tabular-nums text-[var(--accent-text)]">
                  {String(checkedIds.length).padStart(2, '0')} /{' '}
                  {String(items.length).padStart(2, '0')}
                </span>
              </div>

              {/* Clean Segmented Progress Bar */}
              <div aria-hidden="true" className="grid grid-cols-5 gap-1.5">
                {items.map((item, idx) => (
                  <div
                    key={item.id}
                    className={`h-2 rounded-full transition-colors duration-300 ${
                      idx < checkedIds.length
                        ? 'bg-[var(--accent)] shadow-[0_0_10px_var(--glow)]'
                        : 'bg-[var(--bg-elevated)] border border-[var(--border)]'
                    }`}
                  />
                ))}
              </div>

              {uncheckedItems.length === 0 ? (
                <div className="pt-2 space-y-1.5">
                  <p className="font-display text-sm font-bold text-[var(--text)] flex items-center gap-2">
                    <CheckCircle2
                      className="w-4 h-4 text-[var(--status-whatsapp)] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{t.audit.allReadyTitle}</span>
                  </p>
                  <p className="text-xs text-[var(--muted)] leading-relaxed">
                    {t.audit.allReadyDesc}
                  </p>
                </div>
              ) : (
                <div className="pt-2 space-y-2">
                  <p className="font-display text-sm font-bold text-[var(--text)]">
                    {t.audit.gapsTitle}
                  </p>
                  <p className="text-xs text-[var(--muted)] leading-relaxed">
                    <span className="font-semibold text-[var(--text)]">
                      {t.audit.recommendedLabel}
                    </span>{' '}
                    <span className="text-[var(--accent-text)] font-medium">
                      {recommendedServices.join(' · ')}
                    </span>
                  </p>
                </div>
              )}

              <div className="pt-2">
                <Button
                  variant="whatsapp"
                  size="md"
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>{t.audit.discussAuditCta}</span>
                </Button>
              </div>
            </div>
          </div>

          {/* Right Interactive 5-Item Checklist */}
          <div className="lg:col-span-7 space-y-3">
            {items.map((item) => {
              const checked = checkedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  onClick={() => toggleCheck(item.id)}
                  className={`w-full text-left rounded-2xl glass-surface p-5 flex items-start gap-4 transition-[border-color,box-shadow,background-color] duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                    checked
                      ? 'border-[var(--accent)] shadow-[0_12px_30px_-14px_var(--glow)]'
                      : 'hover:border-[var(--accent)]/60'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 transition-colors duration-200 ${
                      checked
                        ? 'bg-[var(--accent)] border-[var(--accent)] text-[var(--accent-fg)]'
                        : 'border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--muted)]'
                    }`}
                  >
                    {checked ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <Circle className="w-3 h-3 opacity-40" />
                    )}
                  </span>

                  <span className="flex-1 min-w-0">
                    <span className="block font-display text-sm sm:text-base font-bold text-[var(--text)]">
                      {item.label}
                    </span>
                    <span className="block mt-1 text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
                      {item.detail}
                    </span>
                    <span className="block mt-2 text-xs font-medium text-[var(--accent-text)]">
                      {item.recommendedService}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
});

DigitalAuditChecklist.displayName = 'DigitalAuditChecklist';
export default DigitalAuditChecklist;
