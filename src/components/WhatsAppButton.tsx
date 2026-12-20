import React, { memo, useState } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useActiveSectionValue } from '../utils/themeStore';
import {
  buildSectionWhatsAppUrl,
  buildWhatsAppUrl,
} from '../utils/whatsapp';
import { Button, ButtonSize, ButtonVariant } from './Button';

export const WhatsAppIcon: React.FC<{ className?: string }> = ({
  className = 'w-5 h-5',
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.758.459 3.473 1.331 4.988L2 22l5.184-1.36a9.932 9.932 0 0 0 4.843 1.258h.004c5.515 0 9.969-4.453 9.969-9.969 0-2.664-1.037-5.169-2.921-7.052A9.906 9.906 0 0 0 12.031 2Zm0 18.234h-.003a8.257 8.257 0 0 1-4.21-1.153l-.302-.179-3.133.822.836-3.054-.197-.313a8.248 8.248 0 0 1-1.273-4.388c0-4.569 3.718-8.286 8.286-8.286 2.213 0 4.293.862 5.857 2.428a8.23 8.23 0 0 1 2.425 5.859c0 4.569-3.717 8.264-8.286 8.264Zm4.545-6.197c-.249-.125-1.473-.727-1.701-.81-.228-.083-.394-.125-.56.125-.166.249-.643.81-.789.976-.145.166-.29.187-.539.062-.249-.125-1.051-.387-2.002-1.235-.74-.66-1.239-1.476-1.385-1.725-.145-.249-.015-.384.109-.508.112-.112.249-.29.373-.436.125-.145.166-.249.249-.415.083-.166.042-.311-.021-.436-.062-.125-.56-1.349-.768-1.847-.202-.485-.407-.419-.56-.427l-.477-.008c-.166 0-.436.062-.664.311-.228.249-.871.851-.871 2.075s.892 2.407 1.017 2.573c.124.166 1.755 2.68 4.252 3.758.594.256 1.058.409 1.419.524.596.189 1.139.162 1.568.098.478-.071 1.473-.602 1.681-1.183.207-.581.207-1.079.145-1.183-.062-.104-.228-.166-.477-.291Z" />
  </svg>
);

interface WhatsAppButtonProps {
  message?: string;
  href?: string;
  label?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = memo(
  ({
    message,
    href,
    label = 'Chat on WhatsApp',
    variant = 'whatsapp',
    size = 'md',
    className = '',
  }) => {
    const targetUrl = href ?? buildWhatsAppUrl(message);

    return (
      <Button
        variant={variant}
        size={size}
        href={targetUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        <WhatsAppIcon
          className={size === 'sm' ? 'w-4 h-4 shrink-0' : 'w-5 h-5 shrink-0'}
        />
        <span>{label}</span>
      </Button>
    );
  }
);

WhatsAppButton.displayName = 'WhatsAppButton';

/**
 * Context-aware Floating WhatsApp CTA isolated via useActiveSectionValue()
 * so scrolling across sections never re-renders App.
 */
export const FloatingWhatsAppButton: React.FC = memo(() => {
  const { t } = useLanguage();
  const activeSection = useActiveSectionValue();
  const [dismissedLabel, setDismissedLabel] = useState(false);
  const url = buildSectionWhatsAppUrl(activeSection);

  return (
    <div className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 sm:bottom-6 sm:right-6 z-40 flex items-center gap-2.5">
      {!dismissedLabel && (
        <div className="hidden md:inline-flex items-center gap-1.5 rounded-full glass-surface pl-3.5 pr-1.5 py-1.5 text-xs font-semibold text-[var(--text)]">
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--status-whatsapp)] transition-colors"
          >
            {t.cta.chatWhatsapp}
          </a>
          <button
            type="button"
            onClick={() => setDismissedLabel(true)}
            aria-label="Hide WhatsApp prompt label"
            className="w-5 h-5 rounded-full hover:bg-[var(--bg-elevated)] text-[var(--muted)] hover:text-[var(--text)] flex items-center justify-center cursor-pointer"
          >
            <X className="w-3 h-3" aria-hidden="true" />
          </button>
        </div>
      )}

      <Button
        variant="whatsapp"
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        disableTilt
        aria-label="Chat with Smart Global Digital on WhatsApp (+91 9942115446)"
        title={t.cta.chatWhatsapp}
        className="w-13 h-13 sm:w-14 sm:h-14 p-0 rounded-full ring-4 ring-emerald-500/20"
      >
        <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7 shrink-0" />
      </Button>
    </div>
  );
});

FloatingWhatsAppButton.displayName = 'FloatingWhatsAppButton';
