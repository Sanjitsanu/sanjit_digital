import React, { memo, useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Eye,
  Layers,
  LayoutGrid,
  RotateCcw,
  X,
} from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  SITE_CONFIG,
} from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { useModalFocusTrap } from '../hooks/useModalFocusTrap';
import { PortfolioCategory, PortfolioItem } from '../types';
import { scrollToSectionId } from '../utils/navigation';
import { buildPortfolioWhatsAppUrl } from '../utils/whatsapp';
import { Button } from './Button';
import { ImageWithFallback } from './ImageWithFallback';
import { WhatsAppButton } from './WhatsAppButton';

const CATEGORY_TO_SERVICE: Record<Exclude<PortfolioCategory, 'All'>, string> = {
  'Meta Ads': 'Meta Ads',
  'Google Ads': 'Google Ads',
  'Video Editing': 'Video Editing',
  'Graphic Design': 'Graphic Design',
  'Website Development': 'Website Development',
  'App Development': 'App Development',
  'Social Media Marketing': 'Social Media Marketing',
};

const ConceptGraphicPreview: React.FC<{
  type: PortfolioItem['visualType'];
  title: string;
}> = memo(({ type, title }) => {
  if (type === 'meta-ads-preview') {
    return (
      <div
        role="img"
        aria-label={`${title} demo preview`}
        className="w-full h-full bg-[var(--bg-elevated)] p-5 flex items-center justify-center theme-smooth"
      >
        <div className="w-full max-w-[265px] rounded-xl glass-surface p-3.5">
          <div className="flex items-center justify-between mb-2.5">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 aspect-square rounded-full overflow-hidden bg-[#060D1F] ring-1 ring-[var(--accent)]/45 shrink-0">
                <img
                  src={SITE_CONFIG.logoUrl}
                  alt=""
                  width={24}
                  height={24}
                  decoding="async"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover scale-[1.09]"
                />
              </div>
              <div className="space-y-1">
                <div className="w-20 h-2 rounded bg-[var(--text)]/70" />
                <div className="w-12 h-1.5 rounded bg-[var(--muted)]/40" />
              </div>
            </div>
            <span className="text-[10px] text-[var(--muted)]">Sponsored</span>
          </div>
          <div className="h-24 rounded-lg bg-[var(--accent-soft)] border border-[var(--border)] flex flex-col items-center justify-center px-3 text-center">
            <span className="text-xs font-bold text-[var(--accent-text)]">
              Meta Feed &amp; Reel Creative
            </span>
            <span className="text-[10px] text-[var(--muted)] mt-1">
              Audience Targeting · Instant Form
            </span>
          </div>
          <div className="mt-2.5 flex items-center justify-between pt-2 border-t border-[var(--border)]">
            <span className="text-[10px] font-medium text-[var(--muted)]">
              WhatsApp Lead Funnel
            </span>
            <span className="px-2 py-0.5 rounded bg-[var(--accent)] text-[10px] font-semibold text-[var(--accent-fg)]">
              Learn More
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'google-ads-preview') {
    return (
      <div
        role="img"
        aria-label={`${title} demo preview`}
        className="w-full h-full bg-[var(--bg-elevated)] p-5 flex items-center justify-center theme-smooth"
      >
        <div className="w-full max-w-[275px] space-y-2.5">
          <div className="rounded-lg glass-surface px-3 py-2 flex items-center justify-between">
            <span className="text-[11px] text-[var(--muted)] truncate">
              business digital solutions near me
            </span>
            <span className="text-[10px] font-bold text-[var(--accent-text)]">
              Search
            </span>
          </div>
          <div className="rounded-xl glass-surface p-3.5">
            <p className="text-[10px] font-semibold text-[var(--muted)]">
              Sponsored · Google Search Demo
            </p>
            <p className="text-xs font-bold text-[var(--accent-text)] mt-1">
              Targeted Search Campaigns — Book Strategy Call
            </p>
            <div className="mt-2 space-y-1">
              <div className="w-full h-1.5 rounded bg-[var(--muted)]/30" />
              <div className="w-4/5 h-1.5 rounded bg-[var(--muted)]/30" />
            </div>
            <div className="mt-3 pt-2 border-t border-[var(--border)] flex items-center gap-2.5 text-[10px] font-medium text-[var(--accent-text)]">
              <span>Services</span>
              <span>·</span>
              <span>Consultation</span>
              <span>·</span>
              <span>WhatsApp</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${title} demo preview`}
      className="w-full h-full bg-[var(--bg-elevated)] p-5 flex items-center justify-center theme-smooth"
    >
      <div className="w-full max-w-[250px] rounded-xl glass-surface p-3">
        <div className="flex items-center justify-between text-[10px] text-[var(--muted)] mb-2.5">
          <span className="font-semibold text-[var(--text)]">
            Social Content Grid
          </span>
          <span>9-Post System</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((cell) => (
            <div
              key={cell}
              className={`aspect-square rounded-md flex items-center justify-center text-[10px] font-bold tabular-nums ${
                cell % 2 === 1
                  ? 'bg-[var(--accent)] text-[var(--accent-fg)]'
                  : 'bg-[var(--bg)] text-[var(--accent-text)] border border-[var(--border)]'
              }`}
            >
              {String(cell).padStart(2, '0')}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
});
ConceptGraphicPreview.displayName = 'ConceptGraphicPreview';

// Unified responsive coverflow classes — center card renders cleanly on both mobile & desktop with zero duplicate DOM (#13)
const COVERFLOW_CLASSES_3D: Record<number, string> = {
  [-2]: 'hidden sm:flex sm:absolute z-10 opacity-30 sm:[transform:translate3d(-520px,0px,-300px)_rotateY(46deg)_scale(0.82)] cursor-pointer select-none',
  [-1]: 'hidden sm:flex sm:absolute z-[15] opacity-70 sm:[transform:translate3d(-275px,0px,-155px)_rotateY(24deg)_scale(0.9)] cursor-pointer select-none',
  [0]: 'flex relative sm:absolute z-20 opacity-100 sm:[transform:translate3d(0px,0px,0px)_rotateY(0deg)_scale(1)] border-[var(--accent)] shadow-[0_24px_56px_-16px_var(--glow)]',
  [1]: 'hidden sm:flex sm:absolute z-[15] opacity-70 sm:[transform:translate3d(275px,0px,-155px)_rotateY(-24deg)_scale(0.9)] cursor-pointer select-none',
  [2]: 'hidden sm:flex sm:absolute z-10 opacity-30 sm:[transform:translate3d(520px,0px,-300px)_rotateY(-46deg)_scale(0.82)] cursor-pointer select-none',
};

const COVERFLOW_CLASSES_REDUCED: Record<number, string> = {
  [-2]: 'hidden sm:flex sm:absolute z-10 opacity-30 sm:-translate-x-[210%] sm:scale-90 cursor-pointer select-none',
  [-1]: 'hidden sm:flex sm:absolute z-[15] opacity-70 sm:-translate-x-[106%] sm:scale-95 cursor-pointer select-none',
  [0]: 'flex relative sm:absolute z-20 opacity-100 translate-x-0 scale-100 border-[var(--accent)] shadow-[0_24px_56px_-16px_var(--glow)]',
  [1]: 'hidden sm:flex sm:absolute z-[15] opacity-70 sm:translate-x-[106%] sm:scale-95 cursor-pointer select-none',
  [2]: 'hidden sm:flex sm:absolute z-10 opacity-30 sm:translate-x-[210%] sm:scale-90 cursor-pointer select-none',
};

interface PortfolioCarouselProps {
  reducedMotion?: boolean;
  onSelectForForm: (serviceTitle: string, details?: string) => void;
}

export const PortfolioCarousel: React.FC<PortfolioCarouselProps> = memo(
  ({ reducedMotion = false, onSelectForForm }) => {
    const { t } = useLanguage();
    const [selectedCategory, setSelectedCategory] =
      useState<PortfolioCategory>('All');
    const [activeIndex, setActiveIndex] = useState(0);
    const [viewMode, setViewMode] = useState<'carousel' | 'grid'>('carousel');
    const [activeConcept, setActiveConcept] = useState<PortfolioItem | null>(
      null
    );
    const touchStartXRef = useRef<number | null>(null);
    const modalDialogRef = useRef<HTMLDivElement>(null);

    const closeModal = useCallback(() => setActiveConcept(null), []);

    useModalFocusTrap(Boolean(activeConcept), closeModal, modalDialogRef);

    const filteredItems =
      selectedCategory === 'All'
        ? PORTFOLIO_ITEMS
        : PORTFOLIO_ITEMS.filter((item) => item.category === selectedCategory);

    const total = filteredItems.length;
    const safeIndex = total > 0 ? activeIndex % total : 0;

    const handleCategoryChange = (category: PortfolioCategory) => {
      setSelectedCategory(category);
      setActiveIndex(0);
    };

    const handleTabKeyDown = (
      e: React.KeyboardEvent<HTMLButtonElement | HTMLAnchorElement>,
      index: number
    ) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      const dir = e.key === 'ArrowRight' ? 1 : -1;
      const nextIdx =
        (index + dir + PORTFOLIO_CATEGORIES.length) %
        PORTFOLIO_CATEGORIES.length;
      const nextCategory = PORTFOLIO_CATEGORIES[nextIdx];
      handleCategoryChange(nextCategory);
      document.getElementById(`portfolio-tab-${nextIdx}`)?.focus();
    };

    const handlePrev = () => {
      if (total <= 1) return;
      setActiveIndex((prev) => (prev - 1 + total) % total);
    };

    const handleNext = () => {
      if (total <= 1) return;
      setActiveIndex((prev) => (prev + 1) % total);
    };

    const computeCircularOffset = (index: number) => {
      if (total <= 1) return 0;
      let diff = index - safeIndex;
      if (diff > total / 2) diff -= total;
      if (diff < -total / 2) diff += total;
      return diff;
    };

    const renderCardBody = (
      item: PortfolioItem,
      isInteractiveCenter: boolean
    ) => {
      const localized = t.portfolio.items[item.id];
      const title = localized?.title ?? item.title;
      const description = localized?.description ?? item.description;

      return (
        <>
          <div>
            <div className="aspect-[4/3] w-full overflow-hidden border-b border-[var(--border)] bg-[var(--bg-elevated)]">
              {item.visualType === 'image' && item.imageUrl ? (
                <ImageWithFallback
                  src={item.imageUrl}
                  alt={`${title} — ${item.category} demo project`}
                  fallbackTitle={title}
                  className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                />
              ) : (
                <ConceptGraphicPreview type={item.visualType} title={title} />
              )}
            </div>

            <div className="p-6">
              {/* Clean unboxed metadata clearly identifying Demo Project with WCAG contrast (#2) */}
              <div className="flex items-center gap-2 text-xs text-[var(--muted)] mb-2">
                <span className="font-semibold text-[var(--accent-text)]">
                  {item.category}
                </span>
                {item.isDemo && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[var(--status-demo)]">
                      {t.portfolio.demoBadge}
                    </span>
                  </>
                )}
              </div>

              <h3 className="font-display text-lg font-bold text-[var(--text)] tracking-tight">
                {title}
              </h3>

              <p className="mt-2 text-sm text-[var(--muted)] leading-relaxed line-clamp-3">
                {description}
              </p>
            </div>
          </div>

        <div className="px-6 pb-6 pt-2 flex flex-wrap items-center gap-2.5">
          {item.projectUrl ? (
            <Button
              variant="primary"
              size="sm"
              href={item.projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={isInteractiveCenter ? 0 : -1}
            >
              <span>{t.portfolio.viewProject}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </Button>
          ) : (
            <Button
              variant="outline"
              size="sm"
              tabIndex={isInteractiveCenter ? 0 : -1}
              onClick={(e) => {
                e.stopPropagation();
                setActiveConcept(item);
              }}
            >
              <Eye className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.portfolio.demoDetails}</span>
            </Button>
          )}

          <Button
            variant="ghost"
            size="sm"
            href={buildPortfolioWhatsAppUrl(item.title, item.category)}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={isInteractiveCenter ? 0 : -1}
            onClick={(e) => e.stopPropagation()}
          >
            <span>{t.portfolio.requestSimilar}</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Button>
        </div>
      </>
      );
    };

    return (
      <section
        id="portfolio"
        className="relative z-10 py-20 sm:py-24 scroll-mt-16 border-b border-[var(--border)] theme-smooth"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-semibold tracking-wide text-[var(--accent-text)] mb-2.5 theme-smooth">
                {t.portfolio.kicker}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text)] [text-wrap:balance] theme-smooth">
                {t.portfolio.title}
              </h2>
              <p className="mt-3.5 text-base sm:text-lg text-[var(--muted)] leading-relaxed theme-smooth">
                {t.portfolio.subtitleStart}{' '}
                <strong className="font-semibold text-[var(--text)]">
                  {t.portfolio.demoStrong}
                </strong>{' '}
                {t.portfolio.subtitleEnd}
              </p>
            </div>

            {/* 3D Carousel vs Grid Switcher */}
            <div className="inline-flex items-center gap-1.5 p-1.5 rounded-2xl glass-surface self-start lg:self-auto shrink-0">
              <Button
                variant={viewMode === 'carousel' ? 'primary' : 'ghost'}
                size="sm"
                disableTilt
                onClick={() => setViewMode('carousel')}
              >
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.portfolio.stage3d}</span>
              </Button>
              <Button
                variant={viewMode === 'grid' ? 'primary' : 'ghost'}
                size="sm"
                disableTilt
                onClick={() => setViewMode('grid')}
              >
                <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.portfolio.gridView}</span>
              </Button>
            </div>
          </div>

          {/* Interactive Category Filter Tabs with WAI-ARIA arrow-key support (#19) */}
          <div
            role="tablist"
            aria-label="Filter portfolio demo projects by category"
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl glass-surface mb-8 w-fit max-w-full"
          >
            {PORTFOLIO_CATEGORIES.map((category, idx) => {
              const isSelected = selectedCategory === category;
              return (
                <Button
                  key={category}
                  id={`portfolio-tab-${idx}`}
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="portfolio-stage-panel"
                  tabIndex={isSelected ? 0 : -1}
                  variant={isSelected ? 'primary' : 'ghost'}
                  size="sm"
                  disableTilt
                  onClick={() => handleCategoryChange(category)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                >
                  {category === 'All' ? t.portfolio.allLabel : category}
                </Button>
              );
            })}
          </div>

          <div id="portfolio-stage-panel" role="tabpanel">
            {viewMode === 'carousel' && total > 0 ? (
              <div>
                {/* Responsive 3D Perspective Coverflow Stage — auto-sizes cleanly on small phones (#13) */}
                <div
                  onTouchStart={(e) => {
                    touchStartXRef.current = e.touches[0]?.clientX ?? null;
                  }}
                  onTouchEnd={(e) => {
                    if (touchStartXRef.current === null) return;
                    const deltaX =
                      (e.changedTouches[0]?.clientX ?? 0) -
                      touchStartXRef.current;
                    if (deltaX > 45) handlePrev();
                    else if (deltaX < -45) handleNext();
                    touchStartXRef.current = null;
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowLeft') handlePrev();
                    if (e.key === 'ArrowRight') handleNext();
                  }}
                  tabIndex={0}
                  aria-roledescription="carousel"
                  aria-label="3D rotating portfolio showcase"
                  className={`relative w-full perspective-1400 flex items-center justify-center overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-2xl py-2 sm:py-0 ${
                    total === 1
                      ? 'min-h-[430px] sm:h-[490px]'
                      : 'min-h-[450px] sm:h-[520px]'
                  }`}
                >
                  {filteredItems.map((item, idx) => {
                    const rawOffset = computeCircularOffset(idx);
                    const roundedOffset = Math.round(rawOffset);
                    if (Math.abs(roundedOffset) > 2) return null;

                    const isCenter = roundedOffset === 0;
                    const posClass = reducedMotion
                      ? COVERFLOW_CLASSES_REDUCED[roundedOffset]
                      : COVERFLOW_CLASSES_3D[roundedOffset];

                    return (
                      <article
                        key={item.id}
                        onClick={() => {
                          if (!isCenter) setActiveIndex(idx);
                        }}
                        className={`group w-full max-w-[350px] sm:w-[370px] sm:max-w-none flex-col justify-between rounded-2xl glass-surface overflow-hidden transition-[transform,opacity,border-color,box-shadow] duration-300 ease-out ${
                          posClass ?? 'hidden'
                        }`}
                      >
                        {renderCardBody(item, isCenter)}
                      </article>
                    );
                  })}
                </div>

                {/* Carousel Controls Bar OR Single-Category Spotlight Reset (#13) */}
                {total > 1 ? (
                  <div className="mt-6 flex items-center justify-center gap-4">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={handlePrev}
                      aria-label={t.portfolio.prevProject}
                    >
                      <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    </Button>

                    <span className="text-xs font-semibold tabular-nums text-[var(--muted)]">
                      {String(safeIndex + 1).padStart(2, '0')} /{' '}
                      {String(total).padStart(2, '0')}
                    </span>

                    <Button
                      variant="outline"
                      size="icon"
                      onClick={handleNext}
                      aria-label={t.portfolio.nextProject}
                    >
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Button>
                  </div>
                ) : (
                  <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-xs text-[var(--muted)]">
                    <span>{t.portfolio.singleMatchNotice}</span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleCategoryChange('All')}
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.portfolio.showAllProjects}</span>
                    </Button>
                  </div>
                )}
              </div>
            ) : (
              /* Standard Responsive Grid View */
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredItems.map((item) => (
                  <article
                    key={item.id}
                    className="group flex flex-col justify-between rounded-2xl glass-surface overflow-hidden hover:border-[var(--accent)] hover:shadow-[0_18px_40px_-14px_var(--glow)] transition-[border-color,box-shadow,transform] duration-200"
                  >
                    {renderCardBody(item, true)}
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Animated & Focus-Trapped Demo Project Scope Modal (#9, #15, #18) */}
        <AnimatePresence>
          {activeConcept && (
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="demo-project-modal-title"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/75"
              onClick={closeModal}
            >
              <motion.div
                ref={modalDialogRef}
                tabIndex={-1}
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-full max-w-lg rounded-2xl glass-surface p-6 sm:p-8 focus:outline-none"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[var(--muted)] mb-1.5">
                      <span className="font-semibold text-[var(--accent-text)]">
                        {activeConcept.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-[var(--status-demo)]">
                        {t.portfolio.demoBadge}
                      </span>
                    </div>
                    <h3
                      id="demo-project-modal-title"
                      className="font-display text-xl font-bold text-[var(--text)]"
                    >
                      {t.portfolio.items[activeConcept.id]?.title ??
                        activeConcept.title}
                    </h3>
                  </div>

                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={closeModal}
                    aria-label={t.portfolio.close}
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </Button>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
                  {t.portfolio.items[activeConcept.id]?.description ??
                    activeConcept.description}
                </p>

                <div className="mt-6 pt-5 border-t border-[var(--border)]">
                  <h4 className="text-xs font-semibold text-[var(--text)] mb-3">
                    {t.portfolio.deliverablesHeading}
                  </h4>
                  <ul className="space-y-2">
                    {(
                      t.portfolio.items[activeConcept.id]?.scopeSummary ??
                      activeConcept.scopeSummary
                    ).map((point, index) => (
                      <li
                        key={point}
                        className="flex items-baseline gap-2.5 text-sm text-[var(--muted)]"
                      >
                        <span className="text-xs font-semibold tabular-nums text-[var(--accent-text)]">
                          {String(index + 1).padStart(2, '0')}.
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-end gap-2.5">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const mappedService =
                        CATEGORY_TO_SERVICE[activeConcept.category];
                      const note = `Interested in a project similar to "${activeConcept.title}" (${activeConcept.category}).`;
                      setActiveConcept(null);
                      onSelectForForm(mappedService, note);
                      scrollToSectionId('contact');
                    }}
                  >
                    <span>{t.portfolio.useInForm}</span>
                    <ArrowDownRight
                      className="w-3.5 h-3.5"
                      aria-hidden="true"
                    />
                  </Button>

                  <WhatsAppButton
                    href={buildPortfolioWhatsAppUrl(
                      activeConcept.title,
                      activeConcept.category
                    )}
                    label={t.portfolio.discussSimilar}
                    variant="whatsapp"
                    size="sm"
                  />
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    );
  }
);

PortfolioCarousel.displayName = 'PortfolioCarousel';
export default PortfolioCarousel;
