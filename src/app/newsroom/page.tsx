import React from "react";
import Link from "next/link";
import { SectionHeader } from "@/components/SectionHeader";
import { BRAND_CONFIG } from "@/config/brand";
import {
  Newspaper,
  Calendar,
  ArrowRight,
  Download,
  Mail,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

export const metadata = {
  title: "Newsroom & Press Resources",
  description:
    "Official corporate announcements, product launch notices, and media resources for ASTROPIC.",
};

const articles = [
  {
    id: "announcing-astropic-platform",
    title: "ASTROPIC Unveils Platform for Autonomous Software Engineering & Campus Intelligence",
    date: "February 24, 2026",
    category: "Company Announcement",
    summary:
      "ASTROPIC formally launches its digital technology ecosystem and architecture baseline, introducing ASTRA for higher education automation and AURIX for autonomous codebase verification.",
    href: "/launch#announcing-astropic-and-aurix-preview",
  },
  {
    id: "aurix-preview-release",
    title: "AURIX Developer Preview: AST-Aware Codebase Graphing & Verification Sandboxes",
    date: "February 12, 2026",
    category: "Product Launch",
    summary:
      "Developer preview cohort opens for software teams seeking deterministic code task decomposition with local regression runners.",
    href: "/products/aurix",
  },
  {
    id: "astra-university-pilots",
    title: "ASTRA Campus Intelligence Enters Initial Pilot Deployments",
    date: "January 28, 2026",
    category: "Product Launch",
    summary:
      "Higher education pilot institutions begin testing ASTRA's student inquiry desk, multi-channel broadcast engine, and isolated campus tenant databases.",
    href: "/products/astra",
  },
];

export default function NewsroomPage() {
  return (
    <div className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeader
        badge="Press & Communications"
        title="Newsroom & Official Disclosures"
        subtitle="Verified milestones, product announcements, and media resources directly from ASTROPIC."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-20">
        {/* Left: Articles Feed */}
        <div className="lg:col-span-2 space-y-6">
          {articles.map((item) => (
            <div
              key={item.id}
              className="p-8 rounded-3xl surface-glass border border-border/80 hover:border-slate-700 transition-colors"
            >
              <div className="flex items-center space-x-3 mb-3">
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-brand-500/15 text-brand-300 border border-brand-500/30">
                  {item.category}
                </span>
                <span className="text-xs text-muted-foreground font-mono flex items-center space-x-1">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{item.date}</span>
                </span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2 tracking-tight">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-4">
                {item.summary}
              </p>
              <Link
                href={item.href}
                className="text-xs font-semibold text-brand-400 hover:text-brand-300 inline-flex items-center space-x-1"
              >
                <span>Read official disclosure</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>

        {/* Right: Media Kit & Press Inquiries */}
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-surface-900/60 border border-border">
            <h4 className="text-base font-bold text-white mb-2">Media & Press Kit</h4>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              Download official brand assets, SVG logo marks, typography standards, and approved company executive biographies.
            </p>
            <div className="space-y-2">
              <div className="p-3 rounded-xl bg-surface-950/80 border border-border/60 flex items-center justify-between text-xs text-slate-300">
                <span>Vector Brand Pack (SVG, PNG)</span>
                <span className="text-[10px] font-mono text-brand-400">Available</span>
              </div>
              <div className="p-3 rounded-xl bg-surface-950/80 border border-border/60 flex items-center justify-between text-xs text-slate-300">
                <span>Company Fact Sheet (PDF)</span>
                <span className="text-[10px] font-mono text-brand-400">v2026.1</span>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-3xl surface-glass border border-border">
            <Mail className="w-6 h-6 text-brand-400 mb-2" />
            <h4 className="text-base font-bold text-white mb-1">Press Inquiries</h4>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              For interview requests, technical commentary on autonomous AI, or briefing requests:
            </p>
            <a
              href={`mailto:${BRAND_CONFIG.company.pressEmail}`}
              className="text-xs font-mono font-semibold text-brand-400 hover:underline block mb-4"
            >
              {BRAND_CONFIG.company.pressEmail}
            </a>
            <Link
              href="/contact?type=media"
              className="w-full py-2 rounded-xl surface-glass border border-border text-center text-xs font-medium text-slate-200 block hover:bg-surface-800"
            >
              Submit Media Inquiry
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
