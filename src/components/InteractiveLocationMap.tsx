import React, { useState } from 'react';
import { ExternalLink, MapPin, Minus, Navigation, Plus } from 'lucide-react';

export const InteractiveLocationMap: React.FC = () => {
  const [zoom, setZoom] = useState(1);
  const [selectedLandmark, setSelectedLandmark] = useState<'crave' | 'prince' | 'bleecker'>('crave');

  const landmarkInfo = {
    crave: {
      title: 'CRAVE Flagship',
      detail: '142 Crosby Street, SoHo · Main entrance off Prince St',
      walk: 'Open today until midnight',
    },
    prince: {
      title: 'Prince St Station (R / W)',
      detail: 'Subway access at Broadway & Prince',
      walk: '3 min walk · 0.1 miles',
    },
    bleecker: {
      title: 'Bleecker St Station (6)',
      detail: 'Subway access at Lafayette & Bleecker',
      walk: '4 min walk · 0.2 miles',
    },
  };

  return (
    <div className="relative bg-[#191816] border border-charcoal-border overflow-hidden h-[420px] md:h-[480px] select-none">
      {/* Architectural stylized street map SVG */}
      <div
        className="w-full h-full transition-transform duration-300 ease-out origin-center"
        style={{ transform: `scale(${zoom})` }}
      >
        <svg viewBox="0 0 800 500" className="w-full h-full object-cover" aria-label="Map of CRAVE location at 142 Crosby Street, SoHo">
          {/* City block fills */}
          <rect width="800" height="500" fill="#171614" />
          <g fill="#211F1C">
            <rect x="30" y="30" width="140" height="100" />
            <rect x="200" y="30" width="160" height="100" />
            <rect x="395" y="30" width="170" height="100" />
            <rect x="600" y="30" width="170" height="100" />

            <rect x="30" y="165" width="140" height="145" />
            <rect x="200" y="165" width="160" height="145" />
            <rect x="395" y="165" width="170" height="145" />
            <rect x="600" y="165" width="170" height="145" />

            <rect x="30" y="345" width="140" height="125" />
            <rect x="200" y="345" width="160" height="125" />
            <rect x="395" y="345" width="170" height="125" />
            <rect x="600" y="345" width="170" height="125" />
          </g>

          {/* Subtle block park tint */}
          <rect x="600" y="345" width="170" height="125" fill="#1D221C" />

          {/* Road network */}
          <g stroke="#2B2823" strokeWidth="18" fill="none">
            <line x1="0" y1="147" x2="800" y2="147" />
            <line x1="0" y1="327" x2="800" y2="327" />
            <line x1="185" y1="0" x2="185" y2="500" />
            <line x1="378" y1="0" x2="378" y2="500" />
            <line x1="582" y1="0" x2="582" y2="500" />
          </g>

          {/* Center divider hairlines */}
          <g stroke="#3E3A33" strokeWidth="1" strokeDasharray="6 8" opacity="0.7">
            <line x1="0" y1="147" x2="800" y2="147" />
            <line x1="0" y1="327" x2="800" y2="327" />
            <line x1="378" y1="0" x2="378" y2="500" />
          </g>

          {/* Street labels */}
          <g fill="#8A8175" fontSize="11" fontFamily="DM Sans, sans-serif" letterSpacing="1.6">
            <text x="45" y="143">E HOUSTON ST</text>
            <text x="45" y="323">PRINCE ST</text>
            <text x="415" y="323">SPRING ST</text>
            <text x="193" y="90" transform="rotate(90 193 90)">BROADWAY</text>
            <text x="386" y="90" transform="rotate(90 386 90)">CROSBY ST</text>
            <text x="590" y="90" transform="rotate(90 590 90)">LAFAYETTE ST</text>
          </g>

          {/* Walking route highlight */}
          <path
            d="M185 327 L378 327 L378 238"
            stroke="#D9381E"
            strokeWidth="2.5"
            strokeDasharray="5 5"
            fill="none"
            opacity="0.85"
          />

          {/* Landmark markers */}
          <g
            onClick={() => setSelectedLandmark('prince')}
            className="cursor-pointer"
          >
            <circle cx="185" cy="327" r="10" fill="#111110" stroke="#A8A095" strokeWidth="2" />
            <text x="185" y="331" textAnchor="middle" fill="#F6F2EB" fontSize="9" fontWeight="700">
              R
            </text>
          </g>

          <g
            onClick={() => setSelectedLandmark('bleecker')}
            className="cursor-pointer"
          >
            <circle cx="582" cy="147" r="10" fill="#111110" stroke="#A8A095" strokeWidth="2" />
            <text x="582" y="151" textAnchor="middle" fill="#F6F2EB" fontSize="9" fontWeight="700">
              6
            </text>
          </g>

          {/* CRAVE Main Flagship Pin */}
          <g
            onClick={() => setSelectedLandmark('crave')}
            className="cursor-pointer"
            transform="translate(378 238)"
          >
            <circle r="28" fill="#D9381E" opacity="0.18" />
            <circle r="14" fill="#D9381E" stroke="#F6F2EB" strokeWidth="2.5" />
            <circle r="4" fill="#F6F2EB" />
            <rect x="-46" y="-48" width="92" height="24" fill="#111110" stroke="#D9381E" strokeWidth="1" />
            <text
              x="0"
              y="-32"
              textAnchor="middle"
              fill="#F6F2EB"
              fontSize="11"
              fontWeight="700"
              fontFamily="Barlow Condensed, sans-serif"
              letterSpacing="1.8"
            >
              CRAVE SOHO
            </text>
          </g>
        </svg>
      </div>

      {/* Top right zoom controls */}
      <div className="absolute top-4 right-4 flex flex-col border border-charcoal-border bg-charcoal/95">
        <button
          type="button"
          onClick={() => setZoom((z) => Math.min(1.35, Number((z + 0.15).toFixed(2))))}
          className="w-9 h-9 flex items-center justify-center text-cream hover:text-tomato transition-colors border-b border-charcoal-border cursor-pointer"
          aria-label="Zoom in map"
        >
          <Plus className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => setZoom((z) => Math.max(0.9, Number((z - 0.15).toFixed(2))))}
          className="w-9 h-9 flex items-center justify-center text-cream hover:text-tomato transition-colors cursor-pointer"
          aria-label="Zoom out map"
        >
          <Minus className="w-4 h-4" />
        </button>
      </div>

      {/* Bottom overlay info card */}
      <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:w-[340px] bg-charcoal/95 backdrop-blur-sm border border-charcoal-border p-4 text-cream">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="flex items-center gap-1.5 text-xs uppercase tracking-[0.1em] text-tomato font-semibold">
              <MapPin className="w-3.5 h-3.5" />
              <span>{landmarkInfo[selectedLandmark].title}</span>
            </p>
            <p className="text-sm text-cream mt-1">{landmarkInfo[selectedLandmark].detail}</p>
            <p className="text-xs text-earth-light mt-1">{landmarkInfo[selectedLandmark].walk}</p>
          </div>
        </div>
        <a
          href="https://maps.google.com/?q=142+Crosby+Street+New+York+NY+10012"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 pt-3 border-t border-charcoal-border flex items-center justify-between text-xs font-semibold uppercase tracking-[0.08em] text-cream hover:text-tomato transition-colors"
        >
          <span className="inline-flex items-center gap-1.5">
            <Navigation className="w-3.5 h-3.5" />
            Get Directions
          </span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
};
