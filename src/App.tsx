/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { CustomCursor } from './components/CustomCursor';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { SceneLoader } from './components/SceneLoader';
import { ServicesSection } from './components/ServicesSection';
import { FloatingWhatsAppButton } from './components/WhatsAppButton';
import { LanguageProvider } from './context/LanguageContext';
import { ContactPrefillPayload, LegalDocType } from './types';
import { scrollToSectionId } from './utils/navigation';
import {
  loadAbout,
  loadCTA,
  loadContactForm,
  loadDigitalAudit,
  loadFAQ,
  loadFooter,
  loadLegalModal,
  loadPortfolio,
  loadProcess,
  loadScopeBuilder,
  loadTestimonials,
  loadTransformation,
  loadWhyChooseUs,
  preloadAllLazySections,
} from './utils/sectionLoader';
import { hydrateThemeAndMetaOnce } from './utils/themeStore';

// Code-split Three.js / R3F WebGL scene off the critical hydration path
const LazyScene = lazy(() => import('./components/three/Scene'));

// Lazy-load below-the-fold sections via shared loader registry
const ScopeBuilderSection = lazy(loadScopeBuilder);
const AboutSection = lazy(loadAbout);
const WhyChooseUs = lazy(loadWhyChooseUs);
const TransformationShowcase = lazy(loadTransformation);
const PortfolioCarousel = lazy(loadPortfolio);
const ProcessSection = lazy(loadProcess);
const DigitalAuditChecklist = lazy(loadDigitalAudit);
const TestimonialsSection = lazy(loadTestimonials);
const CTASection = lazy(loadCTA);
const ContactForm = lazy(loadContactForm);
const FAQ = lazy(loadFAQ);
const Footer = lazy(loadFooter);
const LegalModal = lazy(loadLegalModal);

export default function App() {
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);
  const [sceneReady, setSceneReady] = useState(false);
  const [shouldMountScene, setShouldMountScene] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [contactPrefill, setContactPrefill] =
    useState<ContactPrefillPayload | null>(null);

  useEffect(() => {
    // Synchronize theme DOM attributes & enable smooth 0.4s color transitions after first paint
    hydrateThemeAndMetaOnce();

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handleChange = (e: MediaQueryListEvent) =>
      setReducedMotion(e.matches);
    mq.addEventListener('change', handleChange);

    // If URL has an initial #section hash on load/refresh, resolve lazy sections & align cleanly
    if (window.location.hash && window.location.hash.length > 1) {
      scrollToSectionId(window.location.hash);
    }

    // Mount heavy WebGL chunk strictly after first paint so Hero text & CTAs respond instantly
    let sceneTimerId: number | null = null;
    const sceneRafId = window.requestAnimationFrame(() => {
      sceneTimerId = window.setTimeout(() => {
        setShouldMountScene(true);
      }, 80);
    });

    // Warm below-the-fold chunks later during idle time so they never fight initial paint / WebGL
    const warmChunks = () => {
      void preloadAllLazySections();
    };

    let idleId: number | null = null;
    let timerId: number | null = null;
    const win = window as Window & {
      requestIdleCallback?: (
        cb: () => void,
        opts?: { timeout: number }
      ) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      idleId = win.requestIdleCallback(warmChunks, { timeout: 2600 });
    } else {
      timerId = window.setTimeout(warmChunks, 1200);
    }

    return () => {
      mq.removeEventListener('change', handleChange);
      window.cancelAnimationFrame(sceneRafId);
      if (sceneTimerId !== null) {
        window.clearTimeout(sceneTimerId);
      }
      if (idleId !== null && typeof win.cancelIdleCallback === 'function') {
        win.cancelIdleCallback(idleId);
      }
      if (timerId !== null) {
        window.clearTimeout(timerId);
      }
    };
  }, []);

  const handleSceneReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  const handlePrefillContact = useCallback(
    (service: string, details?: string) => {
      setContactPrefill({
        service,
        details,
        timestamp: Date.now(),
      });
    },
    []
  );

  const handleClearPrefill = useCallback(() => {
    setContactPrefill(null);
  }, []);

  const handleOpenLegal = useCallback((doc: Exclude<LegalDocType, null>) => {
    void loadLegalModal();
    setLegalDoc(doc);
  }, []);

  const handleCloseLegal = useCallback(() => {
    setLegalDoc(null);
  }, []);

  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <div className="relative min-h-screen flex flex-col bg-[var(--bg)] text-[var(--text)] theme-smooth overflow-x-clip">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[var(--accent)] focus:text-[var(--accent-fg)] focus:text-sm focus:font-semibold"
          >
            Skip to main content
          </a>

          {/* Non-blocking 2px top progress bar while WebGL canvas prepares frame 1 */}
          <SceneLoader ready={sceneReady} />

          {/* Desktop-only glowing cursor following active theme color (auto-sleeps at rest) */}
          <CustomCursor reducedMotion={reducedMotion} />

          {/* Lazy-loaded 3D WebGL Background & Scroll-Morphing Hero Experience */}
          {shouldMountScene ? (
            <Suspense
              fallback={
                <div
                  aria-hidden="true"
                  className="fixed inset-0 z-0 pointer-events-none bg-[var(--bg)] theme-smooth"
                />
              }
            >
              <LazyScene
                reducedMotion={reducedMotion}
                onSceneReady={handleSceneReady}
              />
            </Suspense>
          ) : (
            <div
              aria-hidden="true"
              className="fixed inset-0 z-0 pointer-events-none bg-[var(--bg)] theme-smooth"
            />
          )}

          {/* 1. Sticky Navbar subscribed directly to external theme & activeSection stores */}
          <Navbar />

          {/* Ordered Semantic Agency Sections */}
          <main id="main-content" className="relative z-10 flex-1">
            {/* Above-the-fold & immediate scroll sections rendered eagerly for instant zero-CLS first paint */}
            <HeroSection />
            <ServicesSection
              reducedMotion={reducedMotion}
              onSelectService={handlePrefillContact}
            />

            {/* Below-the-fold sections lazy-loaded with ID-preserving reserved heights */}
            <Suspense
              fallback={
                <section
                  id="scope-builder"
                  aria-hidden="true"
                  className="min-h-[680px] scroll-mt-16 border-b border-[var(--border)]"
                />
              }
            >
              <ScopeBuilderSection onPrefillContact={handlePrefillContact} />
            </Suspense>

            <Suspense
              fallback={
                <section
                  id="about"
                  aria-hidden="true"
                  className="min-h-[620px] scroll-mt-16 border-b border-[var(--border)]"
                />
              }
            >
              <AboutSection />
            </Suspense>

            <Suspense
              fallback={
                <div
                  aria-hidden="true"
                  className="min-h-[540px] border-b border-[var(--border)]"
                />
              }
            >
              <WhyChooseUs />
            </Suspense>

            <Suspense
              fallback={
                <div
                  aria-hidden="true"
                  className="min-h-[680px] border-b border-[var(--border)]"
                />
              }
            >
              <TransformationShowcase />
            </Suspense>

            <Suspense
              fallback={
                <section
                  id="portfolio"
                  aria-hidden="true"
                  className="min-h-[820px] scroll-mt-16 border-b border-[var(--border)]"
                />
              }
            >
              <PortfolioCarousel
                reducedMotion={reducedMotion}
                onSelectForForm={handlePrefillContact}
              />
            </Suspense>

            <Suspense
              fallback={
                <section
                  id="process"
                  aria-hidden="true"
                  className="min-h-[520px] scroll-mt-16 border-b border-[var(--border)]"
                />
              }
            >
              <ProcessSection reducedMotion={reducedMotion} />
            </Suspense>

            <Suspense
              fallback={
                <div
                  aria-hidden="true"
                  className="min-h-[620px] border-b border-[var(--border)]"
                />
              }
            >
              <DigitalAuditChecklist />
            </Suspense>

            <Suspense
              fallback={
                <div
                  aria-hidden="true"
                  className="min-h-[480px] border-b border-[var(--border)]"
                />
              }
            >
              <TestimonialsSection />
            </Suspense>

            <Suspense
              fallback={<div aria-hidden="true" className="min-h-[340px]" />}
            >
              <CTASection />
            </Suspense>

            <Suspense
              fallback={
                <section
                  id="contact"
                  aria-hidden="true"
                  className="min-h-[840px] scroll-mt-16 border-t border-b border-[var(--border)]"
                />
              }
            >
              <ContactForm
                prefill={contactPrefill}
                onClearPrefill={handleClearPrefill}
              />
            </Suspense>

            <Suspense
              fallback={
                <section
                  id="faq"
                  aria-hidden="true"
                  className="min-h-[580px] scroll-mt-16 border-b border-[var(--border)]"
                />
              }
            >
              <FAQ />
            </Suspense>
          </main>

          {/* Footer */}
          <Suspense
            fallback={<footer aria-hidden="true" className="min-h-[380px]" />}
          >
            <Footer onOpenLegal={handleOpenLegal} />
          </Suspense>

          {/* Context-Aware Persistent Floating WhatsApp Button subscribed directly to activeSection store */}
          <FloatingWhatsAppButton />

          {legalDoc && (
            <Suspense fallback={null}>
              <LegalModal activeDoc={legalDoc} onClose={handleCloseLegal} />
            </Suspense>
          )}
        </div>
      </MotionConfig>
    </LanguageProvider>
  );
}
