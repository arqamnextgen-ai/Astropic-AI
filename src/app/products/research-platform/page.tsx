import React from "react";
import Link from "next/link";
import { SectionHeader } from "@/components/SectionHeader";
import { BRAND_CONFIG } from "@/config/brand";
import { EarlyAccessForm } from "@/components/EarlyAccessForm";
import {
  BookOpen,
  Microscope,
  Network,
  CheckCircle2,
  FileText,
  Search,
  Share2,
  Bookmark,
  GraduationCap,
  Sparkles,
} from "lucide-react";

export const metadata = {
  title: "Astropic Research Platform — Scientific Discovery & Academic Knowledge Synthesis",
  description:
    "A comprehensive academic research workbench integrating hypothesis generation, automated literature synthesis across millions of papers, and reproducible computational workflows.",
};

export default function ResearchPlatformProductPage() {
  const platform = BRAND_CONFIG.products.find((p) => p.id === "research-platform")!;

  return (
    <div className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-parchment-pattern">
      {/* Product Hero */}
      <div className="relative rounded-3xl bg-white border border-[#E2DED4] p-8 lg:p-16 mb-20 overflow-hidden shadow-academic">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-100/50 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-3xl relative z-10">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-900 border border-emerald-200 text-xs font-mono uppercase font-semibold mb-6 shadow-xs">
            <BookOpen className="w-3.5 h-3.5 text-emerald-800" />
            <span>{platform.positioning}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold text-oxford-900 tracking-tight mb-4 font-serif">
            Astropic Research Platform
          </h1>

          <p className="text-xl sm:text-2xl font-serif italic text-oxford-800 mb-6 leading-relaxed font-medium">
            &ldquo;{platform.tagline}&rdquo;
          </p>

          <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-8 font-sans">
            {platform.longDescription}
          </p>

          {/* Metrics Plaque */}
          <div className="grid grid-cols-3 gap-4 p-4 rounded-2xl bg-[#FAF9F6] border border-[#E2DED4] max-w-lg mb-8 shadow-xs">
            {platform.metrics.map((m, idx) => (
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
              Apply for Academic Research Pilot
            </a>
            <Link
              href="/developers/docs/research-platform"
              className="px-6 py-3.5 rounded-xl bg-white hover:bg-[#FAF7F2] text-oxford-900 font-sans font-semibold text-sm border border-[#E2DED4] shadow-xs transition-all hover:border-[#C5A880]"
            >
              Scientific Citation & Graph Guide
            </Link>
          </div>
        </div>
      </div>

      {/* Interactive Literature Synthesis & Citation Explorer */}
      <div id="graph-preview" className="mb-24 p-6 sm:p-8 rounded-3xl bg-white border border-[#E2DED4] shadow-academic">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#E2DED4] mb-6 gap-3">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-rose-500/80" />
            <div className="w-3 h-3 rounded-full bg-amber-500/80" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
            <span className="text-xs font-mono text-slate-700 ml-2 font-semibold">
              astropic-research :: session #cite-graph-synth-88a
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-50 text-emerald-900 border border-emerald-200 font-semibold">
              GROUNDED DOI LINKING
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-oxford-50 text-oxford border border-oxford-200 font-semibold">
              PEER-REVIEW VERIFIED
            </span>
          </div>
        </div>

        {/* Synthesis Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Query & Citation Graph Tree */}
          <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E2DED4] space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase font-bold text-oxford-900 flex items-center space-x-1.5">
                <Network className="w-3.5 h-3.5 text-emerald-800" />
                <span>Citation Graph Nodes</span>
              </span>
              <span className="text-[10px] font-mono text-emerald-800 font-semibold">220M+ Papers</span>
            </div>

            <div className="space-y-2 text-xs font-mono">
              <div className="p-2.5 rounded-lg bg-white border border-[#E2DED4] hover:border-[#C5A880] transition-colors">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] text-emerald-800 font-bold">NODE 01 &bull; NATURE 2025</span>
                  <span className="text-[9px] text-slate-400">doi:10.1038/s41586</span>
                </div>
                <span className="text-slate-700 font-sans text-xs line-clamp-2">
                  Cryo-EM dynamic conformations of receptor kinases under allosteric modulation.
                </span>
              </div>

              <div className="p-2.5 rounded-lg bg-white border border-[#E2DED4] hover:border-[#C5A880] transition-colors">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] text-indigo-800 font-bold">NODE 02 &bull; CELL 2024</span>
                  <span className="text-[9px] text-slate-400">doi:10.1016/j.cell</span>
                </div>
                <span className="text-slate-700 font-sans text-xs line-clamp-2">
                  High-throughput phenotypic CRISPR screening of kinase downstream signaling pathways.
                </span>
              </div>

              <div className="p-2.5 rounded-lg bg-white border border-[#E2DED4] hover:border-[#C5A880] transition-colors">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] text-harvard font-bold">NODE 03 &bull; PNAS 2026</span>
                  <span className="text-[9px] text-slate-400">doi:10.1073/pnas</span>
                </div>
                <span className="text-slate-700 font-sans text-xs line-clamp-2">
                  Structural insights into ligand-directed covalent inhibitor binding kinetics.
                </span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white border border-[#E2DED4] text-xs space-y-1.5">
              <span className="text-[10px] font-mono uppercase text-slate-500 font-bold block">
                Evidence Coherence Index
              </span>
              <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                <div className="bg-emerald-600 h-2 rounded-full w-[94%]" />
              </div>
              <div className="flex justify-between text-[10px] text-slate-500">
                <span>Confidence: 94.2%</span>
                <span>Contradictions: 0 detected</span>
              </div>
            </div>
          </div>

          {/* Automated Synthesis Preview */}
          <div className="lg:col-span-2 space-y-4">
            <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E2DED4]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono uppercase font-bold text-oxford-900">
                  Automated Scientific Hypothesis Synthesis
                </span>
                <span className="text-[10px] font-mono text-emerald-800 font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  Structured Meta-Review
                </span>
              </div>
              <p className="text-xs text-slate-800 leading-relaxed font-serif bg-white p-4 rounded-xl border border-[#E2DED4]">
                &ldquo;Cross-referencing conformational kinase states [Nature 2025; doi:10.1038] with phenotypic CRISPR viability assays [Cell 2024; doi:10.1016] reveals a conserved hydrophobic pocket at residue Tyr-416. We hypothesize that targeting this allosteric groove with covalent electrophilic fragments will overcome acquired ATP-competitive resistance without compromising wild-type selectivity.&rdquo;
              </p>
            </div>

            {/* Computational Notebook Cell */}
            <div className="p-4 rounded-2xl bg-[#001733] border border-[#163860] text-white">
              <div className="flex items-center justify-between mb-2 text-xs font-mono text-slate-400">
                <span>In [12]: protocol_binding_affinity_simulation.py</span>
                <span className="text-emerald-400">Execution Pass &bull; 1.4s</span>
              </div>
              <pre className="font-mono text-xs text-emerald-300 overflow-x-auto leading-relaxed">
{`from astropic.research import MolecularGraph, LiteratureEvidence

evidence = LiteratureEvidence.ground([
    "doi:10.1038/s41586", "doi:10.1016/j.cell", "doi:10.1073/pnas"
])
pocket = evidence.extract_binding_pocket("Tyr-416")
assert pocket.confidence > 0.92, "Hypothesis confidence threshold met"
print(f"Validated pocket: {pocket.name} | Verified DOIs: {len(evidence.citations)}")`}
              </pre>
            </div>
          </div>
        </div>
      </div>

      {/* Capabilities & Architectural Modules */}
      <div className="mb-24">
        <SectionHeader
          badge="Platform Architecture"
          title="Designed for Peer-Reviewed Excellence"
          subtitle="Explore the operational modules powering Astropic Research Platform."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {platform.features.map((feature, idx) => (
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
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-800" />
                <span>Verified academic capability</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Early Access Registration */}
      <div id="preview" className="max-w-2xl mx-auto">
        <SectionHeader
          badge="Academic Intake"
          title="Register for Astropic Research Platform"
          subtitle="Institutional pilot onboarding for principal investigators, university labs, and researchers."
        />
        <EarlyAccessForm defaultProduct="research-platform" />
      </div>
    </div>
  );
}
