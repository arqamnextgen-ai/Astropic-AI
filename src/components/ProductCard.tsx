import React from "react";
import Link from "next/link";
import { ProductInfo } from "@/config/brand";
import {
  ArrowRight,
  ShieldCheck,
  Cpu,
  Layers,
  Terminal,
  ExternalLink,
  Sparkles,
  BookOpen,
  Atom,
  Cloud,
} from "lucide-react";

interface ProductCardProps {
  product: ProductInfo;
  featured?: boolean;
}

export function ProductCard({ product, featured = false }: ProductCardProps) {
  const getProductTheme = (id: string) => {
    switch (id) {
      case "astra":
        return {
          glow: "bg-harvard-100",
          icon: <Layers className="w-3.5 h-3.5 text-harvard" />,
          accentDot: "bg-harvard",
        };
      case "aurix":
        return {
          glow: "bg-oxford-100",
          icon: <Terminal className="w-3.5 h-3.5 text-oxford" />,
          accentDot: "bg-oxford",
        };
      case "ai-studio":
        return {
          glow: "bg-indigo-100",
          icon: <Sparkles className="w-3.5 h-3.5 text-indigo-700" />,
          accentDot: "bg-indigo-700",
        };
      case "research-platform":
        return {
          glow: "bg-emerald-100",
          icon: <BookOpen className="w-3.5 h-3.5 text-emerald-800" />,
          accentDot: "bg-emerald-700",
        };
      case "api-platform":
        return {
          glow: "bg-amber-100",
          icon: <Cpu className="w-3.5 h-3.5 text-amber-700" />,
          accentDot: "bg-amber-600",
        };
      case "quantum-research":
        return {
          glow: "bg-sky-100",
          icon: <Atom className="w-3.5 h-3.5 text-sky-800" />,
          accentDot: "bg-sky-700",
        };
      case "cloud":
        return {
          glow: "bg-cyan-100",
          icon: <Cloud className="w-3.5 h-3.5 text-cyan-800" />,
          accentDot: "bg-cyan-700",
        };
      default:
        return {
          glow: "bg-oxford-100",
          icon: <Layers className="w-3.5 h-3.5 text-oxford" />,
          accentDot: "bg-oxford",
        };
    }
  };

  const theme = getProductTheme(product.id);

  return (
    <div className="perspective-container">
      <div
        className={`card-3d group relative rounded-3xl border transition-all duration-300 p-8 sm:p-10 flex flex-col justify-between overflow-hidden bg-white shadow-academic hover:shadow-academic-lg ${
          featured
            ? "border-[#E2DED4] hover:border-[#C5A880]"
            : "border-slate-200 hover:border-[#C5A880]/60"
        }`}
      >
        {/* Subtle Ethereal Watermark Glow */}
        <div
          className={`absolute -top-24 -right-24 w-72 h-72 rounded-full blur-[90px] pointer-events-none transition-opacity duration-500 opacity-20 group-hover:opacity-35 ${theme.glow}`}
        />

        {/* Top Gold Hairline Accent on Card */}
        <div className="absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-[#C5A880]/60 to-transparent" />

        <div>
          {/* Top Bar with Category & Academic Status Pill */}
          <div className="flex items-center justify-between mb-6">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-500 flex items-center space-x-1.5 font-medium">
              {theme.icon}
              <span>{product.category}</span>
            </span>
            <span className="text-[11px] font-mono font-semibold px-3 py-1 rounded-full bg-[#FAF7F2] text-oxford-900 border border-[#C5A880]/60 shadow-xs">
              {product.statusBadge}
            </span>
          </div>

          {/* Product Title, Positioning & Tagline */}
          <div className="mb-5">
            <div className="text-[11px] font-mono uppercase tracking-wider text-academic-amber font-bold mb-1.5">
              {product.positioning}
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-oxford-900 tracking-tight font-serif flex items-center space-x-2.5">
              <span>{product.name}</span>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-normal">
                {product.version}
              </span>
            </h3>
            <p className="text-base font-serif italic text-oxford-800 mt-2 font-medium">
              &ldquo;{product.tagline}&rdquo;
            </p>
          </div>

          {/* Editorial Description */}
          <p className="text-sm text-slate-600 leading-relaxed mb-6 font-sans">
            {product.shortDescription}
          </p>

          {/* Highlight Bullets */}
          <div className="space-y-2 mb-8 p-4 rounded-2xl bg-[#FAF9F6] border border-[#E2DED4]/80">
            <span className="text-xs font-bold text-oxford-900 uppercase tracking-wider block font-serif">
              Architectural Commitments:
            </span>
            <ul className="space-y-2 pt-1">
              {product.highlights.map((highlight, idx) => (
                <li key={idx} className="flex items-start space-x-2 text-xs text-slate-700">
                  <span className={`w-1.5 h-1.5 rounded-full ${theme.accentDot} mt-1.5 flex-shrink-0`} />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Metrics Grid */}
          <div className="grid grid-cols-3 gap-2.5 p-3.5 rounded-2xl bg-white border border-[#E2DED4] shadow-xs mb-8">
            {product.metrics.map((metric, idx) => (
              <div key={idx} className="text-center p-1">
                <span className="block text-xs sm:text-sm font-bold text-oxford-900 font-mono">
                  {metric.value}
                </span>
                <span className="block text-[10px] text-slate-500 font-medium truncate">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Action Footer */}
        <div className="pt-5 border-t border-[#E2DED4] flex items-center justify-between">
          <Link
            href={product.href}
            className="inline-flex items-center space-x-2 text-xs font-serif font-bold text-oxford-900 hover:text-harvard transition-colors group/link"
          >
            <span>Explore Architecture</span>
            <ArrowRight className="w-3.5 h-3.5 text-academic-gold group-hover/link:translate-x-1 transition-transform" />
          </Link>
          <Link
            href={product.pricingUrl}
            className="text-xs font-medium text-slate-500 hover:text-oxford transition-colors"
          >
            Licensing Details &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
