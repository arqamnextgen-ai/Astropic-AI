import React from "react";

interface BrandLogoProps {
  className?: string;
  size?: number;
}

/**
 * BrandLogo — An Oxford & Harvard collegiate seal infused with orbital precision engineering.
 * Features:
 * - A refined academic shield/orbital geometry with Oxford Navy (#002147).
 * - Harvard Crimson (#A51C30) & Antique Academic Gold (#C5A880) concentric arcs.
 * - Embossed 3D focal coordinates reflecting intellectual prestige and verified execution.
 */
export function BrandLogo({ className = "", size = 36 }: BrandLogoProps) {
  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 group transition-transform duration-300 hover:scale-105 ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_2px_8px_rgba(0,33,71,0.18)]"
      >
        <defs>
          {/* Oxford Navy to Imperial Sapphire Gradient */}
          <linearGradient id="oxford-crest" x1="6" y1="8" x2="58" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#002147" />
            <stop offset="60%" stopColor="#0F3866" />
            <stop offset="100%" stopColor="#00142B" />
          </linearGradient>

          {/* Academic Antique Gold Gradient */}
          <linearGradient id="academic-gold" x1="12" y1="12" x2="52" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#DFCCA9" />
            <stop offset="50%" stopColor="#C5A880" />
            <stop offset="100%" stopColor="#9E7D4E" />
          </linearGradient>

          {/* Harvard Crimson Accent */}
          <linearGradient id="harvard-crimson" x1="16" y1="48" x2="48" y2="16" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C5283D" />
            <stop offset="100%" stopColor="#801424" />
          </linearGradient>

          {/* Parchment Core Glow */}
          <radialGradient id="seal-core" cx="32" cy="32" r="26" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="80%" stopColor="#FAF8F5" />
            <stop offset="100%" stopColor="#EDE8DF" />
          </radialGradient>
        </defs>

        {/* Embossed Outer Academic Seal Disc */}
        <circle cx="32" cy="32" r="28" fill="url(#seal-core)" stroke="url(#academic-gold)" strokeWidth="1.75" />

        {/* Delicate Inner Beaded Rim */}
        <circle cx="32" cy="32" r="25" stroke="#002147" strokeWidth="0.75" strokeDasharray="3 2" strokeOpacity="0.45" />

        {/* Primary Orbital Ellipse (Oxford Navy, -28 deg angle) */}
        <ellipse
          cx="32"
          cy="32"
          rx="21"
          ry="10.5"
          transform="rotate(-28 32 32)"
          stroke="url(#oxford-crest)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Secondary Orbital Ring (Harvard Crimson, +34 deg angle) */}
        <ellipse
          cx="32"
          cy="32"
          rx="16"
          ry="7.5"
          transform="rotate(34 32 32)"
          stroke="url(#harvard-crimson)"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeDasharray="75 12"
        />

        {/* Academic Seal Cardinal Coordinates */}
        <line x1="32" y1="11" x2="32" y2="15" stroke="url(#academic-gold)" strokeWidth="1.25" strokeLinecap="round" />
        <line x1="32" y1="49" x2="32" y2="53" stroke="url(#academic-gold)" strokeWidth="1.25" strokeLinecap="round" />
        <line x1="11" y1="32" x2="15" y2="32" stroke="url(#academic-gold)" strokeWidth="1.25" strokeLinecap="round" />
        <line x1="49" y1="32" x2="53" y2="32" stroke="url(#academic-gold)" strokeWidth="1.25" strokeLinecap="round" />

        {/* Central Nexus / Veritas Focal Core */}
        <circle cx="32" cy="32" r="4" fill="url(#oxford-crest)" />
        <circle cx="32" cy="32" r="2" fill="#FAF9F6" />

        {/* Orbital Satellite Nodes (Gold & Crimson) */}
        <circle cx="47" cy="24" r="2.2" fill="url(#academic-gold)" stroke="#002147" strokeWidth="0.5" />
        <circle cx="17" cy="40" r="1.8" fill="url(#harvard-crimson)" stroke="#FAF9F6" strokeWidth="0.5" />
      </svg>
    </div>
  );
}
