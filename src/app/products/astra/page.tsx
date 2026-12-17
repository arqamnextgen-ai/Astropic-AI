import React from "react";
import Link from "next/link";
import { SectionHeader } from "@/components/SectionHeader";
import { BRAND_CONFIG } from "@/config/brand";
import { EarlyAccessForm } from "@/components/EarlyAccessForm";
import {
  GraduationCap,
  ShieldCheck,
  FileText,
  Bell,
  Database,
  Users,
  CheckCircle2,
  Lock,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export const metadata = {
  title: "ASTRA — Intelligence for Every Campus | University Intelligence & Automation",
  description:
    "An AI-powered university intelligence and automation platform built by ASTROPIC AI.",
};

export default function AstraProductPage() {
  const astra = BRAND_CONFIG.products.find((p) => p.id === "astra")!;

  return (
    <div className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-parchment-pattern">
      {/* Product Hero */}
      <div className="relative rounded-3xl bg-white border border-[#E2DED4] p-8 lg:p-16 mb-20 overflow-hidden shadow-academic">
        {/* Subtle Ethereal Watermark Glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-harvard-50/60 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-3xl relative z-10">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-harvard-50 text-harvard border border-harvard-200 text-xs font-mono uppercase font-semibold mb-6 shadow-xs">
            <GraduationCap className="w-3.5 h-3.5 text-harvard" />
            <span>{astra.positioning}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold text-oxford-900 tracking-tight mb-4 font-serif">
            ASTRA
          </h1>

          <p className="text-xl sm:text-2xl font-serif italic text-oxford-800 mb-6 leading-relaxed font-medium">
            &ldquo;{astra.tagline}&rdquo;
          </p>

          <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-8 font-sans">
            {astra.longDescription}
          </p>

          {/* Metrics Plaque */}
          <div className="grid grid-cols-3 gap-4 p-4 rounded-2xl bg-[#FAF9F6] border border-[#E2DED4] max-w-lg mb-8 shadow-xs">
            {astra.metrics.map((m, idx) => (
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
              href="#early-access"
              className="px-6 py-3.5 rounded-xl bg-oxford hover:bg-oxford-800 text-white font-serif font-bold text-sm shadow-sm border border-[#C5A880]/50 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              Request University Pilot Access
            </a>
            <Link
              href="/developers/docs/astra"
              className="px-6 py-3.5 rounded-xl bg-white hover:bg-[#FAF7F2] text-oxford-900 font-sans font-semibold text-sm border border-[#E2DED4] shadow-xs transition-all hover:border-[#C5A880]"
            >
              Technical Specification
            </Link>
          </div>
        </div>
      </div>

      {/* Core Capabilities Breakdown */}
      <div className="mb-24">
        <SectionHeader
          badge="Verified Capabilities"
          title="Engineered for University Administrators & Faculty"
          subtitle="Explore the operational modules powering ASTRA's campus orchestration layer."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {astra.features.map((feature, idx) => (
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
                <CheckCircle2 className="w-3.5 h-3.5 text-harvard" />
                <span>Audited for FERPA & student data privacy</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Institutional Isolation Architecture */}
      <div className="mb-24 p-8 lg:p-12 rounded-3xl bg-white border border-[#E2DED4] shadow-academic">
        <div className="max-w-3xl mb-8">
          <span className="text-xs font-mono uppercase text-harvard font-bold tracking-wider block mb-2">
            Institutional Sovereignty Guarantee
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-oxford-900 mb-3 font-serif">
            Campus-Grade Tenant Isolation
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed font-sans">
            Higher education environments manage sensitive student records, research IP, and compliance data. ASTRA enforces strict physical or schema-level database isolation per institutional deployment.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="p-5 rounded-2xl bg-[#FAF9F6] border border-[#E2DED4]">
            <Lock className="w-6 h-6 text-oxford mb-3" />
            <h4 className="text-sm font-serif font-bold text-oxford-900 mb-1">Zero Cross-Tenant Training</h4>
            <p className="text-xs text-slate-600 leading-relaxed font-sans">
              University documents are never pooled or reused to train public language models.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#FAF9F6] border border-[#E2DED4]">
            <Database className="w-6 h-6 text-harvard mb-3" />
            <h4 className="text-sm font-serif font-bold text-oxford-900 mb-1">Encrypted Vector Schemas</h4>
            <p className="text-xs text-slate-600 leading-relaxed font-sans">
              Institutional embeddings are partitioned with cryptographic tenant keys and strict access control.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#FAF9F6] border border-[#E2DED4]">
            <Users className="w-6 h-6 text-emerald-700 mb-3" />
            <h4 className="text-sm font-serif font-bold text-oxford-900 mb-1">Role-Based Access Guardrails</h4>
            <p className="text-xs text-slate-600 leading-relaxed font-sans">
              Administrative actions require cryptographic session tokens and verification logs.
            </p>
          </div>
        </div>
      </div>

      {/* Early Access Registration Form */}
      <div id="early-access" className="max-w-2xl mx-auto">
        <SectionHeader
          badge="University Pilots"
          title="Register for ASTRA Private Beta"
          subtitle="Pilot programs are currently open for higher education departments and administrative leadership."
        />
        <EarlyAccessForm defaultProduct="astra" />
      </div>
    </div>
  );
}
