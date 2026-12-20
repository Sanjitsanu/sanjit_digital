import React, { memo, useState } from 'react';
import { Layers } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  eager?: boolean;
  width?: number;
  height?: number;
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = memo(
  ({
    src,
    alt,
    fallbackTitle,
    className = '',
    eager = false,
    width = 800,
    height = 600,
  }) => {
    const [hasError, setHasError] = useState(false);

    if (hasError || !src) {
      return (
        <div
          role="img"
          aria-label={alt}
          className={`flex flex-col items-center justify-center p-6 text-center bg-[var(--bg-elevated)] ${className}`}
        >
          <div className="w-11 h-11 rounded-xl bg-[var(--accent-soft)] flex items-center justify-center text-[var(--accent-text)] mb-3">
            <Layers className="w-5 h-5" aria-hidden="true" />
          </div>
          <span className="text-sm font-medium text-[var(--text)]">
            {fallbackTitle}
          </span>
        </div>
      );
    }

    return (
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={className}
      />
    );
  }
);

ImageWithFallback.displayName = 'ImageWithFallback';
