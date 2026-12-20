import { SITE_CONFIG } from '../config/siteConfig';
import { ContactFormData } from '../types';

/**
 * Safely constructs a WhatsApp click-to-chat URL with an encoded text message.
 */
export function buildWhatsAppUrl(message?: string): string {
  const cleanMessage = (message ?? SITE_CONFIG.defaultWhatsappMessage).trim();
  return `${SITE_CONFIG.whatsappBaseUrl}?text=${encodeURIComponent(cleanMessage)}`;
}

/**
 * Context-aware WhatsApp message based on which section the visitor is currently viewing (#16).
 */
export function buildSectionWhatsAppUrl(activeSectionHref: string): string {
  const sectionPrompts: Record<string, string> = {
    '#home': SITE_CONFIG.defaultWhatsappMessage,
    '#services':
      'Hello Smart Global Digital! I am exploring your Digital Services and would like guidance on the right service for my business.',
    '#scope-builder':
      'Hello Smart Global Digital! I am planning a custom multi-service scope on your website and would like to discuss my project.',
    '#about':
      'Hello Smart Global Digital! I read about your agency approach and would like to discuss how we can collaborate.',
    '#portfolio':
      'Hello Smart Global Digital! I am viewing your Creative Portfolio demos and would like to discuss a similar project.',
    '#process':
      'Hello Smart Global Digital! I reviewed your 4-stage process and would like to start with a Discovery discussion.',
    '#contact':
      'Hello Smart Global Digital! I am on your Contact section and would like to discuss my project requirements directly.',
    '#faq':
      'Hello Smart Global Digital! I have a quick question about your digital services.',
  };

  return buildWhatsAppUrl(
    sectionPrompts[activeSectionHref] ?? SITE_CONFIG.defaultWhatsappMessage
  );
}

/**
 * Generates a prefilled WhatsApp URL for a specific Smart Global Digital service.
 */
export function buildServiceWhatsAppUrl(serviceName: string): string {
  const message = `Hello Smart Global Digital! I am interested in your ${serviceName} service. Please share more details.`;
  return buildWhatsAppUrl(message);
}

/**
 * Generates a prefilled WhatsApp URL when inquiring about a portfolio concept category.
 */
export function buildPortfolioWhatsAppUrl(
  projectTitle: string,
  category: string
): string {
  const message = `Hello Smart Global Digital! I viewed the "${projectTitle}" (${category}) demo in your portfolio and would like to discuss a similar project for my business.`;
  return buildWhatsAppUrl(message);
}

/**
 * Formats an interactive Project Scope Builder selection into a clean WhatsApp inquiry (#21).
 */
export function formatScopeBuilderMessage(params: {
  services: string[];
  goal: string;
  timeline: string;
}): string {
  const lines = [
    `Hello ${SITE_CONFIG.businessName}! I built a custom project scope on your website:`,
    '',
    `Selected Services: ${params.services.join(', ')}`,
    `Primary Goal: ${params.goal}`,
    `Preferred Timeline: ${params.timeline}`,
    '',
    'Please share next steps so we can discuss this scope.',
  ];
  return lines.join('\n');
}

export function buildScopeBuilderWhatsAppUrl(params: {
  services: string[];
  goal: string;
  timeline: string;
}): string {
  return buildWhatsAppUrl(formatScopeBuilderMessage(params));
}

/**
 * Formats a Digital Presence Self-Audit summary into a WhatsApp consultation request (#25).
 */
export function buildAuditWhatsAppUrl(
  missingAreas: string[],
  recommendedServices: string[]
): string {
  if (missingAreas.length === 0) {
    return buildWhatsAppUrl(
      `Hello ${SITE_CONFIG.businessName}! I completed your Digital Readiness Checklist—all core foundations are active, and I would like to discuss scaling further.`
    );
  }
  const lines = [
    `Hello ${SITE_CONFIG.businessName}! I completed the Digital Readiness Self-Audit on your website.`,
    '',
    `Areas I want to improve: ${missingAreas.join(', ')}`,
    `Recommended Services: ${recommendedServices.join(', ')}`,
    '',
    'Let us discuss how to strengthen these areas for my business.',
  ];
  return buildWhatsAppUrl(lines.join('\n'));
}

/**
 * Formats validated contact form details into a clean, readable WhatsApp inquiry message.
 */
export function formatContactWhatsAppMessage(data: ContactFormData): string {
  const lines = [
    `Hello ${SITE_CONFIG.businessName}! I would like to start a project.`,
    '',
    `Name: ${data.fullName.trim()}`,
    `Email: ${data.email.trim()}`,
    `Phone: ${data.phone.trim()}`,
  ];

  if (data.company && data.company.trim() !== '') {
    lines.push(`Business / Company: ${data.company.trim()}`);
  }

  lines.push(`Service Interested: ${data.service}`);

  if (data.budget && data.budget.trim() !== '') {
    lines.push(`Estimated Budget: ${data.budget}`);
  }

  lines.push('', 'Message:', data.details.trim());

  return lines.join('\n');
}

/**
 * Builds the full WhatsApp URL from validated contact form data.
 */
export function buildContactFormWhatsAppUrl(data: ContactFormData): string {
  return buildWhatsAppUrl(formatContactWhatsAppMessage(data));
}

/**
 * Builds a prefilled WhatsApp URL for clients sharing their review/experience.
 */
export function buildExperienceFeedbackWhatsAppUrl(
  name: string,
  company: string,
  feedback: string
): string {
  const lines = [
    `Hello ${SITE_CONFIG.businessName}! Here is my project experience feedback:`,
    '',
    `Name: ${name.trim()}`,
  ];
  if (company.trim()) {
    lines.push(`Business / Company: ${company.trim()}`);
  }
  lines.push('', 'Experience:', feedback.trim());
  return buildWhatsAppUrl(lines.join('\n'));
}
