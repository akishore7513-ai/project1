import React from 'react';

interface AkMonogramProps {
  className?: string;
  size?: number;
}

/**
 * Metallic gold AK monogram SVG used in navbar, intro fallback, placeholders, and footer.
 */
export const AkMonogram: React.FC<AkMonogramProps> = ({ className = '', size = 36 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="akBrandGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F3D982" />
          <stop offset="48%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#9C7A1B" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill="#0C0E14" />
      <rect
        x="1.5"
        y="1.5"
        width="61"
        height="61"
        rx="12.5"
        stroke="url(#akBrandGold)"
        strokeOpacity="0.45"
        strokeWidth="1.5"
      />
      <path
        d="M11 46L22.2 18L29.2 46H24.3L22.6 38.6H17.5L15.6 46H11ZM18.5 34.4H21.7L20.1 27.6L18.5 34.4Z"
        fill="url(#akBrandGold)"
      />
      <path
        d="M34.5 18H39.4V31L49.2 18H54.8L44.3 31.2L55.2 46H49.3L41 34.4L39.4 36.4V46H34.5V18Z"
        fill="url(#akBrandGold)"
      />
      <circle cx="52" cy="12" r="2.4" fill="#38BDF8" />
    </svg>
  );
};
