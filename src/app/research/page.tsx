import React from "react";
import Link from "next/link";
import { SectionHeader } from "@/components/SectionHeader";
import {
  FileText,
  Microscope,
  Cpu,
  GitBranch,
  ShieldCheck,
  ArrowRight,
  BookOpen,
  Calendar,
  User,
} from "lucide-react";

export const metadata = {
  title: "Research & Technical Publications",
  description:
    "Engineering whitepapers, architecture designs, and empirical evaluations on autonomous code verification, AST parsing, and isolated tenant RAG.",
};

const publications = [
  {
    id: "verifiable-task-planning",
    title: "Determinism in Autonomous Software Engineering: A Closed-Loop Verification Model",
    category: "Architecture Whitepaper",
    date: "February 2026",
    authors: "ASTROPIC Systems Engineering Group",
    summary:
      "An architectural analysis of why single-pass LLM generation fails in complex codebases, and how combining Tree-sitter AST call graphs with ephemeral test execution sandboxes eliminates regression loops.",
    highlights: [
      "Dynamic task-tree topological sorting",
      "Cryptographic diff signing and regression assertions",
      "Benchmark results on polyglot refactoring challenges",
    ],
    status: "Whitepaper Published",
    readTime: "12 min read",
  },
  {
    id: "tenant-isolation-rag",
    title: "Data Sovereignty & Zero Contamination in Multi-Tenant Campus Intelligence",
    category: "Security & Privacy",
    date: "January 2026",
    authors: "ASTROPIC Security & Governance Team",
    summary:
      "A technical investigation into preventing cross-institutional context leakage in Retrieval-Augmented Generation (RAG) through strict schema-level tenant partitioning and scoped vector embeddings.",
    highlights: [
      "Physical vs schema-level isolation benchmarks",
      "Evaluation against FERPA and DPDP compliance standards",
      "Provable attribution matrices for generated student advisories",
    ],
    status: "Technical Report",
    readTime: "9 min read",
  },
  {
    id: "ast-graph-scaling",
    title: "Real-Time AST Indexing Across Distributed Polyglot Repositories",
    category: "Engineering Experiment",
    date: "December 2025",
    authors: "AURIX Core Engine Team",
    summary:
      "Benchmarking incremental AST indexing latencies on codebases exceeding 500,000 lines of code across TypeScript, Python, and Rust using memory-mapped data structures.",
    highlights: [
      "Sub-millisecond incremental cache invalidation",
      "Memory footprint reduction using compact symbol indexes",
      "Call hierarchy traversal algorithms for task dependency estimation",
    ],
    status: "Laboratory Experiment",
    readTime: "15 min read",
  },
];

export default function ResearchPage() {
  return (
    <div className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeader
        badge="Applied Research"
        title="Technical Papers & Engineering Investigations"
        subtitle="Transparent documentation of our architecture, verification methodologies, and empirical performance benchmarks."
      />

      {/* Publications List */}
      <div className="space-y-8 mb-20">
        {publications.map((paper) => (
          <div
            key={paper.id}
            className="p-8 lg:p-10 rounded-3xl surface-glass border border-border/80 hover:border-slate-700 transition-colors"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4 pb-4 border-b border-border/60">
              <div className="flex items-center space-x-3">
                <span className="text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full bg-brand-500/15 text-brand-300 border border-brand-500/30">
                  {paper.category}
                </span>
                <span className="text-xs text-muted-foreground flex items-center space-x-1 font-mono">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{paper.date}</span>
                </span>
                <span className="text-xs text-muted-foreground">&bull;</span>
                <span className="text-xs text-muted-foreground">{paper.readTime}</span>
              </div>
              <span className="text-xs font-mono text-emerald-400 font-medium">
                {paper.status}
              </span>
            </div>

            <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">
              {paper.title}
            </h3>

            <p className="text-sm text-slate-300 leading-relaxed mb-6">
              {paper.summary}
            </p>

            <div className="space-y-1.5 mb-6">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
                Key Findings:
              </span>
              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {paper.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="p-3 rounded-xl bg-surface-950/70 border border-border/50 text-xs text-slate-300"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-xs text-muted-foreground flex items-center space-x-1.5">
                <User className="w-3.5 h-3.5 text-brand-400" />
                <span>{paper.authors}</span>
              </span>
              <Link
                href="/contact?type=research"
                className="text-xs font-semibold text-brand-400 hover:text-brand-300 inline-flex items-center space-x-1"
              >
                <span>Request Paper / Collaborate</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
