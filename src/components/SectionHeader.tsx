import React from "react";

interface SectionHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  badge,
  title,
  subtitle,
  align = "center",
}: SectionHeaderProps) {
  const isCenter = align === "center";
  return (
    <div className={`max-w-3xl mb-12 lg:mb-16 ${isCenter ? "mx-auto text-center" : "text-left"}`}>
      {badge && (
        <div
          className={`inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full text-xs font-mono tracking-wider uppercase mb-5 bg-[#FAF7F2] text-oxford-900 border border-[#C5A880]/60 shadow-sm ${
            isCenter ? "justify-center" : ""
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-harvard animate-pulse" />
          <span className="font-semibold text-oxford">{badge}</span>
        </div>
      )}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-oxford-900 mb-4 font-serif">
        {title}
      </h2>
      {isCenter && (
        <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-[#C5A880] to-transparent mx-auto my-4" />
      )}
      {subtitle && (
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-sans font-normal">
          {subtitle}
        </p>
      )}
    </div>
  );
}
