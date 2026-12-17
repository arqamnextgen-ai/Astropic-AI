import React from "react";
import Link from "next/link";
import { SectionHeader } from "@/components/SectionHeader";
import { BRAND_CONFIG } from "@/config/brand";
import { EarlyAccessForm } from "@/components/EarlyAccessForm";
import {
  Sparkles,
  Cpu,
  Layers,
  ShieldCheck,
  CheckCircle2,
  Sliders,
  Terminal,
  Activity,
  ArrowRight,
  Database,
  Lock,
} from "lucide-react";

export const metadata = {
  title: "Astropic AI Studio — Generative Model Studio & Multimodal Workbench",
  description:
    "A collaborative developer studio and visual workbench for fine-tuning, evaluating, prompt engineering, and deploying custom frontier AI models with strict safety governance.",
};

export default function AIStudioProductPage() {
  const studio = BRAND_CONFIG.products.find((p) => p.id === "ai-studio")!;

  return (
    <div className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-parchment-pattern">
      {/* Product Hero */}
      <div className="relative rounded-3xl bg-white border border-[#E2DED4] p-8 lg:p-16 mb-20 overflow-hidden shadow-academic">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-100/50 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-3xl relative z-10">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-indigo-50 text-indigo-900 border border-indigo-200 text-xs font-mono uppercase font-semibold mb-6 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-indigo-700" />
            <span>{studio.positioning}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold text-oxford-900 tracking-tight mb-4 font-serif">
            Astropic AI Studio
          </h1>

          <p className="text-xl sm:text-2xl font-serif italic text-oxford-800 mb-6 leading-relaxed font-medium">
            &ldquo;{studio.tagline}&rdquo;
          </p>

          <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-8 font-sans">
            {studio.longDescription}
          </p>

          {/* Metrics Plaque */}
          <div className="grid grid-cols-3 gap-4 p-4 rounded-2xl bg-[#FAF9F6] border border-[#E2DED4] max-w-lg mb-8 shadow-xs">
            {studio.metrics.map((m, idx) => (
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
              Request Studio Beta Access
            </a>
            <Link
              href="/developers/docs/ai-studio"
              className="px-6 py-3.5 rounded-xl bg-white hover:bg-[#FAF7F2] text-oxford-900 font-sans font-semibold text-sm border border-[#E2DED4] shadow-xs transition-all hover:border-[#C5A880]"
            >
              Workbench & Model Serving Docs
            </Link>
          </div>
        </div>
      </div>

      {/* Interactive Workbench Simulation */}
      <div id="workbench-preview" className="mb-24 p-6 sm:p-8 rounded-3xl bg-white border border-[#E2DED4] shadow-academic">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#E2DED4] mb-6 gap-3">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-rose-500/80" />
            <div className="w-3 h-3 rounded-full bg-amber-500/80" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
            <span className="text-xs font-mono text-slate-700 ml-2 font-semibold">
              astropic-studio :: workbench #exp-lora-domain-v4
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-50 text-indigo-900 border border-indigo-200 font-semibold">
              PEFT / QLoRA 4-BIT
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold">
              RED-TEAM VERIFIED
            </span>
          </div>
        </div>

        {/* Workbench Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Prompt & Config Column */}
          <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E2DED4] space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase font-bold text-oxford-900 flex items-center space-x-1.5">
                <Sliders className="w-3.5 h-3.5 text-indigo-700" />
                <span>Model Hyperparameters</span>
              </span>
              <span className="text-[10px] font-mono text-slate-500">TensorRT-LLM</span>
            </div>

            <div className="space-y-2.5 text-xs font-mono">
              <div className="p-2.5 rounded-lg bg-white border border-[#E2DED4]">
                <span className="text-slate-500 block text-[10px]">BASE FOUNDATION</span>
                <span className="font-bold text-oxford-900">Astropic-Frontier-70B-Instruct</span>
              </div>
              <div className="p-2.5 rounded-lg bg-white border border-[#E2DED4]">
                <span className="text-slate-500 block text-[10px]">ACTIVE ADAPTER</span>
                <span className="font-bold text-indigo-800">legal-finance-lora-r64-alpha128</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="p-2 rounded-lg bg-white border border-[#E2DED4]">
                  <span className="text-slate-500 block text-[10px]">TEMPERATURE</span>
                  <span className="font-bold text-oxford-900">0.20 (Deterministic)</span>
                </div>
                <div className="p-2 rounded-lg bg-white border border-[#E2DED4]">
                  <span className="text-slate-500 block text-[10px]">TOP_P</span>
                  <span className="font-bold text-oxford-900">0.95</span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-[#E2DED4]">
              <span className="text-[11px] font-serif font-bold text-oxford-900 block mb-1">
                Guardrail Pipeline:
              </span>
              <div className="space-y-1.5 text-xs text-slate-600">
                <div className="flex items-center space-x-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Prompt Injection Shield (Pass)</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>PII / Sensitive Entity Redaction (Active)</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Hallucination Attribution Grounding (&gt;99%)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Prompt & Evaluation Comparison */}
          <div className="lg:col-span-2 space-y-4">
            <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E2DED4]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono uppercase font-bold text-oxford-900">
                  Input Prompt & System Context
                </span>
                <span className="text-[10px] font-mono text-slate-500">Tokens: 382</span>
              </div>
              <p className="text-xs font-mono text-slate-700 bg-white p-3 rounded-xl border border-[#E2DED4]">
                &quot;Analyze institutional cross-border intellectual property indemnification clauses under Delaware jurisdiction and produce structured risk score with citation references.&quot;
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Baseline Output */}
              <div className="p-4 rounded-2xl bg-white border border-[#E2DED4]">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-serif font-bold text-slate-600">
                    Baseline Model
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">TTFT: 34ms</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed font-sans mb-3">
                  Under Delaware general contract law, standard indemnification requires explicit mutual hold-harmless clauses. Liability limits generally enforce standard damages...
                </p>
                <span className="text-[10px] font-mono text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 block text-center">
                  Generic Summary (No exact statutory citations)
                </span>
              </div>

              {/* Astropic Studio Tuned Output */}
              <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#C5A880]/80 shadow-xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-serif font-bold text-oxford-900 flex items-center space-x-1">
                    <Sparkles className="w-3.5 h-3.5 text-indigo-700" />
                    <span>Studio LoRA Adapter</span>
                  </span>
                  <span className="text-[10px] font-mono font-bold text-emerald-700">TTFT: 16ms</span>
                </div>
                <p className="text-xs text-slate-800 leading-relaxed font-sans mb-3 font-medium">
                  Del. Code Ann. tit. 8, &sect; 145(a) governs mandatory indemnification boundaries. Analysis identifies two high-risk exclusions: third-party gross negligence carving and IP patent infringement indemnification caps...
                </p>
                <span className="text-[10px] font-mono text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 block text-center font-semibold">
                  100% Statutory Grounding + Structural Risk Table
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Capabilities & Architectural Modules */}
      <div className="mb-24">
        <SectionHeader
          badge="Platform Architecture"
          title="Engineered for Precision AI Engineering"
          subtitle="Explore the operational modules powering Astropic AI Studio."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {studio.features.map((feature, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-white border border-[#E2DED4] shadow-academic flex flex-col justify-between hover:border-[#C5A880] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-semibold text-oxford uppercase">
                    Module 0{idx + 1}
                  </span>
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-[#FAF9F6] text-oxford-900 border border-[#E2DED4] font-medium">
                    {feature.status}
                  </span>
                </div>
                <h3 className="text-base font-serif font-bold text-oxford-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed font-sans mb-4">
                  {feature.description}
                </p>
              </div>
              <div className="pt-3 border-t border-[#E2DED4] text-[11px] text-slate-500 flex items-center space-x-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-indigo-700" />
                <span>Enterprise grade capability</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Early Access Registration */}
      <div id="preview" className="max-w-2xl mx-auto">
        <SectionHeader
          badge="Access"
          title="Register for Astropic AI Studio"
          subtitle="Beta onboarding for research teams, enterprise engineers, and AI developers."
        />
        <EarlyAccessForm defaultProduct="ai-studio" />
      </div>
    </div>
  );
}
