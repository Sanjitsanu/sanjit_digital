import React, { memo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, Check, Layers } from 'lucide-react';
import { SERVICES_DATA } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { scrollToSectionId } from '../utils/navigation';
import {
  buildScopeBuilderWhatsAppUrl,
  formatScopeBuilderMessage,
} from '../utils/whatsapp';
import { Button } from './Button';
import { WhatsAppIcon } from './WhatsAppButton';

interface ScopeBuilderSectionProps {
  onPrefillContact: (service: string, details: string) => void;
}

export const ScopeBuilderSection: React.FC<ScopeBuilderSectionProps> = memo(
  ({ onPrefillContact }) => {
    const { t } = useLanguage();
    const [selectedIds, setSelectedIds] = useState<string[]>([
      'website-development',
      'meta-ads',
    ]);
    const [goalIndex, setGoalIndex] = useState<number>(0);
    const [timelineIndex, setTimelineIndex] = useState<number>(1);

    const toggleService = (id: string) => {
      setSelectedIds((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
      );
    };

    const selectedServices = SERVICES_DATA.filter((s) =>
      selectedIds.includes(s.id)
    );
    const selectedTitles = selectedServices.map((s) => s.title);
    const activeGoal =
      t.scopeBuilder.goals[goalIndex] ?? t.scopeBuilder.goals[0];
    const activeTimeline =
      t.scopeBuilder.timelines[timelineIndex] ?? t.scopeBuilder.timelines[0];

    const compiledDeliverables = selectedServices.flatMap((s) => {
      const localized = t.services.items[s.id];
      return localized ? localized.deliverables : s.deliverables;
    });

    const whatsappHref =
      selectedTitles.length > 0
        ? buildScopeBuilderWhatsAppUrl({
            services: selectedTitles,
            goal: activeGoal,
            timeline: activeTimeline,
          })
        : undefined;

    const handleLoadIntoForm = () => {
      if (selectedServices.length === 0) return;
      const primaryService =
        selectedServices.length === 1 ? selectedServices[0].title : 'Other';
      const briefLines = [
        `Selected Services: ${selectedTitles.join(', ')}`,
        `Primary Objective: ${activeGoal}`,
        `Target Timeline: ${activeTimeline}`,
      ].join('\n');
      onPrefillContact(primaryService, briefLines);
      scrollToSectionId('contact');
    };

    return (
      <section
        id="scope-builder"
        aria-labelledby="scope-builder-heading"
        className="relative z-10 py-20 sm:py-24 border-b border-[var(--border)] theme-smooth scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-[var(--accent-text)] mb-2.5 theme-smooth">
              {t.scopeBuilder.kicker}
            </p>
            <h2
              id="scope-builder-heading"
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text)] [text-wrap:balance] theme-smooth"
            >
              {t.scopeBuilder.title}
            </h2>
            <p className="mt-3.5 text-base sm:text-lg text-[var(--muted)] leading-relaxed theme-smooth">
              {t.scopeBuilder.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="rounded-2xl glass-surface p-6 sm:p-7">
                <h3 className="font-display text-base font-bold text-[var(--text)] mb-4">
                  {t.scopeBuilder.step1Title}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {SERVICES_DATA.map((service) => {
                    const isSelected = selectedIds.includes(service.id);
                    const label =
                      t.services.items[service.id]?.title ?? service.title;
                    return (
                      <Button
                        key={service.id}
                        variant={isSelected ? 'primary' : 'outline'}
                        size="sm"
                        disableTilt
                        aria-pressed={isSelected}
                        onClick={() => toggleService(service.id)}
                        className="justify-between px-4 py-3 text-left"
                      >
                        <span className="truncate">{label}</span>
                        <span
                          aria-hidden="true"
                          className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                            isSelected
                              ? 'border-current bg-current/15'
                              : 'border-[var(--border)]'
                          }`}
                        >
                          {isSelected && <Check className="w-3 h-3" />}
                        </span>
                      </Button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="rounded-2xl glass-surface p-6">
                  <h3 className="font-display text-sm sm:text-base font-bold text-[var(--text)] mb-3.5">
                    {t.scopeBuilder.step2Title}
                  </h3>
                  <div className="space-y-2">
                    {t.scopeBuilder.goals.map((goal, idx) => {
                      const active = goalIndex === idx;
                      return (
                        <Button
                          key={goal}
                          variant={active ? 'primary' : 'ghost'}
                          size="sm"
                          disableTilt
                          aria-pressed={active}
                          onClick={() => setGoalIndex(idx)}
                          className="w-full justify-start px-3.5 py-2.5 text-left whitespace-normal"
                        >
                          <span className="text-xs leading-snug">{goal}</span>
                        </Button>
                      );
                    })}
                  </div>
                </div>

                <div className="rounded-2xl glass-surface p-6">
                  <h3 className="font-display text-sm sm:text-base font-bold text-[var(--text)] mb-3.5">
                    {t.scopeBuilder.step3Title}
                  </h3>
                  <div className="space-y-2">
                    {t.scopeBuilder.timelines.map((tl, idx) => {
                      const active = timelineIndex === idx;
                      return (
                        <Button
                          key={tl}
                          variant={active ? 'primary' : 'ghost'}
                          size="sm"
                          disableTilt
                          aria-pressed={active}
                          onClick={() => setTimelineIndex(idx)}
                          className="w-full justify-start px-3.5 py-2.5 text-left whitespace-normal"
                        >
                          <span className="text-xs leading-snug">{tl}</span>
                        </Button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 rounded-3xl glass-surface p-6 sm:p-8 border-[var(--accent)]/40"
            >
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-[var(--border)]">
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-text)] flex items-center justify-center shrink-0">
                    <Layers className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-lg font-bold text-[var(--text)]">
                    {t.scopeBuilder.summaryTitle}
                  </h3>
                </div>
                <span className="text-xs font-semibold tabular-nums text-[var(--accent-text)]">
                  {String(selectedServices.length).padStart(2, '0')}{' '}
                  {t.scopeBuilder.selectedCountSuffix}
                </span>
              </div>

              {selectedServices.length === 0 ? (
                <p className="py-8 text-sm text-[var(--muted)] leading-relaxed">
                  {t.scopeBuilder.emptyHint}
                </p>
              ) : (
                <div className="mt-5 space-y-5">
                  <div className="space-y-1.5 text-xs text-[var(--muted)]">
                    <p>
                      <strong className="font-semibold text-[var(--text)]">
                        {t.scopeBuilder.step2Title.replace(/^02\.\s*/, '')}:
                      </strong>{' '}
                      {activeGoal}
                    </p>
                    <p>
                      <strong className="font-semibold text-[var(--text)]">
                        {t.scopeBuilder.step3Title.replace(/^03\.\s*/, '')}:
                      </strong>{' '}
                      {activeTimeline}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-[var(--text)] mb-2.5">
                      {t.scopeBuilder.includedDeliverables}
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {compiledDeliverables.map((deliv, i) => (
                        <li
                          key={`${deliv}-${i}`}
                          className="flex items-center gap-2 text-xs text-[var(--muted)]"
                        >
                          <Check
                            className="w-3.5 h-3.5 text-[var(--accent-text)] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{deliv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <pre className="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)] p-3.5 text-[11px] leading-relaxed text-[var(--muted)] whitespace-pre-wrap font-sans max-h-36 overflow-y-auto">
                    {formatScopeBuilderMessage({
                      services: selectedTitles,
                      goal: activeGoal,
                      timeline: activeTimeline,
                    })}
                  </pre>
                </div>
              )}

              <div className="mt-6 space-y-3">
                <Button
                  variant="whatsapp"
                  size="lg"
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  disabled={selectedServices.length === 0}
                  className="w-full"
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  <span>{t.scopeBuilder.sendWhatsapp}</span>
                </Button>

                <Button
                  variant="outline"
                  size="md"
                  disabled={selectedServices.length === 0}
                  onClick={handleLoadIntoForm}
                  className="w-full"
                >
                  <span>{t.scopeBuilder.loadIntoForm}</span>
                  <ArrowDownRight
                    className="w-4 h-4 shrink-0"
                    aria-hidden="true"
                  />
                </Button>
              </div>

              <p className="mt-4 text-xs text-[var(--muted)] leading-relaxed">
                {t.scopeBuilder.honestNote}
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    );
  }
);

ScopeBuilderSection.displayName = 'ScopeBuilderSection';

export default ScopeBuilderSection;
