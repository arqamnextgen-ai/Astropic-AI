"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Tag,
  Calendar,
  Layers,
  Terminal,
  Shield,
  Sparkles,
  ArrowRight,
  Filter,
} from "lucide-react";

interface Announcement {
  id: string;
  title: string;
  slug: string;
  version: string;
  summary: string;
  content: string;
  releaseType: string;
  publishedAt: string | Date;
}

interface LaunchFeedProps {
  initialAnnouncements: Announcement[];
}

export function LaunchFeed({ initialAnnouncements }: LaunchFeedProps) {
  const [selectedType, setSelectedType] = useState<string>("all");

  const releaseTypes = [
    { label: "All Releases", value: "all" },
    { label: "Preview Access", value: "preview" },
    { label: "Beta Releases", value: "beta" },
    { label: "Security Updates", value: "security" },
    { label: "Feature Releases", value: "feature" },
  ];

  const filtered = initialAnnouncements.filter((item) => {
    if (selectedType === "all") return true;
    return item.releaseType.toLowerCase() === selectedType.toLowerCase();
  });

  return (
    <div className="space-y-8">
      {/* Filters Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl surface-glass border border-border">
        <div className="flex items-center space-x-2 text-xs font-mono text-slate-400">
          <Filter className="w-3.5 h-3.5 text-brand-400" />
          <span>Filter Releases:</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {releaseTypes.map((t) => (
            <button
              key={t.value}
              type="button"
              onClick={() => setSelectedType(t.value)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all ${
                selectedType === t.value
                  ? "bg-brand-600 text-white shadow-sm"
                  : "bg-surface-900 text-slate-400 hover:text-white border border-border"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Feed List */}
      <div className="space-y-6">
        {filtered.map((item) => {
          const pubDate = new Date(item.publishedAt).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          });

          return (
            <article
              key={item.id}
              id={item.slug}
              className="scroll-mt-28 p-8 rounded-3xl surface-glass border border-border/80 hover:border-slate-700 transition-colors"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-4 border-b border-border/60">
                <div className="flex items-center space-x-3">
                  <span className="text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full bg-brand-500/15 text-brand-300 border border-brand-500/30">
                    {item.releaseType}
                  </span>
                  <span className="text-xs font-mono font-bold text-accent-cyan">
                    {item.version}
                  </span>
                  <span className="text-xs text-muted-foreground">&bull;</span>
                  <span className="text-xs text-muted-foreground font-mono flex items-center space-x-1">
                    <Calendar className="w-3 h-3" />
                    <span>{pubDate}</span>
                  </span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400">
                  VERIFIED DEPLOYMENT
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 tracking-tight">
                {item.title}
              </h3>

              <p className="text-sm text-slate-300 leading-relaxed mb-4">
                {item.summary}
              </p>

              <div className="p-4 rounded-xl bg-surface-950/80 border border-border/60 text-xs text-slate-400 leading-relaxed mb-6 font-mono">
                {item.content}
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center space-x-4 text-xs">
                  <Link
                    href="/products"
                    className="text-brand-400 hover:text-brand-300 inline-flex items-center space-x-1"
                  >
                    <span>Inspect Product Specs</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}

        {filtered.length === 0 && (
          <div className="p-12 text-center surface-glass rounded-3xl border border-border text-slate-400 text-xs">
            No releases match the selected filter category.
          </div>
        )}
      </div>
    </div>
  );
}
