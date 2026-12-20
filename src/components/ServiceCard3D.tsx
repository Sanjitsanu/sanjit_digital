import React, { memo, useEffect, useRef } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Film,
  Globe,
  Megaphone,
  Palette,
  Search,
  Share2,
  Smartphone,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ServiceItem } from '../types';
import { scrollToSectionId } from '../utils/navigation';
import { buildServiceWhatsAppUrl } from '../utils/whatsapp';
import { Button } from './Button';

const ICON_MAP = {
  Megaphone,
  Search,
  Film,
  Palette,
  Globe,
  Smartphone,
  Share2,
};

interface ServiceCard3DProps {
  service: ServiceItem;
  isFullSpan?: boolean;
  reducedMotion?: boolean;
  onSelectForForm: (serviceTitle: string) => void;
}

/**
 * Interactive 3D perspective tilt card with zero React re-renders during pointer movement.
 * Caches rect on pointerenter and updates CSS variables inside requestAnimationFrame.
 */
export const ServiceCard3D: React.FC<ServiceCard3DProps> = memo(
  ({ service, isFullSpan = false, reducedMotion = false, onSelectForForm }) => {
    const { t } = useLanguage();
    const Icon = ICON_MAP[service.iconName];
    const cardRef = useRef<HTMLElement>(null);
    const cachedRectRef = useRef<DOMRect | null>(null);
    const rafIdRef = useRef<number>(0);

    useEffect(() => {
      return () => window.cancelAnimationFrame(rafIdRef.current);
    }, []);

    const localized = t.services.items[service.id];
    const displayTitle = localized ? localized.title : service.title;
    const displayDesc = localized ? localized.description : service.description;
    const displayDeliverables = localized
      ? localized.deliverables
      : service.deliverables;

    const handlePointerEnter = (e: React.PointerEvent<HTMLElement>) => {
      if (reducedMotion || e.pointerType === 'touch' || !cardRef.current) {
        return;
      }
      cachedRectRef.current = cardRef.current.getBoundingClientRect();
      cardRef.current.setAttribute('data-hovered', 'true');
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
      if (reducedMotion || e.pointerType === 'touch' || !cardRef.current) {
        return;
      }
      const cx = e.clientX;
      const cy = e.clientY;
      window.cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = window.requestAnimationFrame(() => {
        const el = cardRef.current;
        const rect = cachedRectRef.current;
        if (!el || !rect || rect.width <= 0 || rect.height <= 0) return;

        const relX = Math.max(0, Math.min(1, (cx - rect.left) / rect.width));
        const relY = Math.max(0, Math.min(1, (cy - rect.top) / rect.height));

        const maxDeg = isFullSpan ? 4.0 : 7.5;
        const rotateY = (relX - 0.5) * maxDeg * 2;
        const rotateX = (0.5 - relY) * maxDeg * 2;

        el.style.setProperty('--card-rx', `${rotateX.toFixed(2)}deg`);
        el.style.setProperty('--card-ry', `${rotateY.toFixed(2)}deg`);
        el.style.setProperty('--glow-x', `${Math.round(relX * 100)}%`);
        el.style.setProperty('--glow-y', `${Math.round(relY * 100)}%`);
      });
    };

    const handlePointerLeave = () => {
      window.cancelAnimationFrame(rafIdRef.current);
      cachedRectRef.current = null;
      const el = cardRef.current;
      if (el) {
        el.setAttribute('data-hovered', 'false');
        el.style.setProperty('--card-rx', '0deg');
        el.style.setProperty('--card-ry', '0deg');
      }
    };

    const whatsappHref = buildServiceWhatsAppUrl(service.title);

    const handlePlanProject = () => {
      onSelectForForm(service.title);
      scrollToSectionId('contact');
    };

    return (
      <div className="perspective-1000 h-full">
        <article
          ref={cardRef}
          data-hovered="false"
          onPointerEnter={handlePointerEnter}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className={`group relative h-full preserve-3d flex flex-col justify-between rounded-2xl glass-surface sgd-tilt-card p-6 sm:p-7 ${
            isFullSpan ? 'lg:flex-row lg:items-center lg:gap-10' : ''
          }`}
        >
          {/* Dynamic Theme-Colored Cursor Glow Layer controlled via CSS [data-hovered="true"] */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl sgd-tilt-glow"
          />

          <div
            className={`relative preserve-3d ${isFullSpan ? 'lg:flex-1' : ''}`}
          >
            <div className="flex items-center justify-between gap-4 mb-5">
              <div className="sgd-tilt-icon relative w-12 h-12 rounded-xl bg-[var(--accent-soft)] border border-[var(--border)] text-[var(--accent-text)] group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-fg)] group-hover:border-[var(--accent)] shadow-[0_8px_20px_-6px_var(--glow)] flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>

              <span className="text-xs font-semibold tabular-nums text-[var(--muted)]">
                {service.index}
              </span>
            </div>

            <h3 className="sgd-tilt-title font-display text-xl font-bold text-[var(--text)] tracking-tight">
              {displayTitle}
            </h3>

            <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[var(--muted)] max-w-[62ch]">
              {displayDesc}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--muted)]">
              {displayDeliverables.map((item, idx) => (
                <React.Fragment key={item}>
                  {idx > 0 && <span aria-hidden="true">·</span>}
                  <span>{item}</span>
                </React.Fragment>
              ))}
            </div>
          </div>

          <div
            className={`sgd-tilt-cta relative flex flex-wrap items-center gap-2.5 ${
              isFullSpan
                ? 'mt-6 lg:mt-0 lg:shrink-0'
                : 'mt-6 pt-5 border-t border-[var(--border)]'
            }`}
          >
            <Button
              variant="primary"
              size="sm"
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t.services.getStarted} — ${service.title} on WhatsApp`}
              className="px-4 py-2.5"
            >
              <span>{t.services.getStarted}</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={handlePlanProject}
              aria-label={`${t.services.planScope} — ${service.title}`}
              className="px-3.5 py-2.5 text-[var(--accent-text)]"
            >
              <span>{t.services.planScope}</span>
              <ArrowDownRight
                className="w-3.5 h-3.5 shrink-0"
                aria-hidden="true"
              />
            </Button>
          </div>
        </article>
      </div>
    );
  }
);

ServiceCard3D.displayName = 'ServiceCard3D';
