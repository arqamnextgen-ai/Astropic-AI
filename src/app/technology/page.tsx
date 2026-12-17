import React from "react";
import Link from "next/link";
import { SectionHeader } from "@/components/SectionHeader";
import {
  Cpu,
  GitBranch,
  ShieldCheck,
  Activity,
  Layers,
  Terminal,
  Search,
  CheckCircle2,
  AlertCircle,
  FileCode2,
} from "lucide-react";

export const metadata = {
  title: "AI & Technology Architecture",
  description:
    "Engineering foundations of ASTROPIC: autonomous agentic orchestration, deterministic task verification, responsible AI, and multi-model integration.",
};

export default function TechnologyPage() {
  return (
    <div className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeader
        badge="System Architecture"
        title="Engineering Deterministic AI Systems"
        subtitle="We build verifiable software and agentic workflows grounded in AST knowledge graphs, isolated execution sandboxes, and transparent provenance."
      />

      {/* Honest AI Philosophy Banner */}
      <div className="mb-16 p-6 rounded-3xl surface-glass border border-brand-500/30 flex items-start space-x-4">
        <ShieldCheck className="w-6 h-6 text-brand-400 mt-1 flex-shrink-0" />
        <div className="text-xs sm:text-sm text-slate-300 space-y-1">
          <p className="font-semibold text-white">
            Architectural Disclosure & Model Role:
          </p>
          <p className="text-muted-foreground leading-relaxed">
            ASTROPIC does not claim to train foundational trillion-parameter frontier LLMs or artificial general intelligence (AGI). We engineer the orchestration layers, AST knowledge graphs, sandboxed verification runtimes, and tenant isolation middleware that turn state-of-the-art foundation models (such as Claude, Gemini, and GPT-4) into reliable, hallucination-resistant enterprise and developer systems.
          </p>
        </div>
      </div>

      {/* 4 Pillars of the Technology Stack */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
        {/* Pillar 1 */}
        <div className="p-8 rounded-3xl bg-surface-900/40 border border-border">
          <div className="w-10 h-10 rounded-xl bg-brand-500/10 border border-brand-500/30 flex items-center justify-center text-brand-400 mb-4">
            <GitBranch className="w-5 h-5" />
          </div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xl font-bold text-white">
              Hierarchical Task Decomposition
            </h3>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
              CURRENT PRODUCTION
            </span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed mb-4">
            Rather than relying on single-pass probabilistic code generation, our agents decompose high-level requests into atomic, topologically-sorted goal trees. Each step contains explicit preconditions, execution tools, and validation assertions.
          </p>
          <ul className="space-y-1 text-xs text-slate-300">
            <li className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-400" />
              <span>Deterministic step dependency resolution</span>
            </li>
            <li className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-400" />
              <span>Self-correcting rollback loops on test failures</span>
            </li>
          </ul>
        </div>

        {/* Pillar 2 */}
        <div className="p-8 rounded-3xl bg-surface-900/40 border border-border">
          <div className="w-10 h-10 rounded-xl bg-accent-cyan/10 border border-accent-cyan/30 flex items-center justify-center text-accent-cyan mb-4">
            <FileCode2 className="w-5 h-5" />
          </div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xl font-bold text-white">
              AST & Symbol Knowledge Graphs
            </h3>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
              CURRENT PRODUCTION
            </span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed mb-4">
            Employs Tree-sitter parsers to index abstract syntax trees, function declarations, imports, and call graphs. AURIX builds an in-memory graph so agents reason about real type constraints rather than raw text tokens.
          </p>
          <ul className="space-y-1 text-xs text-slate-300">
            <li className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan" />
              <span>Polyglot parsing: TypeScript, Python, Rust, Go</span>
            </li>
            <li className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan" />
              <span>Sub-250ms indexing latency for 10k lines of code</span>
            </li>
          </ul>
        </div>

        {/* Pillar 3 */}
        <div className="p-8 rounded-3xl bg-surface-900/40 border border-border">
          <div className="w-10 h-10 rounded-xl bg-accent-indigo/10 border border-accent-indigo/30 flex items-center justify-center text-accent-indigo mb-4">
            <Terminal className="w-5 h-5" />
          </div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xl font-bold text-white">
              Sandboxed Execution & Regression Verification
            </h3>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-brand-500/20 text-brand-300">
              PREVIEW ACCESS
            </span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed mb-4">
            Every candidate modification proposed by AURIX is executed inside an ephemeral, network-isolated container. The runner executes local test suites, linters, and type checkers before exposing any patch diff to the developer.
          </p>
          <ul className="space-y-1 text-xs text-slate-300">
            <li className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-indigo" />
              <span>Automated regression assertion runners</span>
            </li>
            <li className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-indigo" />
              <span>Zero mutations applied without passing tests</span>
            </li>
          </ul>
        </div>

        {/* Pillar 4 */}
        <div className="p-8 rounded-3xl bg-surface-900/40 border border-border">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4">
            <Search className="w-5 h-5" />
          </div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xl font-bold text-white">
              Domain-Scoped RAG & Citation Attribution
            </h3>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
              CURRENT PRODUCTION
            </span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed mb-4">
            ASTRA partitions vector databases into isolated tenant schemas. Every generated announcement, policy answer, or transcript evaluation explicitly links back to source document page numbers and chunk hashes.
          </p>
          <ul className="space-y-1 text-xs text-slate-300">
            <li className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>Multi-modal parsing of transcripts and syllabi</span>
            </li>
            <li className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>Strict zero-leakage campus privacy bounds</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Responsible AI & Evaluation Framework */}
      <div className="p-8 lg:p-12 rounded-3xl surface-glass border border-border">
        <div className="max-w-3xl mb-8">
          <span className="text-xs font-mono uppercase text-brand-400 tracking-wider block mb-2">
            Governance & Safety
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
            Responsible AI & Continuous Evaluation
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            We evaluate our agent pipelines against continuous regression benchmarks covering accuracy, security vulnerability insertion, and tenant data leakage.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="p-5 rounded-2xl bg-surface-950/70 border border-border/60">
            <span className="text-xs font-mono font-bold text-white block mb-1">
              Zero Training on Customer Data
            </span>
            <p className="text-xs text-slate-400 leading-relaxed">
              We never use your proprietary codebases, academic transcripts, or customer queries to train public foundation models.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-surface-950/70 border border-border/60">
            <span className="text-xs font-mono font-bold text-white block mb-1">
              Human-in-the-Loop Safeguards
            </span>
            <p className="text-xs text-slate-400 leading-relaxed">
              All destructive actions, branch merges, and mass university dispatches require authorized administrator approval.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-surface-950/70 border border-border/60">
            <span className="text-xs font-mono font-bold text-white block mb-1">
              Auditability & Cryptographic Signatures
            </span>
            <p className="text-xs text-slate-400 leading-relaxed">
              Every tool execution, LLM call, and diff proposal is stamped with SHA-256 hashes in structured server logs.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
