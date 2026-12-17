import React from "react";
import Link from "next/link";
import { SectionHeader } from "@/components/SectionHeader";
import { BRAND_CONFIG } from "@/config/brand";
import { EarlyAccessForm } from "@/components/EarlyAccessForm";
import {
  Terminal,
  Cpu,
  GitBranch,
  ShieldCheck,
  CheckCircle2,
  Code2,
  FileCode,
  ArrowRight,
  Layers,
  Sparkles,
} from "lucide-react";

export const metadata = {
  title: "AURIX — From Goals to Execution | Autonomous AI & Intelligent Execution",
  description:
    "An AI-powered platform focused on task planning, codebase analysis, software engineering assistance, and controlled task execution.",
};

export default function AurixProductPage() {
  const aurix = BRAND_CONFIG.products.find((p) => p.id === "aurix")!;

  return (
    <div className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-parchment-pattern">
      {/* Product Hero */}
      <div className="relative rounded-3xl bg-white border border-[#E2DED4] p-8 lg:p-16 mb-20 overflow-hidden shadow-academic">
        {/* Subtle Caustic Glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-oxford-100/50 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-3xl relative z-10">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-oxford-50 text-oxford border border-oxford-200 text-xs font-mono uppercase font-semibold mb-6 shadow-xs">
            <Terminal className="w-3.5 h-3.5 text-oxford" />
            <span>{aurix.positioning}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold text-oxford-900 tracking-tight mb-4 font-serif">
            AURIX
          </h1>

          <p className="text-xl sm:text-2xl font-serif italic text-oxford-800 mb-6 leading-relaxed font-medium">
            &ldquo;{aurix.tagline}&rdquo;
          </p>

          <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-8 font-sans">
            {aurix.longDescription}
          </p>

          {/* Metrics Plaque */}
          <div className="grid grid-cols-3 gap-4 p-4 rounded-2xl bg-[#FAF9F6] border border-[#E2DED4] max-w-lg mb-8 shadow-xs">
            {aurix.metrics.map((m, idx) => (
              <div key={idx} className="text-center">
                <span className="block text-sm sm:text-base font-bold text-oxford-900 font-mono">
                  {m.value}
                </span>
                <span className="block text-[11px] text-slate-500 font-medium truncate">
                  {m.label}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-4">
            <a
              href="#preview"
              className="px-6 py-3.5 rounded-xl bg-oxford hover:bg-oxford-800 text-white font-serif font-bold text-sm shadow-sm border border-[#C5A880]/50 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              Request Developer Preview Access
            </a>
            <Link
              href="/developers/docs/aurix"
              className="px-6 py-3.5 rounded-xl bg-white hover:bg-[#FAF7F2] text-oxford-900 font-sans font-semibold text-sm border border-[#E2DED4] shadow-xs transition-all hover:border-[#C5A880]"
            >
              CLI & Architecture Guide
            </Link>
          </div>
        </div>
      </div>

      {/* Terminal / Codebase Simulation */}
      <div className="mb-24 p-6 sm:p-8 rounded-3xl bg-white border border-[#E2DED4] shadow-academic">
        <div className="flex items-center justify-between pb-4 border-b border-[#E2DED4] mb-6">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-rose-500/80" />
            <div className="w-3 h-3 rounded-full bg-amber-500/80" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
            <span className="text-xs font-mono text-slate-600 ml-2 font-medium">aurix-daemon :: session #a9f0-verif</span>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-oxford-50 text-oxford border border-oxford-200 font-semibold">
            DETERMINISTIC SANDBOX
          </span>
        </div>

        <div className="space-y-3 font-mono text-xs sm:text-sm">
          <div className="text-slate-700">
            <span className="text-academic-amber font-bold">$</span> aurix plan --goal &quot;Refactor user authentication to HMAC-SHA256 session cookies with timing-safe checks&quot;
          </div>
          <div className="p-4 rounded-xl bg-[#001733] border border-[#163860] space-y-2 text-slate-200">
            <div className="text-[#DFCCA9] font-bold">[1/4] Codebase AST Analysis</div>
            <div className="text-slate-300 text-xs pl-4">
              &gt; Parsed 142 source files in 118ms across src/lib, src/app/api<br />
              &gt; Discovered 3 call-sites requiring signature updates in auth routes
            </div>

            <div className="text-sky-300 font-bold pt-1">[2/4] Hierarchical Task Tree</div>
            <div className="text-slate-300 text-xs pl-4">
              &gt; Step 2.1: Implement crypto.timingSafeEqual in src/lib/auth.ts<br />
              &gt; Step 2.2: Add session expiry validation logic<br />
              &gt; Step 2.3: Update protected middleware token parsing
            </div>

            <div className="text-amber-300 font-bold pt-1">[3/4] Sandboxed Verification Execution</div>
            <div className="text-slate-300 text-xs pl-4">
              &gt; Spawning isolated test container... PASS<br />
              &gt; Running npm test -- auth.test.ts: 18 passed, 0 failed<br />
              &gt; TypeScript compile check: 0 errors
            </div>

            <div className="text-emerald-300 font-bold pt-1">[4/4] Cryptographic Diff Signature Ready</div>
            <div className="text-slate-300 text-xs pl-4">
              &gt; Generated atomic patch SHA256: 8f2c...e901 [Awaiting Human Approval]
            </div>
          </div>
        </div>
      </div>

      {/* Verified Capabilities */}
      <div className="mb-24">
        <SectionHeader
          badge="Core Engineering Modules"
          title="Engineered for Software Teams with High Standards"
          subtitle="AURIX provides structural codebase intelligence rather than probabilistic code autocomplete."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {aurix.features.map((feature, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-white border border-[#E2DED4] hover:border-[#C5A880] shadow-academic transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-bold text-academic-amber uppercase">
                    Module 0{idx + 1}
                  </span>
                  <span
                    className={`text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full font-semibold ${
                      feature.status === "live"
                        ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                        : feature.status === "preview"
                        ? "bg-oxford-50 text-oxford border border-oxford-200"
                        : "bg-slate-100 text-slate-600 border border-slate-200"
                    }`}
                  >
                    {feature.status}
                  </span>
                </div>
                <h3 className="text-lg font-serif font-bold text-oxford-900 mb-2">{feature.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4 font-sans">
                  {feature.description}
                </p>
              </div>
              <div className="pt-3 border-t border-[#E2DED4] text-[11px] text-slate-500 flex items-center space-x-1.5 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-oxford" />
                <span>Zero unverified file writes guarantee</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Developer Preview Signup Form */}
      <div id="preview" className="max-w-2xl mx-auto">
        <SectionHeader
          badge="Developer Cohort"
          title="Join AURIX Developer Preview"
          subtitle="Early access invitations for engineering teams, open-source maintainers, and systems architects."
        />
        <EarlyAccessForm defaultProduct="aurix" />
      </div>
    </div>
  );
}
