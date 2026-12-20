import React, { memo, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { useModalFocusTrap } from '../hooks/useModalFocusTrap';
import { LegalDocType } from '../types';
import { Button } from './Button';

interface LegalModalProps {
  activeDoc: LegalDocType;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = memo(
  ({ activeDoc, onClose }) => {
    const { t } = useLanguage();
    const modalRef = useRef<HTMLDivElement>(null);

    useModalFocusTrap(Boolean(activeDoc), onClose, modalRef);

    const isPrivacy = activeDoc === 'privacy';
    const sections = isPrivacy
      ? t.legal.privacySections
      : t.legal.termsSections;

    return (
      <AnimatePresence>
        {activeDoc && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="legal-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-black/80"
            onClick={onClose}
          >
            <motion.div
              ref={modalRef}
              tabIndex={-1}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-2xl max-h-[85vh] flex flex-col rounded-2xl glass-surface overflow-hidden focus:outline-none"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 px-6 py-5 border-b border-[var(--border)]">
                <div>
                  <p className="text-xs font-medium text-[var(--accent-text)]">
                    {SITE_CONFIG.businessName}
                  </p>
                  <h2
                    id="legal-modal-title"
                    className="font-display text-xl font-bold text-[var(--text)] mt-0.5"
                  >
                    {isPrivacy ? t.legal.privacyTitle : t.legal.termsTitle}
                  </h2>
                </div>

                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onClose}
                  aria-label={t.legal.closeLabel}
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </Button>
              </div>

              <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-sm leading-relaxed text-[var(--muted)]">
                {sections.map((section) => (
                  <section key={section.heading} className="space-y-2">
                    <h3 className="font-display text-base font-bold text-[var(--text)]">
                      {section.heading}
                    </h3>
                    <p>{section.body}</p>
                  </section>
                ))}
              </div>

              <div className="px-6 py-4 border-t border-[var(--border)] flex justify-end bg-[var(--bg-elevated)]">
                <Button variant="primary" size="md" onClick={onClose}>
                  <span>{t.legal.backBtn}</span>
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    );
  }
);

LegalModal.displayName = 'LegalModal';
export default LegalModal;
