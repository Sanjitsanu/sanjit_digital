import React, { memo, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Check, GripVertical, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Button } from './Button';

type ShowcaseMode = 'web' | 'creative';

/**
 * Interactive Before / After Transformation Slider with rAF-driven zero-re-render dragging
 * and radial-gradient ambient glow (no expensive blur-3xl filter over WebGL).
 */
export const TransformationShowcase: React.FC = memo(() => {
  const { t } = useLanguage();
  const [mode, setMode] = useState<ShowcaseMode>('web');
  const [splitPct, setSplitPct] = useState<number>(54);
  const stageRef = useRef<HTMLDivElement>(null);
  const cachedRectRef = useRef<DOMRect | null>(null);
  const draggingRef = useRef(false);
  const currentPctRef = useRef<number>(54);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    return () => window.cancelAnimationFrame(rafRef.current);
  }, []);

  useLayoutEffect(() => {
    currentPctRef.current = splitPct;
    stageRef.current?.style.setProperty('--split-pct', `${splitPct}%`);
  }, [splitPct]);

  const schedulePctUpdate = (clientX: number, commitState: boolean) => {
    const rect = cachedRectRef.current;
    if (!rect || rect.width <= 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(8, Math.min(92, Math.round(raw)));
    currentPctRef.current = clamped;

    window.cancelAnimationFrame(rafRef.current);
    rafRef.current = window.requestAnimationFrame(() => {
      stageRef.current?.style.setProperty('--split-pct', `${clamped}%`);
      if (commitState) {
        setSplitPct(clamped);
      }
    });
  };

  const activeData = t.transformation.tabs[mode];

  return (
    <section
      aria-labelledby="transformation-heading"
      className="sgd-cv-auto relative z-10 py-20 sm:py-24 border-b border-[var(--border)] theme-smooth"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-semibold mb-2.5">
              <span className="text-[var(--accent-text)]">
                {t.transformation.kicker}
              </span>
              <span aria-hidden="true" className="text-[var(--muted)]">
                ·
              </span>
              <span className="text-[var(--status-demo)]">
                {t.transformation.demoTag}
              </span>
            </div>
            <h2
              id="transformation-heading"
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text)] [text-wrap:balance] theme-smooth"
            >
              {t.transformation.title}
            </h2>
            <p className="mt-3.5 text-base sm:text-lg text-[var(--muted)] leading-relaxed theme-smooth">
              {t.transformation.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t.transformation.kicker}
            className="inline-flex items-center gap-1.5 p-1.5 rounded-2xl glass-surface self-start lg:self-auto shrink-0"
          >
            <Button
              role="tab"
              aria-selected={mode === 'web'}
              variant={mode === 'web' ? 'primary' : 'ghost'}
              size="sm"
              disableTilt
              onClick={() => setMode('web')}
            >
              {t.transformation.tabs.web.tabLabel}
            </Button>
            <Button
              role="tab"
              aria-selected={mode === 'creative'}
              variant={mode === 'creative' ? 'primary' : 'ghost'}
              size="sm"
              disableTilt
              onClick={() => setMode('creative')}
            >
              {t.transformation.tabs.creative.tabLabel}
            </Button>
          </div>
        </div>

        <div className="rounded-3xl glass-surface p-4 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 px-1">
            <div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text)]">
                {activeData.title}
              </h3>
              <p className="text-xs sm:text-sm text-[var(--muted)] mt-0.5">
                {activeData.summary}
              </p>
            </div>
            <span className="text-xs text-[var(--muted)]">
              {t.transformation.dragHint}
            </span>
          </div>

          <div
            className="sm:hidden grid grid-cols-3 gap-1.5 mb-3"
            role="group"
            aria-label={t.transformation.dragHint}
          >
            <Button
              variant={splitPct <= 25 ? 'primary' : 'outline'}
              size="sm"
              disableTilt
              onClick={() => setSplitPct(12)}
            >
              {t.transformation.mobileBefore}
            </Button>
            <Button
              variant={splitPct > 25 && splitPct < 75 ? 'primary' : 'outline'}
              size="sm"
              disableTilt
              onClick={() => setSplitPct(50)}
            >
              {t.transformation.mobileSplit}
            </Button>
            <Button
              variant={splitPct >= 75 ? 'primary' : 'outline'}
              size="sm"
              disableTilt
              onClick={() => setSplitPct(88)}
            >
              {t.transformation.mobileAfter}
            </Button>
          </div>

          <div
            ref={stageRef}
            role="slider"
            tabIndex={0}
            aria-label={`${activeData.title} comparison slider`}
            aria-valuemin={8}
            aria-valuemax={92}
            aria-valuenow={splitPct}
            onPointerDown={(e) => {
              if (!stageRef.current) return;
              draggingRef.current = true;
              cachedRectRef.current = stageRef.current.getBoundingClientRect();
              (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
              schedulePctUpdate(e.clientX, false);
            }}
            onPointerMove={(e) => {
              if (!draggingRef.current) return;
              schedulePctUpdate(e.clientX, false);
            }}
            onPointerUp={() => {
              if (!draggingRef.current) return;
              draggingRef.current = false;
              setSplitPct(currentPctRef.current);
            }}
            onPointerCancel={() => {
              if (!draggingRef.current) return;
              draggingRef.current = false;
              setSplitPct(currentPctRef.current);
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') {
                e.preventDefault();
                setSplitPct((p) => Math.max(8, p - 5));
              } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                setSplitPct((p) => Math.min(92, p + 5));
              }
            }}
            className="relative min-h-[380px] sm:min-h-[360px] rounded-2xl overflow-hidden border border-[var(--border)] select-none cursor-ew-resize touch-pan-y focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            {/* Base Layer (Right Side Visible): BEFORE */}
            <div className="absolute inset-0 bg-slate-900/95 text-slate-300 p-4 sm:p-10 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-semibold text-slate-400">
                  {t.transformation.demoTag}
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                  {t.transformation.beforeLabel}
                </span>
              </div>

              <div className="max-w-xl ml-auto text-right space-y-3 sm:space-y-4">
                <div className="inline-block rounded-md border border-slate-700 bg-slate-800/80 px-3 py-1.5 sm:px-4 sm:py-2 text-[11px] sm:text-xs text-slate-400">
                  {activeData.beforeBadge}
                </div>
                <h4 className="font-sans text-xl sm:text-2xl font-semibold text-slate-300">
                  {activeData.beforeHeading}
                </h4>
                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
                  {activeData.beforePoints.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-center justify-end gap-2"
                    >
                      <span>{pt}</span>
                      <X
                        className="w-4 h-4 text-red-400 shrink-0"
                        aria-hidden="true"
                      />
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-3 gap-2 opacity-40">
                <div className="h-2.5 rounded bg-slate-700" />
                <div className="h-2.5 rounded bg-slate-700" />
                <div className="h-2.5 rounded bg-slate-700" />
              </div>
            </div>

            {/* Clipped Foreground Layer (Left Side Visible): AFTER */}
            <div className="sgd-split-clip absolute inset-0 bg-[var(--bg-elevated)] text-[var(--text)] p-4 sm:p-10 flex flex-col justify-between">
              {/* Zero-cost radial glow instead of blur-3xl */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 sgd-ambient-glow-tl"
              />

              <div className="relative flex items-center justify-between gap-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
                  {t.transformation.afterLabel}
                </span>
              </div>

              <div className="relative max-w-xl space-y-3 sm:space-y-4">
                <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold text-[var(--accent-text)]">
                  <span>{activeData.afterBadge}</span>
                </div>
                <h4 className="font-display text-xl sm:text-2xl font-bold text-[var(--text)]">
                  {activeData.afterHeading}
                </h4>
                <ul className="space-y-2.5 text-xs sm:text-sm text-[var(--muted)]">
                  {activeData.afterPoints.map((pt) => (
                    <li key={pt} className="flex items-center gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-[var(--accent)] text-[var(--accent-fg)] flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3" aria-hidden="true" />
                      </span>
                      <span className="text-[var(--text)] font-medium">
                        {pt}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative flex items-center gap-3">
                <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[var(--accent)] text-[var(--accent-fg)] shadow-[0_6px_18px_-4px_var(--glow)]">
                  {t.transformation.standardBadge}
                </span>
              </div>
            </div>

            {/* Vertical Divider & Draggable Handle */}
            <div
              aria-hidden="true"
              className="sgd-split-handle pointer-events-none absolute inset-y-0 -translate-x-1/2 z-20 flex items-center"
            >
              <div className="h-full w-[2px] bg-[var(--accent)] shadow-[0_0_14px_var(--glow)]" />
              <div className="absolute left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[var(--accent)] text-[var(--accent-fg)] shadow-[0_8px_24px_var(--glow)] ring-4 ring-[var(--bg)] flex items-center justify-center">
                <GripVertical className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

TransformationShowcase.displayName = 'TransformationShowcase';

export default TransformationShowcase;
