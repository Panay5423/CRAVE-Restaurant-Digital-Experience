import React from 'react';

interface BeverageCardArtProps {
  variant: 'negroni' | 'yuzu' | 'espresso' | 'hibiscus' | 'cola';
  title: string;
  className?: string;
}

const VARIANT_CONFIG = {
  negroni: {
    bg: 'bg-[#1D1210]',
    accent: '#D9381E',
    liquid: '#C93218',
    highlight: '#F28B50',
    note: 'Zero-Proof Aperitivo',
    sub: 'Blood Orange · Rosemary',
  },
  yuzu: {
    bg: 'bg-[#1A1812]',
    accent: '#D49B27',
    liquid: '#C48A1E',
    highlight: '#F2D07A',
    note: 'House Ferment',
    sub: 'Yuzu · Ginger · Cardamom',
  },
  espresso: {
    bg: 'bg-[#141312]',
    accent: '#A87C4F',
    liquid: '#3B281B',
    highlight: '#D1A678',
    note: 'Cold Bar',
    sub: 'Single Origin · Black Sesame',
  },
  hibiscus: {
    bg: 'bg-[#1B1114]',
    accent: '#B82D42',
    liquid: '#9E2236',
    highlight: '#E07282',
    note: 'Botanical Soda',
    sub: 'Hibiscus · Key Lime · Chili',
  },
  cola: {
    bg: 'bg-[#161412]',
    accent: '#C84B24',
    liquid: '#3D2218',
    highlight: '#D98E5F',
    note: 'Craft Draft',
    sub: 'Spiced Citrus · Vanilla',
  },
};

export const BeverageCardArt: React.FC<BeverageCardArtProps> = ({
  variant,
  title,
  className = '',
}) => {
  const cfg = VARIANT_CONFIG[variant];

  return (
    <div
      className={`relative overflow-hidden flex flex-col justify-between p-5 ${cfg.bg} text-cream select-none ${className}`}
      role="img"
      aria-label={`${title} editorial drink illustration`}
    >
      {/* Subtle tonal glow */}
      <div
        className="absolute -right-8 -top-8 w-44 h-44 rounded-full opacity-25 blur-3xl pointer-events-none"
        style={{ backgroundColor: cfg.accent }}
      />

      <div className="relative z-10 flex items-center justify-between text-[11px] tracking-[0.14em] uppercase text-earth-light">
        <span>{cfg.note}</span>
        <span>Chilled</span>
      </div>

      {/* Minimalist studio glass SVG */}
      <div className="relative z-10 flex items-center justify-center flex-1 py-2">
        <svg viewBox="0 0 120 140" className="w-28 h-32 drop-shadow-2xl" fill="none">
          {/* Glass rim & body */}
          <path
            d="M32 28 H88 L82 118 C81.5 123 77.5 127 72.5 127 H47.5 C42.5 127 38.5 123 38 118 L32 28 Z"
            fill="rgba(246,242,235,0.04)"
            stroke="rgba(246,242,235,0.28)"
            strokeWidth="1.4"
          />
          {/* Liquid fill */}
          <path
            d="M35.5 58 H84.5 L80 116 C79.6 120 76.5 123 72.5 123 H47.5 C43.5 123 40.4 120 40 116 L35.5 58 Z"
            fill={cfg.liquid}
            fillOpacity="0.88"
          />
          {/* Liquid surface shimmer */}
          <ellipse cx="60" cy="58" rx="24.5" ry="4" fill={cfg.highlight} fillOpacity="0.38" />
          {/* Hand-cut clear ice cube */}
          <rect
            x="45"
            y="64"
            width="28"
            height="28"
            rx="3"
            transform="rotate(-8 59 78)"
            fill="rgba(246,242,235,0.16)"
            stroke="rgba(246,242,235,0.45)"
            strokeWidth="1"
          />
          {/* Citrus wheel / botanical garnish */}
          <circle
            cx="74"
            cy="52"
            r="12"
            fill={cfg.accent}
            fillOpacity="0.85"
            stroke="rgba(246,242,235,0.55)"
            strokeWidth="1.2"
          />
          <circle cx="74" cy="52" r="4" fill="rgba(246,242,235,0.4)" />
          {/* Fluted highlight line */}
          <line
            x1="44"
            y1="38"
            x2="47"
            y2="112"
            stroke="rgba(246,242,235,0.2)"
            strokeWidth="1.2"
          />
          <line
            x1="76"
            y1="38"
            x2="73"
            y2="112"
            stroke="rgba(246,242,235,0.12)"
            strokeWidth="1"
          />
          {/* Stirrer / rosemary sprig */}
          <line
            x1="54"
            y1="14"
            x2="63"
            y2="92"
            stroke="rgba(246,242,235,0.7)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="relative z-10 flex items-center justify-between text-xs text-cream/75 border-t border-cream/10 pt-2.5">
        <span>{cfg.sub}</span>
        <span className="font-display text-sm tracking-wide uppercase text-cream">CRAVE Bar</span>
      </div>
    </div>
  );
};
