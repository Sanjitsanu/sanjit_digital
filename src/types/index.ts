export type ThemeName = 'blue' | 'black' | 'white' | 'red' | 'pink' | 'orange';

export type Language = 'en' | 'hi';

export interface ThemeDefinition {
  id: ThemeName;
  label: string;
  swatch: string;
  swatchSecondary: string;
  isDark: boolean;
  three: {
    bg: string;
    fogDensity: number;
    accent: string;
    accent2: string;
    accentSoft: string;
    hemiSky: string;
    hemiGround: string;
    gridPrimary: string;
    gridSecondary: string;
  };
}

export type PortfolioCategory =
  | 'All'
  | 'Meta Ads'
  | 'Google Ads'
  | 'Video Editing'
  | 'Graphic Design'
  | 'Website Development'
  | 'App Development'
  | 'Social Media Marketing';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  iconName:
    | 'Megaphone'
    | 'Search'
    | 'Film'
    | 'Palette'
    | 'Globe'
    | 'Smartphone'
    | 'Share2';
  deliverables: string[];
  featured?: boolean;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  description: string;
  scopeSummary: string[];
  imageUrl?: string;
  visualType:
    | 'image'
    | 'meta-ads-preview'
    | 'google-ads-preview'
    | 'social-media-preview';
  projectUrl?: string;
  isDemo: boolean;
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconName:
    | 'Lightbulb'
    | 'Compass'
    | 'Cpu'
    | 'Users'
    | 'Sliders'
    | 'Sparkles'
    | 'Layers'
    | 'Target';
}

export interface TestimonialItem {
  id: string;
  quote: string;
  authorLabel: string;
  roleLabel: string;
  serviceTag: string;
  isPlaceholder: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface SocialLinkConfig {
  id: string;
  label: string;
  handle?: string;
  url: string; // Empty string indicates placeholder not yet configured
}

export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  details: string;
}

export interface ContactPrefillPayload {
  service: string;
  details?: string;
  timestamp: number;
}

export type LegalDocType = 'privacy' | 'terms' | null;
