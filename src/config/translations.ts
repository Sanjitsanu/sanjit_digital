import { Language } from '../types';

export const LANG_STORAGE_KEY = 'sgd-lang';

export interface SiteTranslations {
  nav: {
    home: string;
    services: string;
    scope: string;
    about: string;
    portfolio: string;
    process: string;
    contact: string;
    letsTalk: string;
    colorTheme: string;
    selectTheme: string;
  };
  hero: {
    kicker: string;
    titleStart: string;
    titleAccent: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    instantWhatsapp: string;
    scrollCue: string;
  };
  services: {
    kicker: string;
    title: string;
    subtitle: string;
    getStarted: string;
    planScope: string;
    items: Record<
      string,
      {
        title: string;
        description: string;
        deliverables: string[];
      }
    >;
  };
  scopeBuilder: {
    kicker: string;
    title: string;
    subtitle: string;
    step1Title: string;
    step2Title: string;
    step3Title: string;
    summaryTitle: string;
    selectedCountSuffix: string;
    emptyHint: string;
    includedDeliverables: string;
    sendWhatsapp: string;
    loadIntoForm: string;
    honestNote: string;
    goals: string[];
    timelines: string[];
  };
  about: {
    kicker: string;
    title: string;
    description: string;
    approachTitle: string;
    approachPoints: string[];
    studioCaption: string;
    studioSubcaption: string;
    features: Record<string, { title: string; description: string }>;
  };
  whyChoose: {
    kicker: string;
    title: string;
    subtitle: string;
    items: Record<string, { title: string; description: string }>;
  };
  transformation: {
    kicker: string;
    title: string;
    subtitle: string;
    demoTag: string;
    beforeLabel: string;
    afterLabel: string;
    dragHint: string;
    tabs: {
      web: {
        tabLabel: string;
        title: string;
        summary: string;
        beforeHeading: string;
        beforePoints: string[];
        afterHeading: string;
        afterPoints: string[];
        beforeBadge: string;
        afterBadge: string;
      };
      creative: {
        tabLabel: string;
        title: string;
        summary: string;
        beforeHeading: string;
        beforePoints: string[];
        afterHeading: string;
        afterPoints: string[];
        beforeBadge: string;
        afterBadge: string;
      };
    };
    standardBadge: string;
    mobileBefore: string;
    mobileSplit: string;
    mobileAfter: string;
  };
  portfolio: {
    kicker: string;
    title: string;
    subtitleStart: string;
    demoStrong: string;
    subtitleEnd: string;
    stage3d: string;
    gridView: string;
    allLabel: string;
    demoBadge: string;
    demoDetails: string;
    viewProject: string;
    requestSimilar: string;
    singleMatchNotice: string;
    showAllProjects: string;
    deliverablesHeading: string;
    close: string;
    discussSimilar: string;
    useInForm: string;
    prevProject: string;
    nextProject: string;
    items: Record<
      string,
      {
        title: string;
        description: string;
        scopeSummary: string[];
      }
    >;
  };
  process: {
    kicker: string;
    title: string;
    subtitle: string;
    stagePrefix: string;
    steps: Record<string, { title: string; description: string }>;
  };
  audit: {
    kicker: string;
    title: string;
    subtitle: string;
    scoreLabel: string;
    allReadyTitle: string;
    allReadyDesc: string;
    gapsTitle: string;
    recommendedLabel: string;
    discussAuditCta: string;
    items: Array<{
      id: string;
      label: string;
      detail: string;
      recommendedService: string;
    }>;
  };
  testimonials: {
    kicker: string;
    title: string;
    subtitle: string;
    placeholderBadge: string;
    items: Record<
      string,
      {
        quote: string;
        authorLabel: string;
        roleLabel: string;
      }
    >;
  };
  cta: {
    kicker: string;
    title: string;
    subtitle: string;
    startProject: string;
    chatWhatsapp: string;
  };
  contact: {
    kicker: string;
    title: string;
    subtitle: string;
    directPhone: string;
    officialEmail: string;
    officialPrefix: string;
    preferWhatsapp: string;
    quickResponse: string;
    chatNow: string;
    prefilledBanner: string;
    clearPrefill: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    phoneLabel: string;
    companyLabel: string;
    companyPlaceholder: string;
    serviceLabel: string;
    chooseService: string;
    otherServiceLabel: string;
    budgetLabel: string;
    chooseBudget: string;
    budgetLabels: string[];
    detailsLabel: string;
    detailsPlaceholder: string;
    sendMessage: string;
    trustNote: string;
    workedWithUs: string;
    shareExperience: string;
    readyTitle: string;
    readyDescPrefix: string;
    readyDescSuffix: string;
    openWhatsappBtn: string;
    copyBtn: string;
    copiedBtn: string;
    errors: {
      fullName: string;
      email: string;
      phone: string;
      service: string;
      details: string;
      feedback: string;
    };
    feedbackModal: {
      title: string;
      subtitlePrefix: string;
      subtitleSuffix: string;
      nameLabel: string;
      companyLabel: string;
      companyPlaceholder: string;
      experienceLabel: string;
      experiencePlaceholder: string;
      cancel: string;
      submit: string;
      closeLabel: string;
    };
  };
  faq: {
    kicker: string;
    title: string;
    subtitle: string;
    items: Record<string, { question: string; answer: string }>;
  };
  footer: {
    description: string;
    chatWhatsapp: string;
    emailUs: string;
    quickLinks: string;
    faqLink: string;
    servicesHeading: string;
    connectHeading: string;
    whatsappLabel: string;
    emailLabel: string;
    followUs: string;
    rightsReserved: string;
    privacyPolicy: string;
    termsConditions: string;
  };
  legal: {
    privacyTitle: string;
    termsTitle: string;
    closeLabel: string;
    backBtn: string;
    privacySections: Array<{ heading: string; body: string }>;
    termsSections: Array<{ heading: string; body: string }>;
  };
}

export const TRANSLATIONS: Record<Language, SiteTranslations> = {
  en: {
    nav: {
      home: 'Home',
      services: 'Services',
      scope: 'Scope Builder',
      about: 'About',
      portfolio: 'Portfolio',
      process: 'Process',
      contact: 'Contact',
      letsTalk: "Let's Talk",
      colorTheme: 'Color Theme',
      selectTheme: 'Select Theme',
    },
    hero: {
      kicker: 'YOUR DIGITAL GROWTH PARTNER',
      titleStart: 'Grow Your Business with',
      titleAccent: 'Smart Global Digital',
      subtitle:
        'From performance marketing and creative design to powerful websites and mobile applications, Smart Global Digital helps businesses build a stronger digital presence.',
      primaryCta: "Let's Work Together",
      secondaryCta: 'Explore Our Services',
      instantWhatsapp: 'Instant WhatsApp',
      scrollCue: 'Scroll to explore 3D scene',
    },
    services: {
      kicker: 'Core Capabilities',
      title: 'Our Digital Services',
      subtitle:
        'Creative ideas, smart marketing, and modern technology to help your business grow.',
      getStarted: 'Get Started',
      planScope: 'Plan Project',
      items: {
        'meta-ads': {
          title: 'Meta Ads',
          description:
            'Reach the right audience and generate meaningful leads through strategic Facebook and Instagram advertising campaigns.',
          deliverables: ['Audience Targeting', 'Creative Testing', 'Lead Funnels'],
        },
        'google-ads': {
          title: 'Google Ads',
          description:
            'Connect with customers actively searching for your products and services through targeted Google advertising campaigns.',
          deliverables: ['Search Intent', 'Conversion Setup', 'Campaign Structure'],
        },
        'video-editing': {
          title: 'Video Editing',
          description:
            'Transform raw footage into engaging videos for Instagram Reels, YouTube, advertisements, and social media.',
          deliverables: ['Reels & Shorts', 'Ad Cutdowns', 'Motion Captions'],
        },
        'graphic-design': {
          title: 'Graphic Design',
          description:
            'Create eye-catching graphics, social media creatives, promotional banners, advertisements, and brand visuals.',
          deliverables: ['Brand Visuals', 'Ad Creatives', 'Social Graphics'],
        },
        'website-development': {
          title: 'Website Development',
          description:
            'Build modern, responsive, fast-loading websites that showcase your business and support your digital goals.',
          deliverables: ['3D & Modern UI', 'Responsive Speed', 'SEO Architecture'],
        },
        'app-development': {
          title: 'App Development',
          description:
            'Develop user-friendly mobile applications tailored to your business requirements and customer needs.',
          deliverables: ['Intuitive Mobile UX', 'Cross-Platform', 'Clean Architecture'],
        },
        'social-media-marketing': {
          title: 'Social Media Marketing',
          description:
            'Strengthen your online presence through content planning, social media management, audience engagement, and growth-focused strategies.',
          deliverables: ['Content Planning', 'Account Management', 'Audience Growth'],
        },
      },
    },
    scopeBuilder: {
      kicker: 'Interactive Project Planner',
      title: 'Build Your Custom Digital Scope',
      subtitle:
        'Select one or more services, choose your business objective, and send a structured project brief directly to our team on WhatsApp.',
      step1Title: '01. Select Services Needed',
      step2Title: '02. Primary Objective',
      step3Title: '03. Target Launch Timeline',
      summaryTitle: 'Your Custom Scope Summary',
      selectedCountSuffix: 'selected',
      emptyHint: 'Select at least one service on the left to assemble your deliverables.',
      includedDeliverables: 'Key Deliverables Included',
      sendWhatsapp: 'Send Scope on WhatsApp',
      loadIntoForm: 'Continue in Contact Form',
      honestNote:
        'Every business scope is tailored after a quick discovery discussion—no rigid or hidden package lock-ins.',
      goals: [
        'Generate Qualified Leads & Inquiries',
        'Build a High-Trust Brand & Website',
        'Grow Social Reach & Video Content',
        'Launch a Custom Web or Mobile Product',
      ],
      timelines: [
        'Immediate Start (Within 1 Week)',
        'Upcoming Sprint (2–4 Weeks)',
        'Planned Roadmap (1–2 Months)',
        'Flexible — Need Guidance First',
      ],
    },
    about: {
      kicker: 'About Smart Global Digital',
      title: 'Smart Strategies. Creative Solutions. Digital Growth.',
      description:
        'Smart Global Digital is a Digital Marketing, Creative Design, and Technology Agency focused on helping businesses strengthen their online presence.',
      approachTitle: 'Our Approach',
      approachPoints: [
        'Understanding business goals, target audience, and positioning.',
        'Developing suitable digital strategies matched to your requirements.',
        'Creating engaging visual content across static, motion, and interactive formats.',
        'Building modern web and mobile digital experiences.',
        'Supporting continuous improvement through structured review.',
      ],
      studioCaption:
        'Tailored for small businesses, startups, creators, and growing brands',
      studioSubcaption:
        'Digital Marketing · Creative Design · Technology',
      features: {
        'creative-thinking': {
          title: 'Creative Thinking',
          description:
            'Distinctive visual direction and clear storytelling crafted to capture attention cleanly.',
        },
        'strategic-planning': {
          title: 'Strategic Planning',
          description:
            'Structured campaign and product roadmaps aligned directly with your business priorities.',
        },
        'modern-technology': {
          title: 'Modern Technology',
          description:
            'Fast, interactive web and mobile architectures built for usability and performance.',
        },
        'client-focused': {
          title: 'Client-Focused Solutions',
          description:
            'Transparent communication and tailored deliverables shaped around your specific scope.',
        },
      },
    },
    whyChoose: {
      kicker: 'Agency Advantage',
      title: 'Why Choose Smart Global Digital?',
      subtitle:
        'Focused collaboration combining creative craft, paid acquisition, and reliable engineering.',
      items: {
        'customized-solutions': {
          title: 'Customized Solutions',
          description:
            'Every business has different goals, so solutions should match its requirements.',
        },
        'creative-approach': {
          title: 'Creative Approach',
          description:
            'Combine attractive design with meaningful communication.',
        },
        'marketing-and-technology': {
          title: 'Marketing and Technology',
          description:
            'Access marketing, design, website, and app services under one brand.',
        },
        'focus-on-business-goals': {
          title: 'Focus on Business Goals',
          description:
            "Develop solutions based on the client's objectives and project requirements.",
        },
      },
    },
    transformation: {
      kicker: 'Visual Craft Comparison',
      title: 'See How Strategic Design Transforms Brand Perception',
      subtitle:
        'Drag the comparison handle to inspect how structured hierarchy, clear hooks, and conversion-focused UI elevate raw or outdated assets.',
      demoTag: 'Concept Comparison Demo',
      beforeLabel: 'Before · Unstructured',
      afterLabel: 'After · Smart Global Digital',
      dragHint: 'Drag slider or use Left / Right arrow keys to compare',
      tabs: {
        web: {
          tabLabel: 'Website UI Upgrade',
          title: 'From Cluttered Brochure Page to High-Clarity Lead Engine',
          summary:
            'Clean visual hierarchy, mobile-first speed, and instant WhatsApp conversion touchpoints.',
          beforeHeading: 'Generic Outdated Layout',
          beforePoints: [
            'Crowded text blocks with no clear value proposition',
            'Hidden contact details & slow desktop-only layout',
            'Inconsistent colors and low readability on phones',
          ],
          afterHeading: 'Engineered Conversion Interface',
          afterPoints: [
            'Clear headline positioning & scannable service cards',
            '1-tap WhatsApp routing & responsive 3D/glass polish',
            'Accessible contrast across dark and light palettes',
          ],
          beforeBadge: 'old-business-page.example · Unoptimized',
          afterBadge: 'Responsive UI · Fast Load · Direct WhatsApp CTA',
        },
        creative: {
          tabLabel: 'Ad & Reels Creative',
          title: 'From Plain Promotional Post to Scroll-Stopping Ad System',
          summary:
            'Structured visual hooks, crisp motion captions, and direct action prompts built for Meta & YouTube.',
          beforeHeading: 'Unstructured Raw Post',
          beforePoints: [
            'Weak opening frame that viewers scroll past',
            'Tiny unreadable text overlaid on busy backgrounds',
            'No clear call-to-action for inquiries',
          ],
          afterHeading: 'Strategic Brand & Ad Creative',
          afterPoints: [
            '3-second visual hook with bold typographic focal point',
            'Cohesive brand palette, captions & format optimization',
            'Direct Click-to-WhatsApp & lead-focused CTA frame',
          ],
          beforeBadge: '1080×1080 Raw Unformatted Post',
          afterBadge: 'Scroll-Stopping Hook · Brand System · Clear CTA',
        },
      },
      standardBadge: 'Smart Global Digital Standard',
      mobileBefore: 'Before',
      mobileSplit: 'Split',
      mobileAfter: 'After',
    },
    portfolio: {
      kicker: '3D Interactive Showcase',
      title: 'Our Creative Portfolio',
      subtitleStart:
        'Explore the kind of digital work we can create for businesses and brands. Every card below is clearly labeled as a',
      demoStrong: 'Demo Project',
      subtitleEnd: 'until live client case studies are published.',
      stage3d: '3D Stage',
      gridView: 'Grid View',
      allLabel: 'All',
      demoBadge: 'Demo Project',
      demoDetails: 'Demo Details',
      viewProject: 'View Project',
      requestSimilar: 'Request Similar',
      singleMatchNotice: 'Showing 1 demo concept in this category.',
      showAllProjects: 'Show All 7 Demo Projects',
      deliverablesHeading: 'Deliverables & Architecture Demonstrated',
      close: 'Close',
      discussSimilar: 'Discuss Similar Project',
      useInForm: 'Select in Contact Form',
      prevProject: 'Previous demo project',
      nextProject: 'Next demo project',
      items: {},
    },
    process: {
      kicker: 'Execution Blueprint',
      title: 'Our Process',
      subtitle:
        'Discover → Strategize → Create → Optimize: our four-stage framework designed for clarity and measurable progress.',
      stagePrefix: 'Stage',
      steps: {
        '01': {
          title: 'Discover',
          description:
            "Understand the client's business, audience, challenges, and objectives.",
        },
        '02': {
          title: 'Strategize',
          description:
            "Prepare an appropriate plan based on the project's requirements.",
        },
        '03': {
          title: 'Create',
          description: 'Design, develop, edit, or launch the agreed solution.',
        },
        '04': {
          title: 'Optimize',
          description:
            'Review performance where applicable and identify opportunities for improvement.',
        },
      },
    },
    audit: {
      kicker: 'Interactive Readiness Check',
      title: 'Is Your Digital Presence Ready to Scale?',
      subtitle:
        'Check off what your business already has in place to spot priority growth opportunities.',
      scoreLabel: 'Foundations Active',
      allReadyTitle: 'Strong Foundation — Ready to Scale Campaigns',
      allReadyDesc:
        'All 5 core pillars are checked. We can help you scale reach with targeted Meta Ads, Google Ads, and fresh video creatives.',
      gapsTitle: 'Recommended Focus Areas for Your Business',
      recommendedLabel: 'Suggested services:',
      discussAuditCta: 'Discuss My Checklist on WhatsApp',
      items: [
        {
          id: 'fast-website',
          label: 'Mobile-friendly website or custom mobile app with clear CTAs',
          detail: 'Helps convert visitors and customers across web and mobile into direct inquiries.',
          recommendedService: 'Website Development, App Development',
        },
        {
          id: 'paid-tracking',
          label: 'Structured Meta Ads or Google Ads lead funnel',
          detail: 'Reaches high-intent buyers actively looking for your offering.',
          recommendedService: 'Meta Ads, Google Ads',
        },
        {
          id: 'video-reels',
          label: 'Consistent Reels / Shorts video content with strong hooks',
          detail: 'Short-form video builds organic attention and lowers ad fatigue.',
          recommendedService: 'Video Editing',
        },
        {
          id: 'brand-visuals',
          label: 'Cohesive brand graphics, banners & ad creatives',
          detail: 'Consistent design builds immediate credibility with new prospects.',
          recommendedService: 'Graphic Design',
        },
        {
          id: 'social-calendar',
          label: 'Planned monthly social media calendar & direct WhatsApp routing',
          detail: 'Keeps your brand active and turns profile visits into conversations.',
          recommendedService: 'Social Media Marketing',
        },
      ],
    },
    testimonials: {
      kicker: 'Client Feedback Slots',
      title: 'What Clients Say',
      subtitle:
        'Structured layout ready for verified client feedback. Clearly labeled demo placeholders are shown below until real client testimonials are added in configuration.',
      placeholderBadge: 'Demo Placeholder',
      items: {},
    },
    cta: {
      kicker: "Let's Collaborate",
      title: 'Ready to Grow Your Business?',
      subtitle:
        "Let's discuss your goals and find the right digital solution for your business.",
      startProject: 'Start Your Project',
      chatWhatsapp: 'Chat on WhatsApp',
    },
    contact: {
      kicker: 'Get in Touch',
      title: "Let's Talk About Your Project",
      subtitle:
        "Tell us what you need, and let's explore how Smart Global Digital can help your business — we are ready to help.",
      directPhone: 'Direct Phone',
      officialEmail: 'Official Email',
      officialPrefix: 'Official',
      preferWhatsapp: 'Prefer Instant WhatsApp?',
      quickResponse: 'Quick Response',
      chatNow: 'Chat Now',
      prefilledBanner: 'Pre-selected service from your selection:',
      clearPrefill: 'Reset',
      nameLabel: 'Name',
      namePlaceholder: 'Your full name',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      companyLabel: 'Business / Company',
      companyPlaceholder: 'Company or brand name...',
      serviceLabel: 'Service Interested',
      chooseService: 'Choose a service',
      otherServiceLabel: 'Other',
      budgetLabel: 'Budget',
      chooseBudget: 'Estimated budget (optional)',
      budgetLabels: [
        "Not decided yet — Let's discuss",
        'Single Service',
        'Multiple Services',
        'Full Website / App Project',
        'Ongoing Monthly Marketing',
      ],
      detailsLabel: 'Project Details',
      detailsPlaceholder:
        'Tell us about your project requirements, goals, or timeline...',
      sendMessage: 'Send Message',
      trustNote:
        'Builds a direct WhatsApp message for Smart Global Digital — no database or email spam.',
      workedWithUs: 'Already worked with us?',
      shareExperience: 'Share your experience',
      readyTitle: 'Your WhatsApp inquiry is ready to send',
      readyDescPrefix: 'Your details have been formatted locally for WhatsApp (',
      readyDescSuffix:
        ' — no external database or automated email is used). If WhatsApp did not open automatically, use the actions below:',
      openWhatsappBtn: 'Open & Send in WhatsApp',
      copyBtn: 'Copy Message Text',
      copiedBtn: 'Copied Message',
      errors: {
        fullName: 'Please enter your name.',
        email: 'Please enter a valid email address.',
        phone:
          'Please enter a valid phone number (7–15 digits, optional + country code).',
        service: 'Please choose a service.',
        details: 'Please share your project details (at least 10 characters).',
        feedback:
          'Please enter your name and a short note about your experience.',
      },
      feedbackModal: {
        title: 'Share Your Experience',
        subtitlePrefix: 'Send your feedback directly to ',
        subtitleSuffix: ' on WhatsApp.',
        nameLabel: 'Your Name',
        companyLabel: 'Business / Company (Optional)',
        companyPlaceholder: 'Your business or brand',
        experienceLabel: 'Your Experience',
        experiencePlaceholder:
          'How was your experience working with Smart Global Digital?',
        cancel: 'Cancel',
        submit: 'Send Feedback',
        closeLabel: 'Close feedback dialog',
      },
    },
    faq: {
      kicker: 'Common Questions',
      title: 'Frequently Asked Questions',
      subtitle:
        'Clear answers about our services, collaboration workflow, and how to start your project.',
      items: {
        'faq-1': {
          question: 'What services does Smart Global Digital provide?',
          answer:
            'We provide seven core digital services: Meta Ads, Google Ads, Video Editing, Graphic Design, Website Development, App Development, and Social Media Marketing.',
        },
        'faq-2': {
          question: 'Can I hire you for just one service?',
          answer:
            'Yes. You can start with a single focused service—such as Website Development, Video Editing, or Meta Ads—or combine multiple services into a broader digital roadmap.',
        },
        'faq-3': {
          question: 'Do you develop websites for small businesses?',
          answer:
            'Yes. We design and engineer responsive, fast-loading websites tailored for small businesses, startups, local service providers, creators, and growing brands.',
        },
        'faq-4': {
          question: 'Can I contact you through WhatsApp?',
          answer:
            'Yes. You can reach us directly on WhatsApp at +91 9942115446 using the floating WhatsApp button or any service button across the site.',
        },
        'faq-5': {
          question: 'How can I discuss my project requirements?',
          answer:
            'Use our Contact form above to structure your project details and open a prefilled WhatsApp message, or click any Chat on WhatsApp button to message us immediately.',
        },
        'faq-6': {
          question: 'How do I get started?',
          answer:
            'Click "Let\'s Work Together" or "Get Started" on any service card, share your goals on WhatsApp, and we will guide you through our Discover and Strategize stages.',
        },
      },
    },
    footer: {
      description:
        'Smart Global Digital is a Digital Marketing, Creative Design, and Technology Agency helping small businesses, startups, creators, and growing brands build a stronger online presence.',
      chatWhatsapp: 'Chat on WhatsApp',
      emailUs: 'Email Us',
      quickLinks: 'Quick Links',
      faqLink: 'FAQ',
      servicesHeading: 'Services',
      connectHeading: 'Connect',
      whatsappLabel: 'WhatsApp:',
      emailLabel: 'Email:',
      followUs: 'Follow Us',
      rightsReserved: 'All rights reserved.',
      privacyPolicy: 'Privacy Policy',
      termsConditions: 'Terms and Conditions',
    },
    legal: {
      privacyTitle: 'Privacy Policy',
      termsTitle: 'Terms and Conditions',
      closeLabel: 'Close document',
      backBtn: 'Back to Website',
      privacySections: [
        {
          heading: '1. Information You Share With Us',
          body: 'When you complete the project inquiry form on this website, your entered details are formatted locally in your browser to prepare a prefilled WhatsApp message. This website does not automatically store form entries in an external database.',
        },
        {
          heading: '2. Third-Party Platforms',
          body: 'Clicking WhatsApp, email, or social links opens third-party platforms subject to their respective privacy policies and terms.',
        },
        {
          heading: '3. Local Theme & Language Preferences',
          body: 'We store lightweight preference keys (sgd-color-theme and sgd-lang) in localStorage to remember your selected color theme and language across visits.',
        },
      ],
      termsSections: [
        {
          heading: '1. Scope of Services',
          body: 'Smart Global Digital is a Digital Marketing, Creative Design, and Technology Agency providing Meta Ads, Google Ads, Video Editing, Graphic Design, Website Development, App Development, and Social Media Marketing under mutually agreed project scopes.',
        },
        {
          heading: '2. Advertising Budgets & Third-Party Platforms',
          body: 'Media ad spend on external platforms (such as Meta Ads or Google Ads), domain registrations, and third-party hosting remain separate from agency service fees unless agreed in writing. Platform rankings or specific ad outcomes depend on market conditions and are not guaranteed.',
        },
      ],
    },
  },
  hi: {
    nav: {
      home: 'होम',
      services: 'सेवाएं',
      scope: 'प्रोजेक्ट प्लानर',
      about: 'हमारे बारे में',
      portfolio: 'पोर्टफोलियो',
      process: 'प्रक्रिया',
      contact: 'संपर्क करें',
      letsTalk: 'बात करें',
      colorTheme: 'कलर थीम',
      selectTheme: 'थीम चुनें',
    },
    hero: {
      kicker: 'YOUR DIGITAL GROWTH PARTNER',
      titleStart: 'अपने बिज़नेस को आगे बढ़ाएं',
      titleAccent: 'Smart Global Digital के साथ',
      subtitle:
        'परफॉर्मेंस मार्केटिंग और क्रिएटिव डिज़ाइन से लेकर आधुनिक वेबसाइट और मोबाइल ऐप डेवलपमेंट तक, Smart Global Digital आपके ब्रांड की मज़बूत ऑनलाइन पहचान बनाने में मदद करता है।',
      primaryCta: 'आइए साथ काम करें',
      secondaryCta: 'हमारी सेवाएं देखें',
      instantWhatsapp: 'तुरंत WhatsApp करें',
      scrollCue: '3D सीन देखने के लिए स्क्रॉल करें',
    },
    services: {
      kicker: 'प्रमुख सेवाएं',
      title: 'हमारी डिजिटल सेवाएं',
      subtitle:
        'आपके बिज़नेस को आगे बढ़ाने के लिए क्रिएटिव आइडियाज़, स्मार्ट मार्केटिंग और आधुनिक टेक्नोलॉजी।',
      getStarted: 'शुरू करें',
      planScope: 'प्रोजेक्ट चुनें',
      items: {
        'meta-ads': {
          title: 'Meta Ads',
          description:
            'सही ऑडियंस तक पहुंचें और रणनीतिक Facebook व Instagram विज्ञापन कैंपेन के माध्यम से उपयोगी लीड्स प्राप्त करें।',
          deliverables: ['ऑडियंस टारगेटिंग', 'क्रिएटिव टेस्टिंग', 'लीड फ़नल'],
        },
        'google-ads': {
          title: 'Google Ads',
          description:
            'उन ग्राहकों से जुड़ें जो Google पर आपकी सेवाओं और प्रोडक्ट्स को सक्रिय रूप से खोज रहे हैं।',
          deliverables: ['सर्च इंटेंट कीवर्ड्स', 'कन्वर्ज़न सेटअप', 'कैंपेन स्ट्रक्चर'],
        },
        'video-editing': {
          title: 'Video Editing',
          description:
            'रॉ फुटेज को Instagram Reels, YouTube, विज्ञापन और सोशल मीडिया के लिए आकर्षक वीडियो में बदलें।',
          deliverables: ['Reels और Shorts', 'विज्ञापन वीडियो', 'मोशन कैप्शन'],
        },
        'graphic-design': {
          title: 'Graphic Design',
          description:
            'सोशल मीडिया क्रिएटिव्स, प्रमोशनल बैनर, विज्ञापन और ब्रांड विज़ुअल्स के लिए आकर्षक ग्राफिक्स तैयार करें।',
          deliverables: ['ब्रांड विज़ुअल्स', 'ऐड क्रिएटिव्स', 'सोशल ग्राफिक्स'],
        },
        'website-development': {
          title: 'Website Development',
          description:
            'आधुनिक, मोबाइल-फ्रेंडली और तेज़ लोड होने वाली वेबसाइट बनवाएं जो आपके बिज़नेस को बेहतरीन ढंग से प्रस्तुत करे।',
          deliverables: ['3D व आधुनिक UI', 'फास्ट मोबाइल स्पीड', 'SEO संरचना'],
        },
        'app-development': {
          title: 'App Development',
          description:
            'आपके बिज़नेस और ग्राहकों की ज़रूरतों के अनुसार यूज़र-फ्रेंडली मोबाइल एप्लिकेशन विकसित करें।',
          deliverables: ['आसान मोबाइल UX', 'क्रॉस-प्लेटफ़ॉर्म', 'क्लीन आर्किटेक्चर'],
        },
        'social-media-marketing': {
          title: 'Social Media Marketing',
          description:
            'कंटेंट प्लानिंग, सोशल मीडिया मैनेजमेंट और ग्रोथ-आधारित रणनीति से अपनी ऑनलाइन उपस्थिति मज़बूत करें।',
          deliverables: ['कंटेंट प्लानिंग', 'अकाउंट मैनेजमेंट', 'ऑडियंस ग्रोथ'],
        },
      },
    },
    scopeBuilder: {
      kicker: 'इंटरएक्टिव प्रोजेक्ट प्लानर',
      title: 'अपना कस्टम डिजिटल प्लान तैयार करें',
      subtitle:
        'अपनी ज़रूरत की एक या अधिक सेवाएं चुनें, अपना लक्ष्य तय करें और सीधे WhatsApp पर हमारी टीम को प्रोजेक्ट विवरण भेजें।',
      step1Title: '01. आवश्यक सेवाएं चुनें',
      step2Title: '02. मुख्य बिज़नेस लक्ष्य',
      step3Title: '03. प्रोजेक्ट शुरू करने का समय',
      summaryTitle: 'आपका कस्टम प्रोजेक्ट सारांश',
      selectedCountSuffix: 'चयनित',
      emptyHint: 'डिलीवरेबल्स देखने के लिए बाईं ओर से कम से कम एक सेवा चुनें।',
      includedDeliverables: 'शामिल प्रमुख कार्य',
      sendWhatsapp: 'WhatsApp पर स्कोप भेजें',
      loadIntoForm: 'कॉन्टैक्ट फ़ॉर्म में भरें',
      honestNote:
        'हर बिज़नेस की ज़रूरत अलग होती है—आपकी आवश्यकताओं पर चर्चा के बाद ही सटीक प्लान तैयार किया जाता है।',
      goals: [
        'नए ग्राहक और क्वालिटी लीड्स पाना',
        'प्रीमियम ब्रांड और वेबसाइट बनाना',
        'सोशल मीडिया और वीडियो रीच बढ़ाना',
        'कस्टम वेबसाइट या मोबाइल ऐप लॉन्च करना',
      ],
      timelines: [
        'तुरंत शुरू करना है (1 सप्ताह के भीतर)',
        'जल्द शुरू करना है (2–4 सप्ताह)',
        'योजनाबद्ध रोडमैप (1–2 महीने)',
        'लचीला समय — पहले सलाह चाहिए',
      ],
    },
    about: {
      kicker: 'Smart Global Digital के बारे में',
      title: 'स्मार्ट रणनीति। क्रिएटिव समाधान। डिजिटल ग्रोथ।',
      description:
        'Smart Global Digital एक Digital Marketing, Creative Design, and Technology Agency है जो व्यवसायों की ऑनलाइन पहचान को मज़बूत बनाने में मदद करती है।',
      approachTitle: 'हमारी कार्यशैली',
      approachPoints: [
        'आपके बिज़नेस लक्ष्य, ऑडियंस और पोज़िशनिंग को गहराई से समझना।',
        'आपकी आवश्यकता के अनुसार सटीक डिजिटल रणनीति तैयार करना।',
        'स्टैटिक, वीडियो और इंटरएक्टिव फ़ॉर्मेट में आकर्षक कंटेंट बनाना।',
        'आधुनिक वेबसाइट और मोबाइल डिजिटल अनुभव तैयार करना।',
        'नियमित समीक्षा के ज़रिए निरंतर सुधार में सहयोग करना।',
      ],
      studioCaption:
        'छोटे व्यवसायों, स्टार्टअप्स, क्रिएटर्स और बढ़ते ब्रांड्स के लिए उपयुक्त',
      studioSubcaption:
        'Digital Marketing · Creative Design · Technology',
      features: {
        'creative-thinking': {
          title: 'क्रिएटिव सोच',
          description:
            'साफ़ और आकर्षक विज़ुअल दिशा जो ग्राहकों का ध्यान तुरंत आकर्षित करे।',
        },
        'strategic-planning': {
          title: 'रणनीतिक योजना',
          description:
            'आपके बिज़नेस लक्ष्यों के अनुरूप सुव्यवस्थित कैंपेन और प्रोडक्ट रोडमैप।',
        },
        'modern-technology': {
          title: 'आधुनिक टेक्नोलॉजी',
          description:
            'बेहतर स्पीड और उपयोगिता के लिए बने तेज़ वेब और मोबाइल आर्किटेक्चर।',
        },
        'client-focused': {
          title: 'क्लाइंट-केंद्रित समाधान',
          description:
            'पारदर्शी संवाद और आपके प्रोजेक्ट की ज़रूरत के अनुसार कस्टम कार्य।',
        },
      },
    },
    whyChoose: {
      kicker: 'हमारी विशेषताएं',
      title: 'Smart Global Digital ही क्यों चुनें?',
      subtitle:
        'क्रिएटिव डिज़ाइन, परफॉर्मेंस मार्केटिंग और भरोसेमंद टेक्नोलॉजी का संतुलित संगम।',
      items: {
        'customized-solutions': {
          title: 'कस्टमाइज़्ड समाधान',
          description:
            'हर बिज़नेस के लक्ष्य अलग होते हैं, इसलिए समाधान भी आपकी ज़रूरत के अनुरूप होते हैं।',
        },
        'creative-approach': {
          title: 'क्रिएटिव दृष्टिकोण',
          description: 'आकर्षक डिज़ाइन और प्रभावी संवाद का बेहतरीन संयोजन।',
        },
        'marketing-and-technology': {
          title: 'मार्केटिंग और टेक्नोलॉजी एक साथ',
          description:
            'मार्केटिंग, डिज़ाइन, वेबसाइट और ऐप सेवाएं एक ही छत के नीचे पाएं।',
        },
        'focus-on-business-goals': {
          title: 'बिज़नेस लक्ष्यों पर फोकस',
          description:
            'क्लाइंट के उद्देश्यों और प्रोजेक्ट आवश्यकताओं के आधार पर समाधान विकास।',
        },
      },
    },
    transformation: {
      kicker: 'विज़ुअल क्वालिटी तुलना',
      title: 'देखें सही डिज़ाइन आपके ब्रांड को कैसे बदलता है',
      subtitle:
        'स्लाइडर को बाएं-दाएं खींचकर देखें कि साफ़ लेआउट, मज़बूत हुक और आधुनिक UI कैसे साधारण पेज को प्रीमियम अनुभव में बदलते हैं।',
      demoTag: 'कन्सेप्ट तुलना डेमो',
      beforeLabel: 'पहले · साधारण लेआउट',
      afterLabel: 'बाद में · Smart Global Digital',
      dragHint: 'तुलना करने के लिए स्लाइडर खींचें या Left / Right एरो दबाएं',
      tabs: {
        web: {
          tabLabel: 'वेबसाइट UI अपग्रेड',
          title: 'साधारण पेज से हाई-कन्वर्टिंग लीड इंजन तक',
          summary:
            'स्पष्ट विज़ुअल पदानुक्रम, तेज़ मोबाइल अनुभव और सीधा WhatsApp लीड कनेक्शन।',
          beforeHeading: 'पुराना अव्यवस्थित लेआउट',
          beforePoints: [
            'बिना स्पष्ट संदेश के भरा हुआ टेक्स्ट',
            'छुपे हुए संपर्क विकल्प और धीमा मोबाइल व्यू',
            'असंगत रंग और पढ़ने में कठिनाई',
          ],
          afterHeading: 'आधुनिक कन्वर्ज़न इंटरफ़ेस',
          afterPoints: [
            'स्पष्ट हेडलाइन और आसानी से समझ आने वाले सर्विस कार्ड्स',
            '1-क्लिक WhatsApp कनेक्ट और प्रीमियम 3D/ग्लास फ़िनिश',
            'डार्क और लाइट सभी थीम्स में साफ़ पठनीयता',
          ],
          beforeBadge: 'पुरानी वेबसाइट · अनऑप्टिमाइज़्ड',
          afterBadge: 'रिस्पॉन्सिव UI · तेज़ लोड · सीधा WhatsApp CTA',
        },
        creative: {
          tabLabel: 'ऐड और Reels क्रिएटिव',
          title: 'सामान्य पोस्ट से स्क्रॉल-स्टॉपिंग विज्ञापन क्रिएटिव तक',
          summary:
            'Meta और YouTube के लिए बने मज़बूत विज़ुअल हुक्स, साफ़ कैप्शन और स्पष्ट CTA।',
          beforeHeading: 'अव्यवस्थित रॉ पोस्ट',
          beforePoints: [
            'कमज़ोर शुरुआती फ्रेम जिसे लोग स्क्रॉल कर देते हैं',
            'भीड़भाड़ वाले बैकग्राउंड पर छोटा अस्पष्ट टेक्स्ट',
            'संपर्क करने के लिए कोई स्पष्ट कॉल-टू-एक्शन नहीं',
          ],
          afterHeading: 'रणनीतिक ब्रांड और ऐड क्रिएटिव',
          afterPoints: [
            '3-सेकंड विज़ुअल हुक और बोल्ड टाइपोग्राफी फोकस',
            'ब्रांड कलर सिस्टम, मोशन कैप्शन और सही फ़ॉर्मेट',
            'सीधा Click-to-WhatsApp और लीड-केंद्रित CTA फ्रेम',
          ],
          beforeBadge: '1080×1080 साधारण अनफ़ॉर्मेटेड पोस्ट',
          afterBadge: 'मज़बूत हुक · ब्रांड सिस्टम · स्पष्ट CTA',
        },
      },
      standardBadge: 'Smart Global Digital मानक',
      mobileBefore: 'पहले',
      mobileSplit: 'तुलना',
      mobileAfter: 'बाद में',
    },
    portfolio: {
      kicker: '3D इंटरएक्टिव शोकेस',
      title: 'हमारा क्रिएटिव पोर्टफोलियो',
      subtitleStart:
        'देखें कि हम व्यवसायों और ब्रांड्स के लिए किस प्रकार का डिजिटल कार्य तैयार कर सकते हैं। वास्तविक क्लाइंट प्रोजेक्ट्स जुड़ने तक प्रत्येक कार्ड को स्पष्ट रूप से',
      demoStrong: 'डेमो प्रोजेक्ट (Demo Project)',
      subtitleEnd: 'के रूप में दर्शाया गया है।',
      stage3d: '3D स्टेज',
      gridView: 'ग्रिड व्यू',
      allLabel: 'सभी',
      demoBadge: 'डेमो प्रोजेक्ट',
      demoDetails: 'डेमो विवरण',
      viewProject: 'प्रोजेक्ट देखें',
      requestSimilar: 'ऐसा प्रोजेक्ट बनवाएं',
      singleMatchNotice: 'इस श्रेणी में 1 डेमो प्रोजेक्ट उपलब्ध है।',
      showAllProjects: 'सभी 7 डेमो प्रोजेक्ट्स देखें',
      deliverablesHeading: 'प्रदर्शित कार्य और संरचना',
      close: 'बंद करें',
      discussSimilar: 'इसी तरह के प्रोजेक्ट पर बात करें',
      useInForm: 'फ़ॉर्म में चुनें',
      prevProject: 'पिछला डेमो प्रोजेक्ट',
      nextProject: 'अगला डेमो प्रोजेक्ट',
      items: {
        'demo-corporate-website': {
          title: 'इंटरएक्टिव एजेंसी और SaaS वेब प्लेटफ़ॉर्म',
          description:
            'डेमो रिस्पॉन्सिव वेब प्लेटफ़ॉर्म जो साफ़ कन्वर्ज़न संरचना, इंटरएक्टिव UI अनुभाग और सीधे WhatsApp लीड रूटिंग को दर्शाता है।',
          scopeSummary: [
            'डेस्कटॉप और मोबाइल के लिए तेज़ रिस्पॉन्सिव इंजीनियरिंग',
            'कन्वर्ज़न-आधारित सर्विस और लैंडिंग अनुभाग',
            'सिमेंटिक HTML संरचना और तेज़ लोडिंग',
          ],
        },
        'demo-meta-ads': {
          title: 'फुल-फ़नल Meta लीड कैंपेन सिस्टम',
          description:
            'ऑडियंस सेगमेंटेशन, आकर्षक क्रिएटिव और तुरंत लीड पूछताछ पर आधारित डेमो Meta विज्ञापन संरचना।',
          scopeSummary: [
            'फ़ीड, स्टोरी और Reel विज्ञापन क्रिएटिव वेरिएशन',
            'ऑडियंस टेस्टिंग और रीटारगेटिंग फ़्लो',
            'Click-to-WhatsApp और इंस्टेंट लीड फ़ॉर्म सेटअप',
          ],
        },
        'demo-mobile-app': {
          title: 'क्लाइंट बुकिंग और वर्कफ़्लो मोबाइल ऐप',
          description:
            'सरल ऑनबोर्डिंग, अपॉइंटमेंट शेड्यूलिंग और टास्क ट्रैकिंग दिखाने वाला डेमो मोबाइल एप्लिकेशन इंटरफ़ेस।',
          scopeSummary: [
            'आसान और टच-फ्रेंडली मोबाइल UI/UX डिज़ाइन',
            'सरल ऑनबोर्डिंग और बुकिंग स्क्रीन',
            'क्रॉस-प्लेटफ़ॉर्म कंपोनेंट आर्किटेक्चर',
          ],
        },
        'demo-google-ads': {
          title: 'हाई-इंटेंट Google Search कैंपेन ब्लूप्रिंट',
          description:
            'इरादे के अनुसार कीवर्ड ग्रुप, ऐड एक्सटेंशन और लैंडिंग पेज के तालमेल पर आधारित डेमो Search कैंपेन संरचना।',
          scopeSummary: [
            'सर्विस कीवर्ड रिसर्च और नेगेटिव कीवर्ड फ़िल्टर',
            'स्पष्ट विज्ञापन कॉपी और साइटलिंक एक्सटेंशन',
            'कन्वर्ज़न इवेंट ट्रैकिंग सेटअप',
          ],
        },
        'demo-graphic-design': {
          title: 'कॉर्पोरेट ब्रांड पहचान और क्रिएटिव किट',
          description:
            'लोगो संरचना, ब्रांड कलर नियम, टाइपोग्राफी और प्रमोशनल टेम्प्लेट सहित डेमो विज़ुअल पहचान प्रणाली।',
          scopeSummary: [
            'स्केलेबल ब्रांड मार्क और कलर स्पेसिफिकेशन',
            'सोशल मीडिया और डिजिटल बैनर डिज़ाइन किट',
            'प्रिंट व डिजिटल के लिए एकसमान गाइडलाइन्स',
          ],
        },
        'demo-video-editing': {
          title: 'डायनेमिक कमर्शियल और Reels पोस्ट-प्रोडक्शन',
          description:
            'मज़बूत शुरुआती हुक, साफ़ कैप्शन और तेज़ पेसिंग के साथ तैयार डेमो शॉर्ट-फ़ॉर्म और प्रमोशनल वीडियो एडिटिंग वर्कफ़्लो।',
          scopeSummary: [
            'वर्टिकल Reels और YouTube Shorts की प्रभावी कटिंग',
            'ब्रांडेड मोशन टाइपोग्राफी और ऑडियो मिक्स',
            'ब्रांड के अनुरूप क्लीन कलर ग्रेडिंग',
          ],
        },
        'demo-social-media': {
          title: 'रणनीतिक सोशल कंटेंट ग्रिड और कैलेंडर',
          description:
            'शैक्षिक कैरोसेल, ब्रांड पोस्ट और ऑडियंस जुड़ाव को संतुलित करने वाला डेमो मासिक सोशल मीडिया फ़्रेमवर्क।',
          scopeSummary: [
            'एकसमान 9-ग्रिड विज़ुअल फ़ीड डिज़ाइन',
            'जागरूकता और पूछताछ के लिए कंटेंट पिलर्स',
            'कैप्शन फ़्रेमवर्क और एंगेजमेंट वर्कफ़्लो',
          ],
        },
      },
    },
    process: {
      kicker: 'कार्य योजना',
      title: 'हमारी प्रक्रिया',
      subtitle:
        'Discover → Strategize → Create → Optimize: स्पष्टता और बेहतर परिणाम के लिए हमारा 4-चरणीय फ्रेमवर्क।',
      stagePrefix: 'चरण',
      steps: {
        '01': {
          title: 'Discover',
          description:
            'क्लाइंट के बिज़नेस, ऑडियंस, चुनौतियों और लक्ष्यों को विस्तार से समझना।',
        },
        '02': {
          title: 'Strategize',
          description: 'प्रोजेक्ट की ज़रूरतों के आधार पर उपयुक्त योजना तैयार करना।',
        },
        '03': {
          title: 'Create',
          description: 'तय किए गए समाधान को डिज़ाइन, डेवलप, एडिट या लॉन्च करना।',
        },
        '04': {
          title: 'Optimize',
          description:
            'प्रदर्शन की समीक्षा करना और आगे सुधार के अवसरों की पहचान करना।',
        },
      },
    },
    audit: {
      kicker: 'डिजिटल रेडीनेस चेकलिस्ट',
      title: 'क्या आपका बिज़नेस डिजिटल ग्रोथ के लिए तैयार है?',
      subtitle:
        'जो सुविधाएं आपके पास पहले से हैं उन्हें टिक करें और जानें कि किन क्षेत्रों में सुधार से तेज़ ग्रोथ मिल सकती है।',
      scoreLabel: 'सक्रिय आधार',
      allReadyTitle: 'मज़बूत डिजिटल आधार — स्केल करने के लिए तैयार',
      allReadyDesc:
        'आपके सभी 5 प्रमुख स्तंभ तैयार हैं। अब हम Meta Ads, Google Ads और क्रिएटिव वीडियो से आपकी पहुंच और बढ़ा सकते हैं।',
      gapsTitle: 'आपके बिज़नेस के लिए सुझाए गए प्राथमिकता क्षेत्र',
      recommendedLabel: 'सुझाई गई सेवाएं:',
      discussAuditCta: 'WhatsApp पर अपनी चेकलिस्ट साझा करें',
      items: [
        {
          id: 'fast-website',
          label: 'मोबाइल-फ्रेंडली वेबसाइट या मोबाइल ऐप और स्पष्ट CTA बटन',
          detail: 'वेब और मोबाइल पर विज़िटर्स को सीधे ग्राहकों में बदलने में सहायक।',
          recommendedService: 'Website Development, App Development',
        },
        {
          id: 'paid-tracking',
          label: 'सुव्यवस्थित Meta Ads या Google Ads लीड कैंपेन',
          detail: 'आपकी सेवा खोज रहे सही ग्राहकों तक सीधी पहुंच।',
          recommendedService: 'Meta Ads, Google Ads',
        },
        {
          id: 'video-reels',
          label: 'मज़बूत हुक वाले नियमित Reels / Shorts वीडियो',
          detail: 'शॉर्ट वीडियो ब्रांड की पहचान और विश्वास तेज़ी से बढ़ाते हैं।',
          recommendedService: 'Video Editing',
        },
        {
          id: 'brand-visuals',
          label: 'प्रोफेशनल ब्रांड ग्राफिक्स, बैनर और ऐड क्रिएटिव्स',
          detail: 'समान और आकर्षक विज़ुअल्स नए ग्राहकों पर तुरंत प्रभाव डालते हैं।',
          recommendedService: 'Graphic Design',
        },
        {
          id: 'social-calendar',
          label: 'मासिक सोशल मीडिया प्लान और सीधा WhatsApp लीड सिस्टम',
          detail: 'प्रोफ़ाइल विज़िट्स को सीधे बिज़नेस बातचीत में बदलता है।',
          recommendedService: 'Social Media Marketing',
        },
      ],
    },
    testimonials: {
      kicker: 'क्लाइंट फ़ीडबैक स्थान',
      title: 'ग्राहकों की राय',
      subtitle:
        'सत्यापित क्लाइंट फ़ीडबैक के लिए तैयार अनुभाग। वास्तविक क्लाइंट रिव्यू जुड़ने तक नीचे स्पष्ट रूप से डेमो प्लेसहोल्डर दिखाए गए हैं।',
      placeholderBadge: 'डेमो प्लेसहोल्डर',
      items: {
        'placeholder-1': {
          quote:
            'डेमो प्लेसहोल्डर — वास्तविक रिव्यू मिलने के बाद यहां Meta Ads और Google Ads से जुड़ा सत्यापित क्लाइंट फ़ीडबैक दिखाया जाएगा।',
          authorLabel: 'क्लाइंट नाम प्लेसहोल्डर',
          roleLabel: 'व्यवसाय स्वामी · डेमो प्लेसहोल्डर',
        },
        'placeholder-2': {
          quote:
            'डेमो प्लेसहोल्डर — वास्तविक रिव्यू मिलने के बाद यहां Website Development और App Development से जुड़ा सत्यापित फ़ीडबैक दिखाया जाएगा।',
          authorLabel: 'क्लाइंट नाम प्लेसहोल्डर',
          roleLabel: 'स्टार्टअप संस्थापक · डेमो प्लेसहोल्डर',
        },
        'placeholder-3': {
          quote:
            'डेमो प्लेसहोल्डर — वास्तविक रिव्यू मिलने के बाद यहां Video Editing, Graphic Design और Social Media Marketing से जुड़ा फ़ीडबैक दिखाया जाएगा।',
          authorLabel: 'क्लाइंट नाम प्लेसहोल्डर',
          roleLabel: 'ब्रांड क्रिएटर · डेमो प्लेसहोल्डर',
        },
      },
    },
    cta: {
      kicker: 'आइए जुड़ें',
      title: 'क्या आप अपने बिज़नेस को बढ़ाने के लिए तैयार हैं?',
      subtitle:
        'आइए आपके लक्ष्यों पर चर्चा करें और आपके बिज़नेस के लिए सही डिजिटल समाधान चुनें।',
      startProject: 'प्रोजेक्ट शुरू करें',
      chatWhatsapp: 'WhatsApp पर चैट करें',
    },
    contact: {
      kicker: 'संपर्क करें',
      title: 'आइए आपके प्रोजेक्ट पर बात करें',
      subtitle:
        'हमें अपनी ज़रूरत बताएं और जानें कि Smart Global Digital आपके बिज़नेस की कैसे मदद कर सकता है।',
      directPhone: 'सीधा फ़ोन नंबर',
      officialEmail: 'आधिकारिक ईमेल',
      officialPrefix: 'आधिकारिक',
      preferWhatsapp: 'तुरंत WhatsApp पर बात करना चाहते हैं?',
      quickResponse: 'त्वरित उत्तर',
      chatNow: 'अभी चैट करें',
      prefilledBanner: 'आपके चयन से चुनी गई सेवा:',
      clearPrefill: 'हटाएं',
      nameLabel: 'नाम',
      namePlaceholder: 'आपका पूरा नाम',
      emailLabel: 'ईमेल',
      phoneLabel: 'फ़ोन नंबर',
      companyLabel: 'बिज़नेस / कंपनी का नाम',
      companyPlaceholder: 'कंपनी या ब्रांड का नाम...',
      serviceLabel: 'कौन-सी सेवा चाहिए',
      chooseService: 'सेवा चुनें',
      otherServiceLabel: 'अन्य (Other)',
      budgetLabel: 'अनुमानित बजट',
      chooseBudget: 'अनुमानित बजट (वैकल्पिक)',
      budgetLabels: [
        'अभी तय नहीं — चर्चा करते हैं',
        'एक सेवा (Single Service)',
        'एक से अधिक सेवाएं',
        'पूर्ण वेबसाइट / ऐप प्रोजेक्ट',
        'मासिक डिजिटल मार्केटिंग',
      ],
      detailsLabel: 'प्रोजेक्ट विवरण',
      detailsPlaceholder:
        'अपने प्रोजेक्ट की आवश्यकताएं, लक्ष्य या समय-सीमा लिखें...',
      sendMessage: 'संदेश भेजें',
      trustNote:
        'यह फ़ॉर्म सीधे Smart Global Digital के लिए WhatsApp संदेश तैयार करता है — कोई स्पैम या बाहरी डेटाबेस नहीं।',
      workedWithUs: 'क्या आपने हमारे साथ काम किया है?',
      shareExperience: 'अपना अनुभव साझा करें',
      readyTitle: 'आपका WhatsApp संदेश भेजने के लिए तैयार है',
      readyDescPrefix: 'आपका विवरण ब्राउज़र में WhatsApp (',
      readyDescSuffix:
        ') के लिए तैयार किया गया है — कोई बाहरी डेटाबेस या स्वचालित ईमेल नहीं। यदि WhatsApp अपने-आप न खुले तो नीचे दिए बटन दबाएं:',
      openWhatsappBtn: 'WhatsApp में खोलें और भेजें',
      copyBtn: 'संदेश कॉपी करें',
      copiedBtn: 'संदेश कॉपी हो गया',
      errors: {
        fullName: 'कृपया अपना नाम दर्ज करें।',
        email: 'कृपया सही ईमेल पता दर्ज करें।',
        phone: 'कृपया सही फ़ोन नंबर दर्ज करें (7–15 अंक)।',
        service: 'कृपया कोई सेवा चुनें।',
        details: 'कृपया प्रोजेक्ट विवरण लिखें (कम से कम 10 अक्षर)।',
        feedback: 'कृपया अपना नाम और अनुभव की संक्षिप्त जानकारी लिखें।',
      },
      feedbackModal: {
        title: 'अपना अनुभव साझा करें',
        subtitlePrefix: 'अपना फ़ीडबैक सीधे ',
        subtitleSuffix: ' को WhatsApp पर भेजें।',
        nameLabel: 'आपका नाम',
        companyLabel: 'बिज़नेस / कंपनी (वैकल्पिक)',
        companyPlaceholder: 'आपका बिज़नेस या ब्रांड',
        experienceLabel: 'आपका अनुभव',
        experiencePlaceholder:
          'Smart Global Digital के साथ काम करने का आपका अनुभव कैसा रहा?',
        cancel: 'रद्द करें',
        submit: 'फ़ीडबैक भेजें',
        closeLabel: 'फ़ीडबैक बॉक्स बंद करें',
      },
    },
    faq: {
      kicker: 'सामान्य प्रश्न',
      title: 'अक्सर पूछे जाने वाले प्रश्न (FAQ)',
      subtitle:
        'हमारी सेवाओं, कार्यप्रणाली और प्रोजेक्ट शुरू करने से जुड़े स्पष्ट उत्तर।',
      items: {
        'faq-1': {
          question: 'Smart Global Digital कौन-कौन सी सेवाएं प्रदान करता है?',
          answer:
            'हम सात प्रमुख डिजिटल सेवाएं प्रदान करते हैं: Meta Ads, Google Ads, Video Editing, Graphic Design, Website Development, App Development और Social Media Marketing।',
        },
        'faq-2': {
          question: 'क्या मैं केवल एक ही सेवा के लिए काम शुरू कर सकता हूँ?',
          answer:
            'हाँ, बिल्कुल। आप किसी एक सेवा (जैसे Website Development, Video Editing या Meta Ads) से शुरुआत कर सकते हैं, या कई सेवाओं को मिलाकर पूरा डिजिटल प्लान चुन सकते हैं।',
        },
        'faq-3': {
          question: 'क्या आप छोटे व्यवसायों (Small Businesses) के लिए वेबसाइट बनाते हैं?',
          answer:
            'हाँ। हम छोटे व्यवसायों, स्टार्टअप्स, लोकल बिज़नेस, क्रिएटर्स और बढ़ते ब्रांड्स के लिए तेज़ और मोबाइल-फ्रेंडली वेबसाइट डिज़ाइन व डेवलप करते हैं।',
        },
        'faq-4': {
          question: 'क्या मैं WhatsApp के माध्यम से संपर्क कर सकता हूँ?',
          answer:
            'हाँ। आप +91 9942115446 पर सीधे WhatsApp के ज़रिए हमसे जुड़ सकते हैं—इसके लिए नीचे दिए गए फ्लोटिंग WhatsApp बटन या किसी भी सर्विस बटन पर क्लिक करें।',
        },
        'faq-5': {
          question: 'मैं अपने प्रोजेक्ट की आवश्यकताओं पर कैसे चर्चा कर सकता हूँ?',
          answer:
            'ऊपर दिए गए संपर्क फ़ॉर्म में अपना विवरण भरकर तैयार WhatsApp संदेश भेजें, या सीधे "WhatsApp पर चैट करें" बटन दबाकर तुरंत बातचीत शुरू करें।',
        },
        'faq-6': {
          question: 'काम शुरू करने की प्रक्रिया क्या है?',
          answer:
            'किसी भी सेवा पर "शुरू करें" या "आइए साथ काम करें" पर क्लिक करें, WhatsApp पर अपने लक्ष्य साझा करें, और हम Discover व Strategize चरणों के साथ आपकी मदद करेंगे।',
        },
      },
    },
    footer: {
      description:
        'Smart Global Digital छोटे व्यवसायों, स्टार्टअप्स, क्रिएटर्स और बढ़ते ब्रांड्स को परफॉर्मेंस मार्केटिंग, क्रिएटिव डिज़ाइन और आधुनिक वेब व ऐप डेवलपमेंट के ज़रिए आगे बढ़ने में मदद करता है।',
      chatWhatsapp: 'WhatsApp पर चैट करें',
      emailUs: 'ईमेल करें',
      quickLinks: 'त्वरित लिंक्स',
      faqLink: 'सामान्य प्रश्न',
      servicesHeading: 'सेवाएं',
      connectHeading: 'संपर्क सूत्र',
      whatsappLabel: 'WhatsApp:',
      emailLabel: 'ईमेल:',
      followUs: 'सोशल मीडिया पर जुड़ें',
      rightsReserved: 'सर्वाधिकार सुरक्षित।',
      privacyPolicy: 'गोपनीयता नीति (Privacy Policy)',
      termsConditions: 'नियम एवं शर्तें (Terms)',
    },
    legal: {
      privacyTitle: 'गोपनीयता नीति (Privacy Policy)',
      termsTitle: 'नियम एवं शर्तें (Terms and Conditions)',
      closeLabel: 'दस्तावेज़ बंद करें',
      backBtn: 'वेबसाइट पर वापस जाएं',
      privacySections: [
        {
          heading: '1. आपके द्वारा साझा की गई जानकारी',
          body: 'जब आप इस वेबसाइट पर संपर्क फ़ॉर्म भरते हैं, तो आपका विवरण सीधे आपके ब्राउज़र में WhatsApp संदेश तैयार करने के लिए उपयोग होता है। यह वेबसाइट फ़ॉर्म की जानकारी किसी बाहरी डेटाबेस में सेव नहीं करती।',
        },
        {
          heading: '2. थर्ड-पार्टी प्लेटफ़ॉर्म',
          body: 'WhatsApp, ईमेल या सोशल मीडिया लिंक पर क्लिक करने से वे संबंधित प्लेटफ़ॉर्म खुलते हैं जिनकी अपनी गोपनीयता नीति और शर्तें लागू होती हैं।',
        },
        {
          heading: '3. थीम और भाषा प्राथमिकताएं',
          body: 'हम आपकी चुनी हुई कलर थीम और भाषा को याद रखने के लिए ब्राउज़र के localStorage में केवल हल्की सेटिंग्स (sgd-color-theme और sgd-lang) सेव करते हैं।',
        },
      ],
      termsSections: [
        {
          heading: '1. सेवाओं का दायरा',
          body: 'Smart Global Digital एक Digital Marketing, Creative Design, and Technology Agency है जो आपसी सहमति के आधार पर Meta Ads, Google Ads, Video Editing, Graphic Design, Website Development, App Development और Social Media Marketing सेवाएं प्रदान करती है।',
        },
        {
          heading: '2. विज्ञापन बजट और थर्ड-पार्टी प्लेटफ़ॉर्म',
          body: 'Meta Ads या Google Ads पर विज्ञापन खर्च, डोमेन और होस्टिंग शुल्क एजेंसी फ़ीस से अलग होते हैं जब तक लिखित में अन्यथा तय न हो। प्लेटफ़ॉर्म परिणाम बाज़ार स्थितियों पर निर्भर करते हैं और इनकी गारंटी नहीं दी जाती।',
        },
      ],
    },
  },
};
