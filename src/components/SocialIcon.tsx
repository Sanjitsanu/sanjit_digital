import React from 'react';
import { Globe } from 'lucide-react';

interface SocialIconProps {
  id: string;
  className?: string;
}

export const SocialIcon: React.FC<SocialIconProps> = ({
  id,
  className = 'w-4 h-4',
}) => {
  switch (id) {
    case 'instagram':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={className}
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case 'facebook':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className={className}
        >
          <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.24-1.46 1.49-1.46H16.6V4.45c-.28-.04-1.23-.12-2.34-.12-2.32 0-3.91 1.42-3.91 4.02v2.15H7.75v3h2.6V21h3.15Z" />
        </svg>
      );
    case 'telegram':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className={className}
        >
          <path d="M21.42 4.34a1.25 1.25 0 0 0-1.35-.18L3.16 11.2a1.1 1.1 0 0 0 .06 2.05l4.32 1.45 1.67 5.14a.95.95 0 0 0 1.62.35l2.44-2.55 4.46 3.29a1.22 1.22 0 0 0 1.92-.72l2.24-14.59a1.25 1.25 0 0 0-.47-1.28ZM9.18 14.23l8.67-5.46-6.9 6.62-.27 2.95-1.5-4.11Z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className={className}
        >
          <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.2C1.96 8.9 1.96 12 1.96 12s0 3.1.46 4.81a2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95c.46-1.71.46-4.81.46-4.81s0-3.1-.46-4.81ZM10 15.15V8.85L15.45 12 10 15.15Z" />
        </svg>
      );
    default:
      return <Globe className={className} aria-hidden="true" />;
  }
};
