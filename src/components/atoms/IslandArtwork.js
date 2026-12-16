'use client';

import React from 'react';

/**
 * IslandArtwork
 * Hand-crafted cartographic island illustrations for the Sea Chart.
 */
export function IslandArtwork({ variant = 'lighthouse', isActive = false }) {
  const stroke = '#172024';
  const accent = isActive ? '#C4552D' : '#226B68';
  const sand = '#EFE4C8';
  const grass = '#A8C5A0';

  return (
    <svg
      viewBox="0 0 140 100"
      className="w-28 h-20 sm:w-32 sm:h-24 drop-shadow-[0_6px_12px_rgba(23,32,36,0.14)]"
      fill="none"
    >
      {/* Animated Water Ripples */}
      <ellipse
        cx="70"
        cy="78"
        rx="58"
        ry="12"
        stroke="rgba(34,107,104,0.28)"
        strokeWidth="1.2"
        strokeDasharray="6 4"
      />
      <ellipse
        cx="70"
        cy="76"
        rx="48"
        ry="9"
        fill={sand}
        stroke={stroke}
        strokeWidth="1.6"
      />
      {/* Lush Island Mound */}
      <path
        d="M28 74 C36 52, 104 52, 112 74 Z"
        fill={grass}
        stroke={stroke}
        strokeWidth="1.6"
      />

      {/* Landmark per variant */}
      {variant === 'lantern' && (
        <g>
          <rect x="54" y="42" width="32" height="24" rx="2" fill="#FBF8F1" stroke={stroke} strokeWidth="1.5" />
          <path d="M48 44 L70 28 L92 44 Z" fill={accent} stroke={stroke} strokeWidth="1.5" />
          <circle cx="70" cy="54" r="5" fill="#F3D37A" stroke={stroke} strokeWidth="1.2" />
        </g>
      )}

      {variant === 'school' && (
        <g>
          <rect x="48" y="44" width="44" height="24" fill="#FBF8F1" stroke={stroke} strokeWidth="1.5" />
          <path d="M44 45 L70 30 L96 45 Z" fill={accent} stroke={stroke} strokeWidth="1.5" />
          <rect x="65" y="54" width="10" height="14" fill="#B5892E" stroke={stroke} strokeWidth="1.2" />
          <line x1="70" y1="20" x2="70" y2="30" stroke={stroke} strokeWidth="1.5" />
          <path d="M70 20 L80 23 L70 26 Z" fill="#C4552D" stroke={stroke} strokeWidth="1" />
        </g>
      )}

      {variant === 'bridge' && (
        <g>
          <rect x="42" y="44" width="16" height="24" fill="#FBF8F1" stroke={stroke} strokeWidth="1.5" />
          <rect x="82" y="44" width="16" height="24" fill="#FBF8F1" stroke={stroke} strokeWidth="1.5" />
          <path d="M58 54 Q70 42 82 54" stroke={accent} strokeWidth="3" fill="none" />
          <circle cx="50" cy="40" r="5" fill={accent} stroke={stroke} strokeWidth="1.3" />
          <circle cx="90" cy="40" r="5" fill={accent} stroke={stroke} strokeWidth="1.3" />
        </g>
      )}

      {variant === 'lighthouse' && (
        <g>
          <rect x="48" y="34" width="44" height="30" rx="3" fill="#172024" stroke={stroke} strokeWidth="1.5" />
          <rect x="52" y="38" width="36" height="22" rx="1.5" fill="#4CC3D9" stroke={stroke} strokeWidth="1" />
          <rect x="55" y="42" width="12" height="14" rx="1" fill="#FFE082" />
          <circle cx="84" cy="39" r="4" fill="#EF4444" stroke="#FFFFFF" strokeWidth="1.2" />
          <rect x="65" y="64" width="10" height="4" fill={accent} stroke={stroke} strokeWidth="1.2" />
        </g>
      )}

      {variant === 'compass' && (
        <g>
          <rect x="52" y="44" width="36" height="23" rx="3" fill="#FBF8F1" stroke={stroke} strokeWidth="1.5" />
          <circle cx="70" cy="55" r="7" fill="#F3D37A" stroke={stroke} strokeWidth="1.3" />
          <path d="M70 46 L72 55 L70 64 L68 55 Z" fill={accent} />
        </g>
      )}

      {variant === 'radar' && (
        <g>
          <path d="M64 66 L70 36 L76 66 Z" fill="#FBF8F1" stroke={stroke} strokeWidth="1.5" />
          <circle cx="70" cy="34" r="5" fill={accent} stroke={stroke} strokeWidth="1.4" />
          <path d="M56 26 Q70 16 84 26" stroke={accent} strokeWidth="1.5" fill="none" />
          <path d="M61 30 Q70 23 79 30" stroke={accent} strokeWidth="1.4" fill="none" />
        </g>
      )}

      {variant === 'vault' && (
        <g>
          <rect x="50" y="42" width="40" height="25" rx="4" fill="#FBF8F1" stroke={stroke} strokeWidth="1.5" />
          <circle cx="70" cy="55" r="7" fill={accent} stroke={stroke} strokeWidth="1.4" />
          <circle cx="70" cy="55" r="2.5" fill="#FBF8F1" />
        </g>
      )}

      {variant === 'harbor' && (
        <g>
          <rect x="46" y="46" width="48" height="20" rx="2" fill="#FBF8F1" stroke={stroke} strokeWidth="1.5" />
          <path d="M46 46 L56 34 L84 34 L94 46 Z" fill={accent} stroke={stroke} strokeWidth="1.5" />
          <rect x="55" y="53" width="8" height="13" fill="#EFE4C8" stroke={stroke} strokeWidth="1.2" />
          <rect x="75" y="53" width="10" height="8" fill="#D9EAEB" stroke={stroke} strokeWidth="1.2" />
        </g>
      )}

      {variant === 'workshop' && (
        <g>
          <rect x="50" y="44" width="40" height="22" rx="3" fill="#FBF8F1" stroke={stroke} strokeWidth="1.5" />
          <path d="M46 44 L70 30 L94 44 Z" fill={accent} stroke={stroke} strokeWidth="1.5" />
          <path d="M64 55 L68 59 L76 50" stroke={accent} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}

      {variant === 'observatory' && (
        <g>
          <rect x="52" y="48" width="36" height="19" fill="#FBF8F1" stroke={stroke} strokeWidth="1.5" />
          <path d="M54 48 C54 32, 86 32, 86 48 Z" fill={accent} stroke={stroke} strokeWidth="1.5" />
          <line x1="78" y1="38" x2="90" y2="28" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}
