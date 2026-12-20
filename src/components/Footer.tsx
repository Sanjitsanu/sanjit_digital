import React, { memo, useState } from 'react';
import { Mail } from 'lucide-react';
import { NAV_LINKS, SERVICES_DATA, SITE_CONFIG } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { LegalDocType } from '../types';
import { scrollToSectionId } from '../utils/navigation';
import { buildServiceWhatsAppUrl } from '../utils/whatsapp';
import { Button } from './Button';
import { Logo } from './Logo';
import { SocialIcon } from './SocialIcon';
import { WhatsAppButton } from './WhatsAppButton';

interface FooterProps {
  onOpenLegal: (doc: Exclude<LegalDocType, null>) => void;
}

export const Footer: React.FC<FooterProps> = memo(({ onOpenLegal }) => {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();
  const [socialFeedback, setSocialFeedback] = useState<string | null>(null);

  const navLabelMap: Record<string, string> = {
    '#home': t.nav.home,
    '#services': t.nav.services,
    '#about': t.nav.about,
    '#portfolio': t.nav.portfolio,
    '#process': t.nav.process,
    '#contact': t.nav.contact,
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    scrollToSectionId(href);
  };

  return (
    <footer className="relative z-10 glass-nav pt-16 pb-24 sm:pb-14 border-t border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-[var(--border)]">
          {/* Column 1: Brand & WhatsApp CTA */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-lg"
            >
              <Logo size="lg" />
            </a>

            <p className="text-sm leading-relaxed text-[var(--muted)] max-w-sm">
              {t.footer.description}
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-3">
              <WhatsAppButton
                label={t.footer.chatWhatsapp}
                variant="whatsapp"
                size="sm"
              />
              {SITE_CONFIG.businessEmail && (
                <Button
                  variant="outline"
                  size="sm"
                  href={`mailto:${SITE_CONFIG.businessEmail}`}
                >
                  <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{t.footer.emailUs}</span>
                </Button>
              )}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold text-[var(--text)] mb-4">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-sm text-[var(--muted)] hover:text-[var(--accent-text)] transition-colors"
                  >
                    {navLabelMap[link.href] ?? link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#scope-builder"
                  onClick={(e) => handleNavClick(e, '#scope-builder')}
                  className="text-sm text-[var(--muted)] hover:text-[var(--accent-text)] transition-colors"
                >
                  {t.nav.scope}
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  onClick={(e) => handleNavClick(e, '#faq')}
                  className="text-sm text-[var(--muted)] hover:text-[var(--accent-text)] transition-colors"
                >
                  {t.footer.faqLink}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: All 7 Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold text-[var(--text)] mb-4">
              {t.footer.servicesHeading}
            </h3>
            <ul className="space-y-2.5">
              {SERVICES_DATA.map((service) => (
                <li key={service.id}>
                  <a
                    href={buildServiceWhatsAppUrl(service.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[var(--muted)] hover:text-[var(--accent-text)] transition-colors"
                  >
                    {t.services.items[service.id]?.title ?? service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Connect & Social Channels / Placeholders */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-bold text-[var(--text)]">
              {t.footer.connectHeading}
            </h3>

            <div className="space-y-1.5 text-sm text-[var(--muted)]">
              <p className="tabular-nums">
                {t.footer.whatsappLabel}{' '}
                <span className="font-medium text-[var(--text)]">
                  {SITE_CONFIG.whatsappDisplay}
                </span>
              </p>
              {SITE_CONFIG.businessEmail && (
                <p className="break-all">
                  {t.footer.emailLabel}{' '}
                  <a
                    href={`mailto:${SITE_CONFIG.businessEmail}`}
                    className="font-medium text-[var(--text)] hover:text-[var(--accent-text)] transition-colors"
                  >
                    {SITE_CONFIG.businessEmail}
                  </a>
                </p>
              )}
            </div>

            <div>
              <p className="text-xs font-medium text-[var(--muted)] mb-2.5">
                {t.footer.followUs}
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {SITE_CONFIG.socialLinks.map((social) =>
                  social.url ? (
                    <Button
                      key={social.id}
                      variant="outline"
                      size="sm"
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5"
                    >
                      <SocialIcon
                        id={social.id}
                        className="w-3.5 h-3.5 shrink-0"
                      />
                      <span>{social.label}</span>
                    </Button>
                  ) : (
                    <Button
                      key={social.id}
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        setSocialFeedback(
                          `${social.label} placeholder — configure URL in siteConfig.ts.`
                        )
                      }
                      className="px-3 py-1.5"
                    >
                      <span>{social.label}</span>
                    </Button>
                  )
                )}
              </div>
              {socialFeedback && (
                <p className="mt-2 text-xs text-[var(--accent-text)]">
                  {socialFeedback}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal Links (with safe bottom padding clearance for mobile floating WhatsApp #14) */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--muted)]">
          <p>
            &copy; {currentYear} {SITE_CONFIG.businessName}.{' '}
            {t.footer.rightsReserved}
          </p>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onOpenLegal('privacy')}
              className="px-2.5 py-1 text-xs"
            >
              {t.footer.privacyPolicy}
            </Button>
            <span aria-hidden="true">·</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onOpenLegal('terms')}
              className="px-2.5 py-1 text-xs"
            >
              {t.footer.termsConditions}
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
});

Footer.displayName = 'Footer';
export default Footer;
