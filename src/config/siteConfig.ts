import heroStudioImg from '../assets/images/hero_digital_studio.webp';
import portfolioWebImg from '../assets/images/portfolio_web_platform.webp';
import portfolioAppImg from '../assets/images/portfolio_mobile_app.webp';
import portfolioBrandImg from '../assets/images/portfolio_brand_design.webp';
import portfolioVideoImg from '../assets/images/portfolio_video_studio.webp';
import logoMarkImg from '../assets/images/sgd_logo_mark.webp';
import {
  FAQItem,
  FeatureItem,
  PortfolioCategory,
  PortfolioItem,
  ProcessStep,
  ServiceItem,
  SocialLinkConfig,
  TestimonialItem,
  ThemeDefinition,
  ThemeName,
} from '../types';

export const THEME_STORAGE_KEY = 'sgd-color-theme';

/**
 * Multi-Color Theme System Configuration (6 Curated Agency Themes).
 * Used by both UI switchers and the Three.js scene for smooth color lerping.
 */
export const THEMES: ThemeDefinition[] = [
  {
    id: 'blue',
    label: 'Blue',
    swatch: '#2563EB',
    swatchSecondary: '#60A5FA',
    isDark: true,
    three: {
      bg: '#0B1220',
      fogDensity: 0.042,
      accent: '#2563EB',
      accent2: '#60A5FA',
      accentSoft: '#93C5FD',
      hemiSky: '#60A5FA',
      hemiGround: '#0B1220',
      gridPrimary: '#1D4ED8',
      gridSecondary: '#111C2E',
    },
  },
  {
    id: 'black',
    label: 'Black',
    swatch: '#0A0A0A',
    swatchSecondary: '#FFFFFF',
    isDark: true,
    three: {
      bg: '#000000',
      fogDensity: 0.045,
      accent: '#FFFFFF',
      accent2: '#A1A1AA',
      accentSoft: '#E4E4E7',
      hemiSky: '#E4E4E7',
      hemiGround: '#000000',
      gridPrimary: '#52525B',
      gridSecondary: '#18181B',
    },
  },
  {
    id: 'white',
    label: 'White',
    swatch: '#FFFFFF',
    swatchSecondary: '#2563EB',
    isDark: false,
    three: {
      bg: '#F8FAFC',
      fogDensity: 0.032,
      accent: '#2563EB',
      accent2: '#60A5FA',
      accentSoft: '#DBEAFE',
      hemiSky: '#DBEAFE',
      hemiGround: '#E2E8F0',
      gridPrimary: '#93C5FD',
      gridSecondary: '#E2E8F0',
    },
  },
  {
    id: 'red',
    label: 'Red',
    swatch: '#EF4444',
    swatchSecondary: '#B91C1C',
    isDark: true,
    three: {
      bg: '#0F0709',
      fogDensity: 0.043,
      accent: '#EF4444',
      accent2: '#B91C1C',
      accentSoft: '#FCA5A5',
      hemiSky: '#F87171',
      hemiGround: '#0F0709',
      gridPrimary: '#B91C1C',
      gridSecondary: '#241014',
    },
  },
  {
    id: 'pink',
    label: 'Pink',
    swatch: '#EC4899',
    swatchSecondary: '#F9A8D4',
    isDark: true,
    three: {
      bg: '#110710',
      fogDensity: 0.043,
      accent: '#EC4899',
      accent2: '#F9A8D4',
      accentSoft: '#FBCFE8',
      hemiSky: '#F472B6',
      hemiGround: '#110710',
      gridPrimary: '#BE185D',
      gridSecondary: '#261023',
    },
  },
  {
    id: 'orange',
    label: 'Orange',
    swatch: '#F97316',
    swatchSecondary: '#FDBA74',
    isDark: true,
    three: {
      bg: '#110A05',
      fogDensity: 0.043,
      accent: '#F97316',
      accent2: '#FDBA74',
      accentSoft: '#FED7AA',
      hemiSky: '#FB923C',
      hemiGround: '#110A05',
      gridPrimary: '#C2410C',
      gridSecondary: '#26170C',
    },
  },
];

export const THEME_MAP: Record<ThemeName, ThemeDefinition> = THEMES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<ThemeName, ThemeDefinition>
);

/**
 * Single source-of-truth configuration for Smart Global Digital.
 * Edit contact details, social profile links/placeholders, portfolio demos, and themes here.
 */
export const SITE_CONFIG = {
  businessName: 'Smart Global Digital',
  logoUrl: logoMarkImg,
  ogLogoUrl:
    '/assets/aistudio/WhatsApp_Image_2026-10-25_at_9.07.18_PM_0d7f0ca2.jpeg',
  tagline: 'Digital Marketing, Creative Design, and Technology Agency',
  whatsappDisplay: '+91 9942115446',
  whatsappNumber: '919942115446',
  whatsappBaseUrl: 'https://wa.me/919942115446',
  defaultWhatsappMessage:
    'Hello Smart Global Digital! I am interested in your digital services. Please share more details.',
  // Configurable email — set to '' to render a labeled placeholder instead
  businessEmail: 'smartglobaldigital26@gmail.com',
  // Official social profiles (set url to '' for any platform to render a labeled placeholder)
  socialLinks: [
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@smartglobaldigital',
      url: 'https://www.instagram.com/smartglobaldigital',
    },
    {
      id: 'facebook',
      label: 'Facebook',
      handle: 'Smart Global Digital',
      url: 'https://www.facebook.com/share/19sM2hwHRB/',
    },
    {
      id: 'telegram',
      label: 'Telegram',
      handle: 't.me/smartglobaldigital',
      url: 'https://t.me/smartglobaldigital',
    },
    {
      id: 'youtube',
      label: 'YouTube',
      handle: '@smartglobaldigital',
      url: 'https://www.youtube.com/@smartglobaldigital',
    },
  ] as SocialLinkConfig[],
  assets: {
    aboutStudioImage: heroStudioImg,
  },
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
] as const;

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'meta-ads',
    index: '01',
    title: 'Meta Ads',
    description:
      'Reach the right audience and generate meaningful leads through strategic Facebook and Instagram advertising campaigns.',
    iconName: 'Megaphone',
    deliverables: ['Audience Targeting', 'Creative Testing', 'Lead Funnels'],
    featured: true,
  },
  {
    id: 'google-ads',
    index: '02',
    title: 'Google Ads',
    description:
      'Connect with customers actively searching for your products and services through targeted Google advertising campaigns.',
    iconName: 'Search',
    deliverables: ['Search Intent', 'Conversion Setup', 'Campaign Structure'],
  },
  {
    id: 'video-editing',
    index: '03',
    title: 'Video Editing',
    description:
      'Transform raw footage into engaging videos for Instagram Reels, YouTube, advertisements, and social media.',
    iconName: 'Film',
    deliverables: ['Reels & Shorts', 'Ad Cutdowns', 'Motion Captions'],
  },
  {
    id: 'graphic-design',
    index: '04',
    title: 'Graphic Design',
    description:
      'Create eye-catching graphics, social media creatives, promotional banners, advertisements, and brand visuals.',
    iconName: 'Palette',
    deliverables: ['Brand Visuals', 'Ad Creatives', 'Social Graphics'],
  },
  {
    id: 'website-development',
    index: '05',
    title: 'Website Development',
    description:
      'Build modern, responsive, fast-loading websites that showcase your business and support your digital goals.',
    iconName: 'Globe',
    deliverables: ['3D & Modern UI', 'Responsive Speed', 'SEO Architecture'],
    featured: true,
  },
  {
    id: 'app-development',
    index: '06',
    title: 'App Development',
    description:
      'Develop user-friendly mobile applications tailored to your business requirements and customer needs.',
    iconName: 'Smartphone',
    deliverables: ['Intuitive Mobile UX', 'Cross-Platform', 'Clean Architecture'],
  },
  {
    id: 'social-media-marketing',
    index: '07',
    title: 'Social Media Marketing',
    description:
      'Strengthen your online presence through content planning, social media management, audience engagement, and growth-focused strategies.',
    iconName: 'Share2',
    deliverables: ['Content Planning', 'Account Management', 'Audience Growth'],
  },
];

export const ABOUT_APPROACH_POINTS: string[] = [
  'Understanding business goals, target audience, and positioning.',
  'Developing suitable digital strategies matched to your requirements.',
  'Creating engaging visual content across static, motion, and interactive formats.',
  'Building modern web and mobile digital experiences.',
  'Supporting continuous improvement through structured review.',
];

export const ABOUT_FEATURES: FeatureItem[] = [
  {
    id: 'creative-thinking',
    title: 'Creative Thinking',
    description:
      'Distinctive visual direction and clear storytelling crafted to capture attention cleanly.',
    iconName: 'Lightbulb',
  },
  {
    id: 'strategic-planning',
    title: 'Strategic Planning',
    description:
      'Structured campaign and product roadmaps aligned directly with your business priorities.',
    iconName: 'Compass',
  },
  {
    id: 'modern-technology',
    title: 'Modern Technology',
    description:
      'Fast, interactive web and mobile architectures built for usability and performance.',
    iconName: 'Cpu',
  },
  {
    id: 'client-focused',
    title: 'Client-Focused Solutions',
    description:
      'Transparent communication and tailored deliverables shaped around your specific scope.',
    iconName: 'Users',
  },
];

export const WHY_CHOOSE_US_DATA: FeatureItem[] = [
  {
    id: 'customized-solutions',
    title: 'Customized Solutions',
    description:
      'Every business has different goals, so solutions should match its requirements.',
    iconName: 'Sliders',
  },
  {
    id: 'creative-approach',
    title: 'Creative Approach',
    description: 'Combine attractive design with meaningful communication.',
    iconName: 'Sparkles',
  },
  {
    id: 'marketing-and-technology',
    title: 'Marketing and Technology',
    description:
      'Access marketing, design, website, and app services under one brand.',
    iconName: 'Layers',
  },
  {
    id: 'focus-on-business-goals',
    title: 'Focus on Business Goals',
    description:
      "Develop solutions based on the client's objectives and project requirements.",
    iconName: 'Target',
  },
];

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Meta Ads',
  'Google Ads',
  'Video Editing',
  'Graphic Design',
  'Website Development',
  'App Development',
  'Social Media Marketing',
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'demo-corporate-website',
    title: 'Interactive Agency & SaaS Web Platform',
    category: 'Website Development',
    description:
      'Demo responsive web platform showcasing clean conversion architecture, interactive UI sections, and instant WhatsApp lead routing.',
    scopeSummary: [
      'Responsive desktop & mobile layout engineering',
      'Conversion-oriented service & landing sections',
      'Semantic HTML structure and fast asset delivery',
    ],
    imageUrl: portfolioWebImg,
    visualType: 'image',
    isDemo: true,
  },
  {
    id: 'demo-meta-ads',
    title: 'Full-Funnel Meta Lead Campaign System',
    category: 'Meta Ads',
    description:
      'Demo Facebook & Instagram advertising creative suite built around audience segmentation, carousel hooks, and instant lead inquiries.',
    scopeSummary: [
      'Feed, Story, and Reel ad creative variations',
      'Structured audience testing & retargeting flow',
      'Click-to-WhatsApp & instant lead form setup',
    ],
    visualType: 'meta-ads-preview',
    isDemo: true,
  },
  {
    id: 'demo-mobile-app',
    title: 'Client Booking & Workflow Mobile App',
    category: 'App Development',
    description:
      'Demo mobile application interface illustrating intuitive onboarding, appointment scheduling, and clean user task tracking.',
    scopeSummary: [
      'Touch-friendly mobile UI/UX design system',
      'Streamlined onboarding and booking screens',
      'Cross-platform component architecture',
    ],
    imageUrl: portfolioAppImg,
    visualType: 'image',
    isDemo: true,
  },
  {
    id: 'demo-google-ads',
    title: 'High-Intent Search Campaign Blueprint',
    category: 'Google Ads',
    description:
      'Demo Google Search campaign architecture featuring intent-clustered ad groups, extension assets, and landing page alignment.',
    scopeSummary: [
      'Service keyword research & negative keyword hygiene',
      'High-clarity ad copy with sitelink extensions',
      'Conversion event tracking configuration',
    ],
    visualType: 'google-ads-preview',
    isDemo: true,
  },
  {
    id: 'demo-graphic-design',
    title: 'Corporate Brand Identity & Creative Kit',
    category: 'Graphic Design',
    description:
      'Demo visual identity system encompassing geometric mark construction, brand color rules, typography, and promotional templates.',
    scopeSummary: [
      'Scalable brand mark & color specification',
      'Social media and digital banner design kit',
      'Consistent visual guidelines for print & digital',
    ],
    imageUrl: portfolioBrandImg,
    visualType: 'image',
    isDemo: true,
  },
  {
    id: 'demo-video-editing',
    title: 'Dynamic Commercial & Reels Post-Production',
    category: 'Video Editing',
    description:
      'Demo short-form and promotional video editing workflow engineered for strong opening hooks, crisp captions, and clean pacing.',
    scopeSummary: [
      'Vertical Reels & YouTube Shorts pacing cuts',
      'Branded motion typography and audio mix',
      'Clean color grading tailored to brand identity',
    ],
    imageUrl: portfolioVideoImg,
    visualType: 'image',
    isDemo: true,
  },
  {
    id: 'demo-social-media',
    title: 'Strategic Social Content Grid & Calendar',
    category: 'Social Media Marketing',
    description:
      'Demo monthly social media content framework balancing educational carousels, brand authority posts, and community prompts.',
    scopeSummary: [
      'Cohesive 9-grid visual feed architecture',
      'Content pillars for awareness and inquiries',
      'Caption frameworks & engagement workflows',
    ],
    visualType: 'social-media-preview',
    isDemo: true,
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: '01',
    title: 'Discover',
    description:
      "Understand the client's business, audience, challenges, and objectives.",
  },
  {
    stepNumber: '02',
    title: 'Strategize',
    description:
      "Prepare an appropriate plan based on the project's requirements.",
  },
  {
    stepNumber: '03',
    title: 'Create',
    description: 'Design, develop, edit, or launch the agreed solution.',
  },
  {
    stepNumber: '04',
    title: 'Optimize',
    description:
      'Review performance where applicable and identify opportunities for improvement.',
  },
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 'placeholder-1',
    quote:
      'Demo Placeholder — Reserved for authentic client feedback on Meta Ads or Google Ads campaigns once real project reviews are collected.',
    authorLabel: 'Client Name Placeholder',
    roleLabel: 'Business Owner · Demo Placeholder',
    serviceTag: 'Meta Ads · Google Ads',
    isPlaceholder: true,
  },
  {
    id: 'placeholder-2',
    quote:
      'Demo Placeholder — Reserved for verified client remarks regarding Website Development or App Development projects.',
    authorLabel: 'Client Name Placeholder',
    roleLabel: 'Startup Founder · Demo Placeholder',
    serviceTag: 'Website Development · App Development',
    isPlaceholder: true,
  },
  {
    id: 'placeholder-3',
    quote:
      'Demo Placeholder — Reserved for genuine client comments on Video Editing, Graphic Design, and Social Media Marketing.',
    authorLabel: 'Client Name Placeholder',
    roleLabel: 'Brand Creator · Demo Placeholder',
    serviceTag: 'Video Editing · Graphic Design · Social Media Marketing',
    isPlaceholder: true,
  },
];

export const FAQ_DATA: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'What services does Smart Global Digital provide?',
    answer:
      'We provide seven core digital services: Meta Ads, Google Ads, Video Editing, Graphic Design, Website Development, App Development, and Social Media Marketing.',
  },
  {
    id: 'faq-2',
    question: 'Can I hire you for just one service?',
    answer:
      'Yes. You can start with a single focused service—such as Website Development, Video Editing, or Meta Ads—or combine multiple services into a broader digital roadmap.',
  },
  {
    id: 'faq-3',
    question: 'Do you develop websites for small businesses?',
    answer:
      'Yes. We design and engineer responsive, fast-loading websites tailored for small businesses, startups, local service providers, creators, and growing brands.',
  },
  {
    id: 'faq-4',
    question: 'Can I contact you through WhatsApp?',
    answer:
      'Yes. You can reach us directly on WhatsApp at +91 9942115446 using the floating WhatsApp button or any service button across the site.',
  },
  {
    id: 'faq-5',
    question: 'How can I discuss my project requirements?',
    answer:
      'Use our Contact form above to structure your project details and open a prefilled WhatsApp message, or click any Chat on WhatsApp button to message us immediately.',
  },
  {
    id: 'faq-6',
    question: 'How do I get started?',
    answer:
      'Click "Let\'s Work Together" or "Get Started" on any service card, share your goals on WhatsApp, and we will guide you through our Discover and Strategize stages.',
  },
];

export const SERVICE_OPTIONS = [
  'Meta Ads',
  'Google Ads',
  'Video Editing',
  'Graphic Design',
  'Website Development',
  'App Development',
  'Social Media Marketing',
  'Other',
] as const;

export const BUDGET_OPTIONS = [
  "Not decided yet — Let's discuss",
  'Single Service',
  'Multiple Services',
  'Full Website / App Project',
  'Ongoing Monthly Marketing',
] as const;
