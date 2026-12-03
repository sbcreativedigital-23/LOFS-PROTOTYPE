import React from 'react';

export interface LofsOfficialLogoProps {
  className?: string;
  variant?: 'white' | 'gold' | 'monochrome' | 'badge';
  size?: 'sm' | 'md' | 'lg';
}

export const LofsOfficialLogo: React.FC<LofsOfficialLogoProps> = ({ 
  className = "w-auto h-12",
  variant = 'white'
}) => {
  // Variant colors
  const primaryColor = variant === 'gold' ? '#F9E6BF' : 'currentColor';

  return (
    <svg 
      viewBox="0 0 320 200" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Lakes of the Four Seasons Official Logo"
      role="img"
    >
      {/* Outer Rounded Enclosure Frame */}
      <rect 
        x="6" 
        y="6" 
        width="308" 
        height="188" 
        rx="22" 
        stroke={primaryColor} 
        strokeWidth="4" 
      />

      {/* Header Typography: LAKES OF THE */}
      <text 
        x="160" 
        y="33" 
        textAnchor="middle" 
        fontFamily="'Cinzel', Georgia, 'Times New Roman', serif" 
        fontWeight="900" 
        fontSize="25" 
        letterSpacing="4" 
        fill={primaryColor}
      >
        LAKES OF THE
      </text>

      {/* Inner Central Emblem Container */}
      <rect 
        x="14" 
        y="42" 
        width="292" 
        height="110" 
        rx="14" 
        stroke={primaryColor} 
        strokeWidth="3.5" 
      />

      {/* Vertical Dividing Line separating Sailboat (Left) and 4 Seasons Icons (Right) */}
      <line 
        x1="172" 
        y1="42" 
        x2="172" 
        y2="152" 
        stroke={primaryColor} 
        strokeWidth="3.5" 
      />

      {/* ===================================================================
          LEFT PANEL: Triangular Sailboat & Water Waves on Lake
          =================================================================== */}
      <g id="lofs-sail-lake">
        {/* Triangular Sail */}
        <path 
          d="M 52 110 L 118 52 L 118 110 Z" 
          fill={primaryColor} 
        />

        {/* Sailboat Dock / Hull Base */}
        <path 
          d="M 44 114 L 126 114 L 122 119 L 48 119 Z" 
          fill={primaryColor} 
        />

        {/* Upper Fluid Water Wave */}
        <path 
          d="M 24 130 C 38 120, 52 138, 68 128 C 84 118, 98 138, 114 128 C 130 118, 144 138, 162 128" 
          stroke={primaryColor} 
          strokeWidth="5.5" 
          strokeLinecap="round" 
          fill="none" 
        />

        {/* Lower Fluid Water Wave */}
        <path 
          d="M 24 141 C 38 131, 52 149, 68 139 C 84 129, 98 149, 114 139 C 130 129, 144 149, 162 139" 
          stroke={primaryColor} 
          strokeWidth="5.5" 
          strokeLinecap="round" 
          fill="none" 
        />

        {/* Lake Depth Curved Horizon Under Wave */}
        <path 
          d="M 72 148 C 82 142, 100 142, 110 148" 
          stroke={primaryColor} 
          strokeWidth="4" 
          strokeLinecap="round" 
          fill="none" 
        />
      </g>

      {/* ===================================================================
          RIGHT PANEL: 4 Seasons Amenities (Sun, Fish, Golf Green, Chalet)
          =================================================================== */}
      <g id="lofs-four-elements">
        {/* 1. SUN (Summer - Top Left of Right Panel, center x=202, y=69) */}
        <circle cx="202" cy="69" r="11" fill={primaryColor} />
        {/* Sun Triangular Rays */}
        <path d="M 202 52 L 198 58 L 206 58 Z" fill={primaryColor} />
        <path d="M 202 86 L 198 80 L 206 80 Z" fill={primaryColor} />
        <path d="M 185 69 L 191 65 L 191 73 Z" fill={primaryColor} />
        <path d="M 219 69 L 213 65 L 213 73 Z" fill={primaryColor} />
        {/* Diagonals */}
        <path d="M 190 57 L 192 63 L 197 60 Z" fill={primaryColor} />
        <path d="M 214 57 L 207 60 L 212 63 Z" fill={primaryColor} />
        <path d="M 190 81 L 197 78 L 192 75 Z" fill={primaryColor} />
        <path d="M 214 81 L 212 75 L 207 78 Z" fill={primaryColor} />

        {/* 2. FISH (Spring / Lake Life - Top Right of Right Panel, center x=262, y=69) */}
        {/* Fish Body */}
        <ellipse cx="260" cy="69" rx="16" ry="12" fill={primaryColor} />
        {/* Fish Eye cutout */}
        <circle cx="251" cy="67" r="2" fill="#2E3F49" />
        {/* Fish Tail */}
        <path d="M 275 69 L 287 60 L 283 69 L 287 78 Z" fill={primaryColor} />
        {/* Top Fin */}
        <path d="M 267 58 L 273 52 L 275 60 Z" fill={primaryColor} />
        {/* Bottom Fin */}
        <path d="M 267 80 L 273 86 L 275 78 Z" fill={primaryColor} />
        {/* Ventral Fin */}
        <path d="M 257 80 L 255 86 L 261 81 Z" fill={primaryColor} />

        {/* 3. GOLF GREEN & PIN (Autumn / Golf Recreation - Bottom Left, center x=202, y=128) */}
        {/* Putting Green Ring / Donut */}
        <ellipse cx="202" cy="130" rx="20" ry="11" fill={primaryColor} />
        <ellipse cx="202" cy="130" rx="7" ry="4" fill="#2E3F49" />
        {/* Flagstick */}
        <path d="M 214 128 L 221 106" stroke={primaryColor} strokeWidth="2.5" strokeLinecap="round" />
        {/* Triangular Flag */}
        <path d="M 221 106 L 229 98 L 217 111 Z" fill={primaryColor} />

        {/* 4. CHALET / CLUBHOUSE (Winter / Community Architecture - Bottom Right, center x=264, y=122) */}
        {/* Peaked A-Frame Roof */}
        <path d="M 266 96 L 240 125 L 292 125 Z" fill={primaryColor} />
        {/* Roof Window Divider Lines */}
        <line x1="266" y1="104" x2="266" y2="125" stroke="#2E3F49" strokeWidth="2.5" />
        <line x1="253" y1="116" x2="253" y2="125" stroke="#2E3F49" strokeWidth="2" />
        <line x1="279" y1="116" x2="279" y2="125" stroke="#2E3F49" strokeWidth="2" />
        {/* Lower Building Wall Grid */}
        <rect x="244" y="127" width="44" height="16" fill={primaryColor} />
        {/* Window Cutout Grooves */}
        <line x1="266" y1="127" x2="266" y2="143" stroke="#2E3F49" strokeWidth="2.5" />
        <line x1="255" y1="127" x2="255" y2="143" stroke="#2E3F49" strokeWidth="2" />
        <line x1="277" y1="127" x2="277" y2="143" stroke="#2E3F49" strokeWidth="2" />
      </g>

      {/* Footer Typography: 4 SEASONS */}
      <text 
        x="160" 
        y="186" 
        textAnchor="middle" 
        fontFamily="'Cinzel', Georgia, 'Times New Roman', serif" 
        fontWeight="900" 
        fontSize="30" 
        letterSpacing="4" 
        fill={primaryColor}
      >
        4 SEASONS
      </text>
    </svg>
  );
};
