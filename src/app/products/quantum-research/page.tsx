import React from "react";
import Link from "next/link";
import { SectionHeader } from "@/components/SectionHeader";
import { BRAND_CONFIG } from "@/config/brand";
import { EarlyAccessForm } from "@/components/EarlyAccessForm";
import {
  Atom,
  Cpu,
  Orbit,
  CheckCircle2,
  Binary,
  Radio,
  Layers,
  ShieldCheck,
  Sparkles,
  ArrowRight,
} from "lucide-react";

export const metadata = {
  title: "Astropic Quantum Research — Quantum Algorithms & Hybrid Classical-Quantum Computing",
  description:
    "A hybrid classical-quantum research platform and simulator exploring error-mitigated quantum algorithms, tensor network contractions, and quantum machine learning.",
};

export default function QuantumResearchProductPage() {
  const quantum = BRAND_CONFIG.products.find((p) => p.id === "quantum-research")!;

  return (
    <div className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-parchment-pattern">
      {/* Product Hero */}
      <div className="relative rounded-3xl bg-white border border-[#E2DED4] p-8 lg:p-16 mb-20 overflow-hidden shadow-academic">
        <div className="absolute top-0 right-0 w-96 h-96 bg-sky-100/50 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-3xl relative z-10">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-sky-50 text-sky-900 border border-sky-200 text-xs font-mono uppercase font-semibold mb-6 shadow-xs">
            <Atom className="w-3.5 h-3.5 text-sky-800" />
            <span>{quantum.positioning}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold text-oxford-900 tracking-tight mb-4 font-serif">
            Astropic Quantum Research
          </h1>

          <p className="text-xl sm:text-2xl font-serif italic text-oxford-800 mb-6 leading-relaxed font-medium">
            &ldquo;{quantum.tagline}&rdquo;
          </p>

          <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-8 font-sans">
            {quantum.longDescription}
          </p>

          {/* Metrics Plaque */}
          <div className="grid grid-cols-3 gap-4 p-4 rounded-2xl bg-[#FAF9F6] border border-[#E2DED4] max-w-lg mb-8 shadow-xs">
            {quantum.metrics.map((m, idx) => (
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
              Collaborate with Quantum Division
            </a>
            <Link
              href="/research"
              className="px-6 py-3.5 rounded-xl bg-white hover:bg-[#FAF7F2] text-oxford-900 font-sans font-semibold text-sm border border-[#E2DED4] shadow-xs transition-all hover:border-[#C5A880]"
            >
              Quantum Algorithm Publications
            </Link>
          </div>
        </div>
      </div>

      {/* Interactive Circuit & State Vector Simulation */}
      <div id="quantum-preview" className="mb-24 p-6 sm:p-8 rounded-3xl bg-white border border-[#E2DED4] shadow-academic">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#E2DED4] mb-6 gap-3">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-rose-500/80" />
            <div className="w-3 h-3 rounded-full bg-amber-500/80" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
            <span className="text-xs font-mono text-slate-700 ml-2 font-semibold">
              astropic-qsim :: state_vector #ghz-entanglement-vqe
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-sky-50 text-sky-900 border border-sky-200 font-semibold">
              MATRIX PRODUCT STATE (MPS)
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold">
              ZERO-NOISE EXTRAPOLATION
            </span>
          </div>
        </div>

        {/* Quantum Circuit Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Qubit Register Wireboard */}
          <div className="lg:col-span-2 p-5 rounded-2xl bg-[#001733] border border-[#163860] text-white space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-[#163860] text-xs font-mono text-slate-400">
              <span>OpenQASM 3.0 Transpiled Circuit</span>
              <span className="text-sky-400">Depth: 4 Gates &bull; 2-Qubit Entanglement</span>
            </div>

            {/* Wire Q0 */}
            <div className="flex items-center space-x-3 font-mono text-xs">
              <span className="text-sky-300 font-bold w-12">|q₀⟩ —</span>
              <div className="flex-1 flex items-center space-x-2">
                <span className="px-2.5 py-1 rounded bg-[#0A2540] border border-sky-400 text-sky-300 font-bold">
                  H (Hadamard)
                </span>
                <span className="h-0.5 flex-1 bg-slate-600" />
                <span className="w-3 h-3 rounded-full bg-sky-400 border border-white" />
                <span className="h-0.5 flex-1 bg-slate-600" />
                <span className="px-2 py-1 rounded bg-[#0A2540] border border-slate-600 text-slate-300">
                  Rz(&theta;₁)
                </span>
                <span className="h-0.5 flex-1 bg-slate-600" />
                <span className="px-2 py-0.5 rounded bg-emerald-900/60 border border-emerald-500 text-emerald-300 text-[10px]">
                  [M]
                </span>
              </div>
            </div>

            {/* Wire Q1 */}
            <div className="flex items-center space-x-3 font-mono text-xs">
              <span className="text-sky-300 font-bold w-12">|q₁⟩ —</span>
              <div className="flex-1 flex items-center space-x-2">
                <span className="h-0.5 w-24 bg-slate-600" />
                <span className="px-2.5 py-1 rounded bg-[#0A2540] border border-amber-400 text-amber-300 font-bold">
                  &oplus; (Target)
                </span>
                <span className="h-0.5 flex-1 bg-slate-600" />
                <span className="px-2 py-1 rounded bg-[#0A2540] border border-slate-600 text-slate-300">
                  Ry(&theta;₂)
                </span>
                <span className="h-0.5 flex-1 bg-slate-600" />
                <span className="px-2 py-0.5 rounded bg-emerald-900/60 border border-emerald-500 text-emerald-300 text-[10px]">
                  [M]
                </span>
              </div>
            </div>

            {/* Wire Q2 (Ancilla) */}
            <div className="flex items-center space-x-3 font-mono text-xs">
              <span className="text-slate-400 font-bold w-12">|q₂⟩ —</span>
              <div className="flex-1 flex items-center space-x-2">
                <span className="h-0.5 flex-1 bg-slate-600" />
                <span className="px-2.5 py-1 rounded bg-[#0A2540] border border-slate-600 text-slate-400">
                  Id (Identity)
                </span>
                <span className="h-0.5 flex-1 bg-slate-600" />
                <span className="px-2.5 py-1 rounded bg-[#0A2540] border border-sky-400 text-sky-300 font-bold">
                  Z (Phase)
                </span>
                <span className="h-0.5 flex-1 bg-slate-600" />
                <span className="px-2 py-0.5 rounded bg-emerald-900/60 border border-emerald-500 text-emerald-300 text-[10px]">
                  [M]
                </span>
              </div>
            </div>

            <div className="pt-3 border-t border-[#163860] flex items-center justify-between text-xs font-mono text-slate-300">
              <span>Transpiler Strategy: Hardware-Aligned CNOT Routing</span>
              <span className="text-emerald-400">Fidelity: 99.82%</span>
            </div>
          </div>

          {/* State Vector Amplitudes */}
          <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E2DED4] space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase font-bold text-oxford-900 flex items-center space-x-1.5">
                <Binary className="w-3.5 h-3.5 text-sky-800" />
                <span>State Vector Amplitudes</span>
              </span>
              <span className="text-[10px] font-mono text-slate-500">|&psi;⟩</span>
            </div>

            <div className="space-y-2 text-xs font-mono">
              <div className="p-2.5 rounded-lg bg-white border border-[#E2DED4]">
                <div className="flex justify-between mb-1">
                  <span className="font-bold text-oxford-900">|000⟩ Basis</span>
                  <span className="text-sky-800 font-bold">P = 0.500</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-1.5">
                  <div className="bg-sky-600 h-1.5 rounded-full w-1/2" />
                </div>
              </div>

              <div className="p-2.5 rounded-lg bg-white border border-[#E2DED4]">
                <div className="flex justify-between mb-1">
                  <span className="font-bold text-oxford-900">|110⟩ Basis</span>
                  <span className="text-sky-800 font-bold">P = 0.500</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-1.5">
                  <div className="bg-sky-600 h-1.5 rounded-full w-1/2" />
                </div>
              </div>

              <div className="p-2.5 rounded-lg bg-white border border-[#E2DED4] opacity-40">
                <div className="flex justify-between mb-1">
                  <span className="font-bold text-oxford-900">|001⟩ - |111⟩</span>
                  <span className="text-slate-400">P = 0.000</span>
                </div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white border border-[#E2DED4] text-xs space-y-1">
              <span className="text-[10px] font-mono uppercase text-slate-500 font-bold block">
                Post-Quantum Security Assessment
              </span>
              <span className="text-xs text-slate-700 font-sans block">
                Evaluated against Shor &amp; Grover algorithms. Lattice-based ML-KEM resistance confirmed.
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Capabilities & Architectural Modules */}
      <div className="mb-24">
        <SectionHeader
          badge="Platform Architecture"
          title="Bridging Classical and Quantum Computation"
          subtitle="Explore the operational modules powering Astropic Quantum Research."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quantum.features.map((feature, idx) => (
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
                <CheckCircle2 className="w-3.5 h-3.5 text-sky-800" />
                <span>Quantum verified capability</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Early Access / Research Intake */}
      <div id="preview" className="max-w-2xl mx-auto">
        <SectionHeader
          badge="Research Collaboration"
          title="Engage with Quantum Research Division"
          subtitle="Join our joint research programs in quantum algorithms, tensor simulation, and post-quantum cryptography."
        />
        <EarlyAccessForm defaultProduct="quantum-research" />
      </div>
    </div>
  );
}
