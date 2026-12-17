import React from "react";
import { SectionHeader } from "@/components/SectionHeader";
import { LaunchFeed } from "@/components/LaunchFeed";
import { EarlyAccessForm } from "@/components/EarlyAccessForm";
import { prisma } from "@/lib/prisma";
import { Sparkles, Calendar, Rocket, Bell } from "lucide-react";

export const metadata = {
  title: "Launch & Updates — System Releases & Roadmap",
  description:
    "First-class release management hub for ASTROPIC: version changelogs, upcoming launches, and developer release notes.",
};

export default async function LaunchPage() {
  let announcements: any[] = [];
  try {
    announcements = await prisma.launchAnnouncement.findMany({
      where: { status: "published" },
      orderBy: { publishedAt: "desc" },
    });
  } catch (err) {
    console.error("Failed to load announcements for launch page:", err);
  }

  return (
    <div className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeader
        badge="System Updates"
        title="Product Launches & Version History"
        subtitle="Chronological engineering changelogs, feature disclosures, and future platform roadmap milestones."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-20">
        {/* Left: Feed */}
        <div className="lg:col-span-2">
          <LaunchFeed initialAnnouncements={announcements} />
        </div>

        {/* Right: Roadmap & Release Notification Registration */}
        <div className="space-y-6">
          <div className="p-6 sm:p-8 rounded-3xl surface-glass border border-border">
            <span className="text-xs font-mono uppercase text-accent-cyan tracking-wider block mb-2">
              Public Roadmap
            </span>
            <h3 className="text-xl font-bold text-white mb-4">Upcoming Milestones</h3>

            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-surface-950/70 border border-border/50">
                <div className="flex items-center justify-between text-xs font-mono mb-1">
                  <span className="text-brand-300 font-bold">Q3 2026</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-brand-500/20 text-brand-300">
                    PLANNED
                  </span>
                </div>
                <h4 className="text-sm font-bold text-white mb-1">ASTRA v1.0 General Availability</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Broader release of ERP data lake connectors for Ellucian Banner and Canvas LMS.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-surface-950/70 border border-border/50">
                <div className="flex items-center justify-between text-xs font-mono mb-1">
                  <span className="text-accent-cyan font-bold">Q4 2026</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-accent-cyan/20 text-accent-cyan">
                    IN DEVELOPMENT
                  </span>
                </div>
                <h4 className="text-sm font-bold text-white mb-1">AURIX Local IDE Daemon & CLI v1.0</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Native VS Code and JetBrains extension bridges with cryptographic diff signing.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-surface-950/70 border border-border/50">
                <div className="flex items-center justify-between text-xs font-mono mb-1">
                  <span className="text-emerald-400 font-bold">Q1 2027</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-surface-800 text-slate-400">
                    CONCEPT
                  </span>
                </div>
                <h4 className="text-sm font-bold text-white mb-1">Multi-Cloud VPC Orchestrator</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Self-service deployment templates for AWS GovCloud and isolated campus clusters.
                </p>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl surface-glass border border-border">
            <Bell className="w-6 h-6 text-brand-400 mb-2" />
            <h4 className="text-base font-bold text-white mb-1">Early Access Request</h4>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              Get invited to upcoming preview cohorts before public availability.
            </p>
            <EarlyAccessForm defaultProduct="both" />
          </div>
        </div>
      </div>
    </div>
  );
}
