import React from 'react';

/**
 * Multi-part SVG brand mark for Bagh-e-Gul Apothecary (`viewBox="0 0 151 130"`).
 * Preserves `.site-logo-full__icon`, `.site-logo-full__farm`, and `.site-logo-full__wordmark`
 * group geometry for the sticky header compact morph transition.
 */
export function BrandLogo({ compact = false }) {
  return (
    <svg
      className={`site-logo-full site-header__logo-svg ${compact ? 'is-compact' : ''}`}
      viewBox="0 0 151 130"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g className="site-logo-full__icon">
        {/* Lahori botanical orchard arch & rose sprig emblem calibrated for compact -62.1px morph */}
        <path
          d="M47 55C47 36.5 59 12 75.5 5C92 12 104 36.5 104 55"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <path
          d="M39 58C54 55 65 54 75.5 54C86 54 97 55 112 58"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M75.5 50V18"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M75.5 18C68.5 17 64.5 12.5 65.5 8C70.5 8.5 74.5 12.5 75.5 18Z"
          fill="currentColor"
        />
        <path
          d="M75.5 18C82.5 17 86.5 12.5 85.5 8C80.5 8.5 76.5 12.5 75.5 18Z"
          fill="currentColor"
        />
        <path
          d="M75.5 31C66 31 60.5 25.5 61.5 20C68 20.5 73.5 25 75.5 31Z"
          fill="currentColor"
        />
        <path
          d="M75.5 31C85 31 90.5 25.5 89.5 20C83 20.5 77.5 25 75.5 31Z"
          fill="currentColor"
        />
        <path
          d="M75.5 43C67.5 43 63 38.5 64 33.5C69.5 34 74 38 75.5 43Z"
          fill="currentColor"
        />
        <path
          d="M75.5 43C83.5 43 88 38.5 87 33.5C81.5 34 77 38 75.5 43Z"
          fill="currentColor"
        />
        <polygon points="75.5,48.5 78.5,52 75.5,55.5 72.5,52" fill="currentColor" />
      </g>
      <g className="site-logo-full__wordmark">
        <text
          x="75.5"
          y="81"
          textAnchor="middle"
          fill="currentColor"
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontSize="17.5"
          fontWeight="600"
          letterSpacing="1"
        >
          BAGH-E-GUL
        </text>
      </g>
      <g className="site-logo-full__farm">
        <text
          x="75.5"
          y="101"
          textAnchor="middle"
          fill="currentColor"
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontStyle="italic"
          fontSize="16.5"
          fontWeight="500"
          letterSpacing="1"
        >
          Apothecary
        </text>
      </g>
    </svg>
  );
}
