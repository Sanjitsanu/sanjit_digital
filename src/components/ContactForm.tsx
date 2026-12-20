import React, { memo, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Check,
  Copy,
  Lock,
  Mail,
  MessageSquare,
  Phone,
  Send,
  X,
} from 'lucide-react';
import {
  BUDGET_OPTIONS,
  SERVICE_OPTIONS,
  SITE_CONFIG,
} from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { useModalFocusTrap } from '../hooks/useModalFocusTrap';
import { ContactFormData, ContactPrefillPayload } from '../types';
import {
  buildContactFormWhatsAppUrl,
  buildExperienceFeedbackWhatsAppUrl,
  buildWhatsAppUrl,
  formatContactWhatsAppMessage,
} from '../utils/whatsapp';
import { Button } from './Button';
import { SocialIcon } from './SocialIcon';
import { WhatsAppIcon } from './WhatsAppButton';

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  service?: string;
  details?: string;
}

const INITIAL_FORM: ContactFormData = {
  fullName: '',
  email: '',
  phone: '',
  company: '',
  service: '',
  budget: '',
  details: '',
};

interface ContactFormProps {
  prefill?: ContactPrefillPayload | null;
  onClearPrefill?: () => void;
}

/**
 * Validated ContactForm section (#2, #8, #9, #15, #18, #22).
 * Accepts pre-selected service & scope details from Service Cards, Portfolio, and Scope Builder,
 * builds an encoded WhatsApp message locally, and includes a focus-trapped Experience Feedback dialog.
 */
export const ContactForm: React.FC<ContactFormProps> = memo(
  ({ prefill, onClearPrefill }) => {
    const { t } = useLanguage();
    const [formData, setFormData] = useState<ContactFormData>(INITIAL_FORM);
    const [errors, setErrors] = useState<FormErrors>({});
    const [preparedUrl, setPreparedUrl] = useState<string | null>(null);
    const [preparedText, setPreparedText] = useState<string>('');
    const [copiedMessage, setCopiedMessage] = useState(false);
    const [socialNotice, setSocialNotice] = useState<string | null>(null);

    // Experience Feedback Modal State
    const [feedbackOpen, setFeedbackOpen] = useState(false);
    const [feedbackName, setFeedbackName] = useState('');
    const [feedbackCompany, setFeedbackCompany] = useState('');
    const [feedbackMessage, setFeedbackMessage] = useState('');
    const [feedbackError, setFeedbackError] = useState<string | null>(null);
    const feedbackModalRef = useRef<HTMLDivElement>(null);

    const closeFeedbackModal = useCallback(() => setFeedbackOpen(false), []);

    useModalFocusTrap(feedbackOpen, closeFeedbackModal, feedbackModalRef);

    // Apply pre-selected service or scope brief when visitor clicks from Service Card / Portfolio / Scope Builder (#15)
    useEffect(() => {
      if (!prefill) return;
      setFormData((prev) => ({
        ...prev,
        service: prefill.service || prev.service,
        details: prefill.details ? prefill.details : prev.details,
      }));
      setErrors((prev) => ({
        ...prev,
        service: undefined,
        details: prefill.details ? undefined : prev.details,
      }));
    }, [prefill]);

    const openExternalHref = (href: string) => {
      const anchor = document.createElement('a');
      anchor.href = href;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
    };

    const validate = (data: ContactFormData): FormErrors => {
      const nextErrors: FormErrors = {};

      if (!data.fullName.trim() || data.fullName.trim().length < 2) {
        nextErrors.fullName = t.contact.errors.fullName;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!data.email.trim() || !emailRegex.test(data.email.trim())) {
        nextErrors.email = t.contact.errors.email;
      }

      const cleanedPhone = data.phone.replace(/[\s()-]/g, '');
      const phoneRegex = /^\+?[0-9]{7,15}$/;
      if (!cleanedPhone || !phoneRegex.test(cleanedPhone)) {
        nextErrors.phone = t.contact.errors.phone;
      }

      if (!data.service) {
        nextErrors.service = t.contact.errors.service;
      }

      if (!data.details.trim() || data.details.trim().length < 10) {
        nextErrors.details = t.contact.errors.details;
      }

      return nextErrors;
    };

    const handleChange = (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >
    ) => {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));
      if (errors[name as keyof FormErrors]) {
        setErrors((prev) => ({ ...prev, [name]: undefined }));
      }
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const validationErrors = validate(formData);
      setErrors(validationErrors);

      if (Object.keys(validationErrors).length > 0) {
        setPreparedUrl(null);
        return;
      }

      const formattedText = formatContactWhatsAppMessage(formData);
      const whatsappHref = buildContactFormWhatsAppUrl(formData);

      setPreparedText(formattedText);
      setPreparedUrl(whatsappHref);
      setCopiedMessage(false);

      openExternalHref(whatsappHref);
    };

    const handleCopyPreparedMessage = async () => {
      if (!preparedText) return;
      try {
        await navigator.clipboard.writeText(preparedText);
        setCopiedMessage(true);
        window.setTimeout(() => setCopiedMessage(false), 2500);
      } catch {
        // Clipboard fallback ignored safely
      }
    };

    const handleFeedbackSubmit = (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (!feedbackName.trim() || feedbackMessage.trim().length < 8) {
        setFeedbackError(t.contact.errors.feedback);
        return;
      }
      setFeedbackError(null);
      const feedbackHref = buildExperienceFeedbackWhatsAppUrl(
        feedbackName,
        feedbackCompany,
        feedbackMessage
      );
      openExternalHref(feedbackHref);
      setFeedbackOpen(false);
      setFeedbackName('');
      setFeedbackCompany('');
      setFeedbackMessage('');
    };

    return (
      <section
        id="contact"
        className="relative z-10 py-20 sm:py-24 border-t border-b border-[var(--border)] theme-smooth scroll-mt-16 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 sgd-ambient-glow-bl"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Direct Contact Cards & Instant WhatsApp Card */}
            <div className="lg:col-span-5">
              <p className="text-xs sm:text-sm font-semibold tracking-wide text-[var(--accent-text)] mb-2 theme-smooth">
                {t.contact.kicker}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text)] [text-wrap:balance] theme-smooth">
                {t.contact.title}
              </h2>
              <p className="mt-3 text-base text-[var(--muted)] leading-relaxed theme-smooth">
                {t.contact.subtitle}
              </p>

              <div className="mt-7 space-y-3.5">
                {/* 1. Direct Phone */}
                <a
                  href={`tel:+${SITE_CONFIG.whatsappNumber}`}
                  className="group flex items-center gap-4 rounded-2xl glass-surface px-5 py-4 hover:border-[var(--accent)] hover:shadow-[0_12px_28px_-10px_var(--glow)] transition-[border-color,box-shadow,background-color] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  <span className="w-11 h-11 rounded-xl bg-[var(--accent-soft)] border border-[var(--border)] text-[var(--accent-text)] flex items-center justify-center shrink-0 theme-smooth">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-medium text-[var(--muted)]">
                      {t.contact.directPhone}
                    </span>
                    <span className="block font-display text-[15px] sm:text-base font-bold text-[var(--text)] mt-0.5 tabular-nums group-hover:text-[var(--accent-text)] transition-colors">
                      {SITE_CONFIG.whatsappDisplay}
                    </span>
                  </span>
                </a>

                {/* 2. Official Email (or configurable placeholder) */}
                {SITE_CONFIG.businessEmail ? (
                  <a
                    href={`mailto:${SITE_CONFIG.businessEmail}?subject=${encodeURIComponent(
                      'Project Inquiry — Smart Global Digital'
                    )}`}
                    className="group flex items-center gap-4 rounded-2xl glass-surface px-5 py-4 hover:border-[var(--accent)] hover:shadow-[0_12px_28px_-10px_var(--glow)] transition-[border-color,box-shadow,background-color] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  >
                    <span className="w-11 h-11 rounded-xl bg-[var(--accent-soft)] border border-[var(--border)] text-[var(--accent-text)] flex items-center justify-center shrink-0 theme-smooth">
                      <Mail className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-medium text-[var(--muted)]">
                        {t.contact.officialEmail}
                      </span>
                      <span className="block font-display text-[15px] sm:text-base font-bold text-[var(--text)] mt-0.5 break-all group-hover:text-[var(--accent-text)] transition-colors">
                        {SITE_CONFIG.businessEmail}
                      </span>
                    </span>
                  </a>
                ) : (
                  <div className="flex items-center gap-4 rounded-2xl glass-surface px-5 py-4">
                    <span className="w-11 h-11 rounded-xl bg-[var(--accent-soft)] border border-[var(--border)] text-[var(--accent-text)] flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-medium text-[var(--muted)]">
                        Official Email Placeholder
                      </span>
                      <span className="block text-sm text-[var(--muted)] mt-0.5">
                        Configure businessEmail in siteConfig.ts
                      </span>
                    </span>
                  </div>
                )}

                {/* 3–6. Official Social Profiles (using unified Button for placeholder fallback #8) */}
                {SITE_CONFIG.socialLinks.map((social) =>
                  social.url ? (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 rounded-2xl glass-surface px-5 py-4 hover:border-[var(--accent)] hover:shadow-[0_12px_28px_-10px_var(--glow)] transition-[border-color,box-shadow,background-color] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                    >
                      <span className="w-11 h-11 rounded-xl bg-[var(--accent-soft)] border border-[var(--border)] text-[var(--accent-text)] flex items-center justify-center shrink-0 theme-smooth">
                        <SocialIcon id={social.id} className="w-5 h-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-xs font-medium text-[var(--muted)]">
                          {t.contact.officialPrefix} {social.label}
                        </span>
                        <span className="block font-display text-[15px] sm:text-base font-bold text-[var(--text)] mt-0.5 truncate group-hover:text-[var(--accent-text)] transition-colors">
                          {social.handle ?? social.label}
                        </span>
                      </span>
                    </a>
                  ) : (
                    <Button
                      key={social.id}
                      variant="outline"
                      disableTilt
                      onClick={() =>
                        setSocialNotice(
                          `${social.label} placeholder — add your URL in src/config/siteConfig.ts.`
                        )
                      }
                      className="w-full justify-start px-5 py-4 rounded-2xl"
                    >
                      <span className="w-11 h-11 rounded-xl bg-[var(--accent-soft)] border border-[var(--border)] text-[var(--accent-text)] group-hover:text-current flex items-center justify-center shrink-0">
                        <SocialIcon id={social.id} className="w-5 h-5" />
                      </span>
                      <span className="min-w-0 flex-1 text-left">
                        <span className="block text-xs font-medium opacity-75">
                          {social.label} Placeholder
                        </span>
                        <span className="block text-sm font-medium mt-0.5">
                          Configure URL in siteConfig.ts
                        </span>
                      </span>
                    </Button>
                  )
                )}

                {socialNotice && (
                  <p className="text-xs text-[var(--accent-text)] px-1">
                    {socialNotice}
                  </p>
                )}

                {/* Instant WhatsApp Highlight Card with WCAG-safe status colors (#2) */}
                <div className="pt-2">
                  <div className="rounded-2xl bg-[var(--status-whatsapp-bg)] border border-[var(--status-whatsapp-border)] px-5 py-4 flex flex-wrap sm:flex-nowrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="w-11 h-11 rounded-xl bg-[var(--status-whatsapp-bg)] border border-[var(--status-whatsapp-border)] text-[var(--status-whatsapp)] flex items-center justify-center shrink-0">
                        <MessageSquare className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-display text-sm font-bold text-[var(--text)]">
                          {t.contact.preferWhatsapp}
                        </p>
                        <p className="text-xs font-semibold text-[var(--status-whatsapp)] mt-0.5 tabular-nums">
                          {SITE_CONFIG.whatsappDisplay} ·{' '}
                          {t.contact.quickResponse}
                        </p>
                      </div>
                    </div>

                    <Button
                      variant="whatsapp"
                      size="sm"
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full px-5"
                    >
                      <span>{t.contact.chatNow}</span>
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Elevated Project Inquiry Form Card */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl glass-surface p-6 sm:p-9">
                {/* Pre-selected Service Context Banner (#15) */}
                <AnimatePresence>
                  {prefill && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="mb-5 rounded-xl bg-[var(--accent-soft)] border border-[var(--border)] px-4 py-3 flex items-center justify-between gap-3 text-xs"
                    >
                      <p className="text-[var(--text)]">
                        <span className="text-[var(--muted)]">
                          {t.contact.prefilledBanner}
                        </span>{' '}
                        <strong className="font-semibold text-[var(--accent-text)]">
                          {prefill.service}
                        </strong>
                      </p>
                      {onClearPrefill && (
                        <Button
                          variant="ghost"
                          size="sm"
                          disableTilt
                          onClick={onClearPrefill}
                          className="px-2.5 py-1 text-xs"
                        >
                          {t.contact.clearPrefill}
                        </Button>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>

                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Row 1: Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-[13px] font-semibold text-[var(--text)] mb-2"
                      >
                        {t.contact.nameLabel}{' '}
                        <span className="text-[var(--status-error)]">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder={t.contact.namePlaceholder}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={
                          errors.fullName ? 'fullName-error' : undefined
                        }
                        className={`w-full rounded-xl border px-4 py-3 text-sm bg-[var(--bg-elevated)] text-[var(--text)] placeholder:text-[var(--muted)]/65 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/40 focus:border-[var(--accent)] transition-colors ${
                          errors.fullName
                            ? 'border-[var(--status-error)]'
                            : 'border-[var(--border)]'
                        }`}
                      />
                      {errors.fullName && (
                        <p
                          id="fullName-error"
                          role="alert"
                          className="mt-1.5 text-xs text-[var(--status-error)]"
                        >
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-[13px] font-semibold text-[var(--text)] mb-2"
                      >
                        {t.contact.emailLabel}{' '}
                        <span className="text-[var(--status-error)]">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="name@example.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? 'email-error' : undefined
                        }
                        className={`w-full rounded-xl border px-4 py-3 text-sm bg-[var(--bg-elevated)] text-[var(--text)] placeholder:text-[var(--muted)]/65 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/40 focus:border-[var(--accent)] transition-colors ${
                          errors.email
                            ? 'border-[var(--status-error)]'
                            : 'border-[var(--border)]'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="email-error"
                          role="alert"
                          className="mt-1.5 text-xs text-[var(--status-error)]"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Row 2: Phone & Business / Company */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-[13px] font-semibold text-[var(--text)] mb-2"
                      >
                        {t.contact.phoneLabel}{' '}
                        <span className="text-[var(--status-error)]">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 XXXXX XXXXX"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={
                          errors.phone ? 'phone-error' : undefined
                        }
                        className={`w-full rounded-xl border px-4 py-3 text-sm bg-[var(--bg-elevated)] text-[var(--text)] placeholder:text-[var(--muted)]/65 tabular-nums focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/40 focus:border-[var(--accent)] transition-colors ${
                          errors.phone
                            ? 'border-[var(--status-error)]'
                            : 'border-[var(--border)]'
                        }`}
                      />
                      {errors.phone && (
                        <p
                          id="phone-error"
                          role="alert"
                          className="mt-1.5 text-xs text-[var(--status-error)]"
                        >
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="company"
                        className="block text-[13px] font-semibold text-[var(--text)] mb-2"
                      >
                        {t.contact.companyLabel}
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder={t.contact.companyPlaceholder}
                        className="w-full rounded-xl border border-[var(--border)] px-4 py-3 text-sm bg-[var(--bg-elevated)] text-[var(--text)] placeholder:text-[var(--muted)]/65 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/40 focus:border-[var(--accent)] transition-colors"
                      />
                    </div>
                  </div>

                  {/* Row 3: Service Interested & Budget */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="service"
                        className="block text-[13px] font-semibold text-[var(--text)] mb-2"
                      >
                        {t.contact.serviceLabel}{' '}
                        <span className="text-[var(--status-error)]">*</span>
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.service)}
                        aria-describedby={
                          errors.service ? 'service-error' : undefined
                        }
                        className={`w-full rounded-xl border px-4 py-3 text-sm bg-[var(--bg-elevated)] text-[var(--text)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/40 focus:border-[var(--accent)] transition-colors ${
                          errors.service
                            ? 'border-[var(--status-error)]'
                            : 'border-[var(--border)]'
                        }`}
                      >
                        <option value="">{t.contact.chooseService}</option>
                        {SERVICE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option === 'Other'
                              ? t.contact.otherServiceLabel
                              : option}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p
                          id="service-error"
                          role="alert"
                          className="mt-1.5 text-xs text-[var(--status-error)]"
                        >
                          {errors.service}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="budget"
                        className="block text-[13px] font-semibold text-[var(--text)] mb-2"
                      >
                        {t.contact.budgetLabel}
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-[var(--border)] px-4 py-3 text-sm bg-[var(--bg-elevated)] text-[var(--text)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/40 focus:border-[var(--accent)] transition-colors"
                      >
                        <option value="">{t.contact.chooseBudget}</option>
                        {BUDGET_OPTIONS.map((option, idx) => (
                          <option key={option} value={option}>
                            {t.contact.budgetLabels[idx] ?? option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Row 4: Details */}
                  <div>
                    <label
                      htmlFor="details"
                      className="block text-[13px] font-semibold text-[var(--text)] mb-2"
                    >
                      {t.contact.detailsLabel}{' '}
                      <span className="text-[var(--status-error)]">*</span>
                    </label>
                    <textarea
                      id="details"
                      name="details"
                      rows={4}
                      value={formData.details}
                      onChange={handleChange}
                      placeholder={t.contact.detailsPlaceholder}
                      aria-invalid={Boolean(errors.details)}
                      aria-describedby={
                        errors.details ? 'details-error' : undefined
                      }
                      className={`w-full rounded-xl border px-4 py-3 text-sm bg-[var(--bg-elevated)] text-[var(--text)] placeholder:text-[var(--muted)]/65 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/40 focus:border-[var(--accent)] transition-colors resize-y ${
                        errors.details
                          ? 'border-[var(--status-error)]'
                          : 'border-[var(--border)]'
                      }`}
                    />
                    {errors.details && (
                      <p
                        id="details-error"
                        role="alert"
                        className="mt-1.5 text-xs text-[var(--status-error)]"
                      >
                        {errors.details}
                      </p>
                    )}
                  </div>

                  {/* Full-Width Animated Primary Submit Button */}
                  <div className="pt-1">
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      className="w-full py-4"
                    >
                      <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{t.contact.sendMessage}</span>
                    </Button>
                  </div>
                </form>

                {/* Prepared WhatsApp Confirmation Fallback */}
                {preparedUrl && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-6 pt-5 border-t border-[var(--border)]"
                  >
                    <p className="font-display text-sm font-bold text-[var(--text)]">
                      {t.contact.readyTitle}
                    </p>
                    <p className="mt-1 text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
                      {t.contact.readyDescPrefix}
                      {SITE_CONFIG.whatsappDisplay}
                      {t.contact.readyDescSuffix}
                    </p>

                    <div className="mt-3.5 flex flex-wrap items-center gap-3">
                      <Button
                        variant="whatsapp"
                        size="sm"
                        href={preparedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <WhatsAppIcon className="w-4 h-4 shrink-0" />
                        <span>{t.contact.openWhatsappBtn}</span>
                      </Button>

                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleCopyPreparedMessage}
                      >
                        {copiedMessage ? (
                          <>
                            <Check
                              className="w-3.5 h-3.5 text-[var(--status-whatsapp)] group-hover:text-current"
                              aria-hidden="true"
                            />
                            <span>{t.contact.copiedBtn}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{t.contact.copyBtn}</span>
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                )}

                {/* Direct Connection Trust Note & Share Experience Footer */}
                <div className="mt-5 text-center">
                  <p className="inline-flex items-center justify-center gap-1.5 text-xs text-[var(--muted)]">
                    <Lock
                      className="w-3.5 h-3.5 text-[var(--status-demo)] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{t.contact.trustNote}</span>
                  </p>

                  <div className="mt-5 pt-5 border-t border-[var(--border)] text-xs sm:text-[13px] text-[var(--muted)] flex flex-wrap items-center justify-center gap-2">
                    <span>{t.contact.workedWithUs}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setFeedbackError(null);
                        setFeedbackOpen(true);
                      }}
                      className="text-[var(--accent-text)]"
                    >
                      <span>{t.contact.shareExperience}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Animated & Focus-Trapped Share Your Experience Modal (#9, #18) */}
        <AnimatePresence>
          {feedbackOpen && (
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="feedback-modal-title"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/75"
              onClick={closeFeedbackModal}
            >
              <motion.div
                ref={feedbackModalRef}
                tabIndex={-1}
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-md rounded-3xl glass-surface p-6 sm:p-7 focus:outline-none"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3
                      id="feedback-modal-title"
                      className="font-display text-lg font-bold text-[var(--text)]"
                    >
                      {t.contact.feedbackModal.title}
                    </h3>
                    <p className="mt-1 text-xs text-[var(--muted)]">
                      {t.contact.feedbackModal.subtitlePrefix}
                      {SITE_CONFIG.businessName}
                      {t.contact.feedbackModal.subtitleSuffix}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={closeFeedbackModal}
                    aria-label={t.contact.feedbackModal.closeLabel}
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </Button>
                </div>

                <form onSubmit={handleFeedbackSubmit} className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="feedback-name"
                      className="block text-xs font-semibold text-[var(--text)] mb-1.5"
                    >
                      {t.contact.feedbackModal.nameLabel}{' '}
                      <span className="text-[var(--status-error)]">*</span>
                    </label>
                    <input
                      id="feedback-name"
                      type="text"
                      value={feedbackName}
                      onChange={(e) => setFeedbackName(e.target.value)}
                      placeholder={t.contact.namePlaceholder}
                      className="w-full rounded-xl border border-[var(--border)] px-3.5 py-2.5 text-sm bg-[var(--bg-elevated)] text-[var(--text)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/40 focus:border-[var(--accent)]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="feedback-company"
                      className="block text-xs font-semibold text-[var(--text)] mb-1.5"
                    >
                      {t.contact.feedbackModal.companyLabel}
                    </label>
                    <input
                      id="feedback-company"
                      type="text"
                      value={feedbackCompany}
                      onChange={(e) => setFeedbackCompany(e.target.value)}
                      placeholder={t.contact.feedbackModal.companyPlaceholder}
                      className="w-full rounded-xl border border-[var(--border)] px-3.5 py-2.5 text-sm bg-[var(--bg-elevated)] text-[var(--text)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/40 focus:border-[var(--accent)]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="feedback-message"
                      className="block text-xs font-semibold text-[var(--text)] mb-1.5"
                    >
                      {t.contact.feedbackModal.experienceLabel}{' '}
                      <span className="text-[var(--status-error)]">*</span>
                    </label>
                    <textarea
                      id="feedback-message"
                      rows={3}
                      value={feedbackMessage}
                      onChange={(e) => setFeedbackMessage(e.target.value)}
                      placeholder={
                        t.contact.feedbackModal.experiencePlaceholder
                      }
                      className="w-full rounded-xl border border-[var(--border)] px-3.5 py-2.5 text-sm bg-[var(--bg-elevated)] text-[var(--text)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/40 focus:border-[var(--accent)] resize-y"
                    />
                  </div>

                  {feedbackError && (
                    <p
                      role="alert"
                      className="text-xs text-[var(--status-error)]"
                    >
                      {feedbackError}
                    </p>
                  )}

                  <div className="flex items-center justify-end gap-2.5 pt-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={closeFeedbackModal}
                    >
                      {t.contact.feedbackModal.cancel}
                    </Button>
                    <Button type="submit" variant="primary" size="sm">
                      <Send className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.contact.feedbackModal.submit}</span>
                    </Button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    );
  }
);

ContactForm.displayName = 'ContactForm';
export default ContactForm;
