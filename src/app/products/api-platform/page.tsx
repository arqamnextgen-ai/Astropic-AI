import React from "react";
import Link from "next/link";
import { SectionHeader } from "@/components/SectionHeader";
import { BRAND_CONFIG } from "@/config/brand";
import { EarlyAccessForm } from "@/components/EarlyAccessForm";
import {
  Cpu,
  Terminal,
  Zap,
  ShieldCheck,
  CheckCircle2,
  Globe,
  KeyRound,
  Activity,
  Layers,
  ArrowRight,
} from "lucide-react";

export const metadata = {
  title: "Astropic API Platform — High-Throughput Intelligence Infrastructure & Gateway",
  description:
    "A high-throughput, low-latency API gateway delivering unified inference, embedding generation, semantic retrieval, and agent execution across global edge nodes.",
};

export default function ApiPlatformProductPage() {
  const apiProd = BRAND_CONFIG.products.find((p) => p.id === "api-platform")!;

  return (
    <div className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-parchment-pattern">
      {/* Product Hero */}
      <div className="relative rounded-3xl bg-white border border-[#E2DED4] p-8 lg:p-16 mb-20 overflow-hidden shadow-academic">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-100/50 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-3xl relative z-10">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-amber-50 text-amber-900 border border-amber-200 text-xs font-mono uppercase font-semibold mb-6 shadow-xs">
            <Cpu className="w-3.5 h-3.5 text-amber-700" />
            <span>{apiProd.positioning}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold text-oxford-900 tracking-tight mb-4 font-serif">
            Astropic API Platform
          </h1>

          <p className="text-xl sm:text-2xl font-serif italic text-oxford-800 mb-6 leading-relaxed font-medium">
            &ldquo;{apiProd.tagline}&rdquo;
          </p>

          <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-8 font-sans">
            {apiProd.longDescription}
          </p>

          {/* Metrics Plaque */}
          <div className="grid grid-cols-3 gap-4 p-4 rounded-2xl bg-[#FAF9F6] border border-[#E2DED4] max-w-lg mb-8 shadow-xs">
            {apiProd.metrics.map((m, idx) => (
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
              Generate Scoped API Key
            </a>
            <Link
              href="/developers"
              className="px-6 py-3.5 rounded-xl bg-white hover:bg-[#FAF7F2] text-oxford-900 font-sans font-semibold text-sm border border-[#E2DED4] shadow-xs transition-all hover:border-[#C5A880]"
            >
              Developer SDK Reference
            </Link>
          </div>
        </div>
      </div>

      {/* Interactive Gateway & Telemetry Simulation */}
      <div id="gateway-preview" className="mb-24 p-6 sm:p-8 rounded-3xl bg-white border border-[#E2DED4] shadow-academic">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#E2DED4] mb-6 gap-3">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-rose-500/80" />
            <div className="w-3 h-3 rounded-full bg-amber-500/80" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
            <span className="text-xs font-mono text-slate-700 ml-2 font-semibold">
              astropic-gateway :: edge #bom-blr-pop01
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold">
              99.99% SLA UPTIME
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-oxford-50 text-oxford border border-oxford-200 font-semibold">
              ANYCAST EDGE ROUTED
            </span>
          </div>
        </div>

        {/* Code & Telemetry Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Key & Rate Limit Telemetry */}
          <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E2DED4] space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase font-bold text-oxford-900 flex items-center space-x-1.5">
                <KeyRound className="w-3.5 h-3.5 text-amber-700" />
                <span>Active Credentials</span>
              </span>
              <span className="text-[10px] font-mono text-slate-500">SHA-256 HASHED</span>
            </div>

            <div className="space-y-2 text-xs font-mono">
              <div className="p-2.5 rounded-lg bg-white border border-[#E2DED4]">
                <span className="text-[10px] text-slate-500 block">KEY PREFIX</span>
                <span className="font-bold text-oxford-900">ast_live_89f0...</span>
              </div>
              <div className="p-2.5 rounded-lg bg-white border border-[#E2DED4]">
                <span className="text-[10px] text-slate-500 block">SCOPES</span>
                <span className="font-bold text-amber-800">inference:stream, embeddings:write</span>
              </div>
              <div className="p-2.5 rounded-lg bg-white border border-[#E2DED4]">
                <span className="text-[10px] text-slate-500 block">RATE LIMIT CAPACITY</span>
                <span className="font-bold text-emerald-700">10,000 req/min (Token Bucket)</span>
              </div>
            </div>

            <div className="pt-2 border-t border-[#E2DED4] space-y-2">
              <span className="text-xs font-serif font-bold text-oxford-900 block">
                Edge PoP Latency (P99):
              </span>
              <div className="grid grid-cols-3 gap-1.5 text-[11px] font-mono text-center">
                <div className="p-1.5 bg-white rounded border border-[#E2DED4]">
                  <span className="text-slate-400 block text-[9px]">SFO</span>
                  <span className="font-bold text-oxford-900">1.8ms</span>
                </div>
                <div className="p-1.5 bg-white rounded border border-[#E2DED4]">
                  <span className="text-slate-400 block text-[9px]">BLR</span>
                  <span className="font-bold text-oxford-900">2.1ms</span>
                </div>
                <div className="p-1.5 bg-white rounded border border-[#E2DED4]">
                  <span className="text-slate-400 block text-[9px]">LHR</span>
                  <span className="font-bold text-oxford-900">1.9ms</span>
                </div>
              </div>
            </div>
          </div>

          {/* Polyglot SDK Preview */}
          <div className="lg:col-span-2 space-y-4">
            <div className="p-4 rounded-2xl bg-[#001733] border border-[#163860] text-white">
              <div className="flex items-center justify-between pb-3 border-b border-[#163860] mb-3 text-xs font-mono">
                <div className="flex items-center space-x-3 text-slate-300">
                  <span className="text-amber-400 font-bold border-b border-amber-400 pb-0.5">
                    TypeScript SDK
                  </span>
                  <span className="text-slate-400 hover:text-white cursor-pointer">Python</span>
                  <span className="text-slate-400 hover:text-white cursor-pointer">cURL</span>
                </div>
                <span className="text-emerald-400 text-[11px]">Streaming SSE Ready</span>
              </div>

              <pre className="font-mono text-xs text-slate-200 overflow-x-auto leading-relaxed">
{`import { AstropicAPI } from "@astropic/sdk";

const astropic = new AstropicAPI({
  apiKey: process.env.ASTROPIC_API_KEY, // ast_live_...
  endpoint: "https://api.astropic.ai/v1",
});

// Stream high-throughput reasoning with sub-millisecond edge routing
const stream = await astropic.inference.stream({
  model: "astropic-frontier-instruct",
  messages: [{ role: "user", content: "Synthesize university ERP student advisory records." }],
  temperature: 0.1,
  stream: true,
});

for await (const chunk of stream) {
  process.stdout.write(chunk.delta.content || "");
}`}
              </pre>
            </div>

            {/* Gateway Response Telemetry */}
            <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E2DED4] flex items-center justify-between text-xs font-mono text-slate-700">
              <div className="flex items-center space-x-2">
                <Activity className="w-4 h-4 text-emerald-600 animate-pulse" />
                <span className="font-bold text-oxford-900">STATUS: 200 OK</span>
                <span className="text-slate-400">&bull;</span>
                <span>Time to First Token: 14.8ms</span>
              </div>
              <span className="text-[10px] text-slate-500">x-astropic-request-id: req_9f201e8a</span>
            </div>
          </div>
        </div>
      </div>

      {/* Capabilities & Architectural Modules */}
      <div className="mb-24">
        <SectionHeader
          badge="Platform Architecture"
          title="Engineered for Mission-Critical Production"
          subtitle="Explore the operational modules powering Astropic API Platform."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {apiProd.features.map((feature, idx) => (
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
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-700" />
                <span>Production ready capability</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Early Access / Key Registration */}
      <div id="preview" className="max-w-2xl mx-auto">
        <SectionHeader
          badge="Developer Onboarding"
          title="Request API Platform Access"
          subtitle="Provision high-throughput API keys with enterprise SLAs and dedicated support."
        />
        <EarlyAccessForm defaultProduct="api-platform" />
      </div>
    </div>
  );
}
