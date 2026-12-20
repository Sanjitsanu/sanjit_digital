import React, { memo, useState } from 'react';
import { Globe } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

interface LogoProps {
  className?: string;
  compact?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = memo(
  ({ className = '', compact = false, size = 'md' }) => {
    const [imgError, setImgError] = useState(false);

    const dimensionClasses = {
      sm: 'w-8 h-8',
      md: 'w-10 h-10',
      lg: 'w-12 h-12',
    }[size];

    const pixelSize = {
      sm: 32,
      md: 40,
      lg: 48,
    }[size];

    const textSizeClasses = {
      sm: 'text-base',
      md: 'text-[17px] sm:text-lg',
      lg: 'text-lg sm:text-xl',
    }[size];

    return (
      <span
        className={`inline-flex items-center gap-3 whitespace-nowrap shrink-0 select-none ${className}`}
      >
        <span
          className={`relative ${dimensionClasses} aspect-square rounded-full overflow-hidden bg-[#060D1F] ring-1 ring-[var(--accent)]/55 shadow-[0_0_18px_var(--glow)] flex items-center justify-center shrink-0`}
        >
          {!imgError ? (
            <img
              src={SITE_CONFIG.logoUrl}
              alt={`${SITE_CONFIG.businessName} logo`}
              width={pixelSize}
              height={pixelSize}
              decoding="async"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover scale-[1.09]"
            />
          ) : (
            <>
              <Globe
                className="w-4 h-4 text-[var(--accent-text)]"
                aria-hidden="true"
              />
              {compact && (
                <span className="sr-only">{SITE_CONFIG.businessName}</span>
              )}
            </>
          )}
        </span>

        {!compact && (
          <span
            className={`font-display ${textSizeClasses} font-bold tracking-tight text-[var(--text)] theme-smooth`}
          >
            Smart{' '}
            <span className="text-[var(--accent-text)] theme-smooth">
              Global
            </span>{' '}
            Digital
          </span>
        )}
      </span>
    );
  }
);

Logo.displayName = 'Logo';
