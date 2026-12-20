/**
 * Centralized lazy chunk loaders for below-the-fold sections.
 * Allows both idle background preloading and zero-jump navbar anchor navigation.
 */

let sectionsResolved = false;
let preloadPromise: Promise<unknown[]> | null = null;

export const loadScopeBuilder = () =>
  import('../components/ScopeBuilderSection');
export const loadAbout = () => import('../components/AboutSection');
export const loadWhyChooseUs = () => import('../components/WhyChooseUs');
export const loadTransformation = () =>
  import('../components/TransformationShowcase');
export const loadPortfolio = () => import('../components/PortfolioCarousel');
export const loadProcess = () => import('../components/ProcessSection');
export const loadDigitalAudit = () =>
  import('../components/DigitalAuditChecklist');
export const loadTestimonials = () =>
  import('../components/TestimonialsSection');
export const loadCTA = () => import('../components/CTASection');
export const loadContactForm = () => import('../components/ContactForm');
export const loadFAQ = () => import('../components/FAQ');
export const loadFooter = () => import('../components/Footer');
export const loadLegalModal = () => import('../components/LegalModal');

export function areLazySectionsLoaded(): boolean {
  return sectionsResolved;
}

export function preloadAllLazySections(): Promise<unknown[]> {
  if (!preloadPromise) {
    preloadPromise = Promise.all([
      loadScopeBuilder(),
      loadAbout(),
      loadWhyChooseUs(),
      loadTransformation(),
      loadPortfolio(),
      loadProcess(),
      loadDigitalAudit(),
      loadTestimonials(),
      loadCTA(),
      loadContactForm(),
      loadFAQ(),
      loadFooter(),
    ]).then((mods) => {
      sectionsResolved = true;
      return mods;
    });
  }
  return preloadPromise;
}
