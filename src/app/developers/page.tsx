import React from "react";
import Link from "next/link";
import { SectionHeader } from "@/components/SectionHeader";
import { BRAND_CONFIG } from "@/config/brand";
import {
  Terminal,
  Code2,
  KeyRound,
  FileCode,
  ShieldAlert,
  ArrowRight,
  ExternalLink,
  Layers,
  Sparkles,
  BookOpen,
} from "lucide-react";

export const metadata = {
  title: "Developer Portal & API Reference",
  description:
    "Developer documentation, SDKs, authentication guides, and API reference for ASTROPIC platforms (ASTRA & AURIX).",
};

export default function DevelopersPage() {
  return (
    <div className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeader
        badge="Developer Platform"
        title="APIs, SDKs & Tooling Infrastructure"
        subtitle="Integrate ASTROPIC's autonomous reasoning, codebase AST graphs, and campus automation into your existing stack."
      />

      {/* Quickstart Code Preview */}
      <div className="mb-20 p-6 sm:p-8 rounded-3xl surface-glass border border-border">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-border/60 mb-6 gap-3">
          <div>
            <span className="text-xs font-mono uppercase text-accent-cyan block mb-1">
              Quickstart Integration
            </span>
            <h3 className="text-xl font-bold text-white">Initialize Autonomous Task Plan</h3>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-surface-800 text-slate-300">
              REST v1
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
              BETA ENDPOINT
            </span>
          </div>
        </div>

        {/* cURL Example */}
        <div className="space-y-4">
          <div className="text-xs font-semibold text-slate-400">cURL Example Request:</div>
          <pre className="p-4 rounded-xl bg-surface-950 border border-border/80 font-mono text-xs text-slate-300 overflow-x-auto">
{`curl -X POST ${BRAND_CONFIG.domains.apiBaseUrl}/v1/aurix/tasks \\
  -H "Authorization: Bearer ast_live_a89fc01e29..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "repository": "github.com/org/core-service",
    "goal": "Refactor database connection pool with health probes",
    "verificationMode": "sandbox-tests"
  }'`}
          </pre>

          <div className="text-xs font-semibold text-slate-400 pt-2">TypeScript SDK Example:</div>
          <pre className="p-4 rounded-xl bg-surface-950 border border-border/80 font-mono text-xs text-slate-300 overflow-x-auto">
{`import { AstropicClient } from "@astropic/sdk";

const client = new AstropicClient({
  apiKey: process.env.ASTROPIC_API_KEY, // ast_live_...
});

const task = await client.aurix.createTaskPlan({
  repoPath: "./services/auth",
  instruction: "Decompose user registration into atomic steps",
  requireSandboxedPass: true,
});

console.log("Plan ID:", task.planId, "Steps count:", task.steps.length);`}
          </pre>
        </div>
      </div>

      {/* Developer Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
        <div className="p-6 rounded-2xl bg-surface-900/40 border border-border/70 hover:border-slate-700 transition-colors">
          <KeyRound className="w-6 h-6 text-brand-400 mb-3" />
          <h4 className="text-base font-bold text-white mb-2">Authentication & Secrets</h4>
          <p className="text-xs text-slate-400 leading-relaxed mb-4">
            API keys use prefix scoping (<code className="text-brand-300 font-mono">ast_live_...</code> and <code className="text-accent-cyan font-mono">ast_test_...</code>). Stored server-side using SHA-256 hashes.
          </p>
          <Link href="/dashboard" className="text-xs text-brand-400 font-medium hover:underline inline-flex items-center space-x-1">
            <span>Generate keys in Dashboard</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="p-6 rounded-2xl bg-surface-900/40 border border-border/70 hover:border-slate-700 transition-colors">
          <Terminal className="w-6 h-6 text-accent-cyan mb-3" />
          <h4 className="text-base font-bold text-white mb-2">Official SDK Directory</h4>
          <p className="text-xs text-slate-400 leading-relaxed mb-4">
            First-party libraries with strict TypeScript typing, automatic retry backoffs, and stream parsing for Node.js, Python, and Go.
          </p>
          <span className="text-[10px] font-mono text-slate-400">
            Node / Python / Go (Beta)
          </span>
        </div>

        <div className="p-6 rounded-2xl bg-surface-900/40 border border-border/70 hover:border-slate-700 transition-colors">
          <ShieldAlert className="w-6 h-6 text-emerald-400 mb-3" />
          <h4 className="text-base font-bold text-white mb-2">Rate Limiting & Errors</h4>
          <p className="text-xs text-slate-400 leading-relaxed mb-4">
            Transparent HTTP status codes: <code className="text-slate-300">401 Unauthorized</code>, <code className="text-slate-300">429 Rate Exceeded</code>, and <code className="text-slate-300">422 Unprocessable Goal</code> with structured error metadata.
          </p>
          <span className="text-[10px] font-mono text-emerald-400">
            Standard: 60-500 req/min
          </span>
        </div>
      </div>

      {/* Documentation Index Table */}
      <div className="p-8 rounded-3xl surface-glass border border-border mb-16">
        <h3 className="text-xl font-bold text-white mb-6">Documentation Index</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="border-b border-border text-slate-400 uppercase font-mono text-[10px]">
              <tr>
                <th className="py-3 px-4">Section</th>
                <th className="py-3 px-4">Description</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              <tr>
                <td className="py-3 px-4 font-semibold text-white">AURIX Task Planning API</td>
                <td className="py-3 px-4 text-slate-400">Endpoint spec for repository indexing, goal tree decomposition, and diff generation.</td>
                <td className="py-3 px-4 font-mono text-brand-300">Private Preview</td>
                <td className="py-3 px-4">
                  <Link href="/products/aurix" className="text-brand-400 hover:underline">View Specs</Link>
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-white">ASTRA Campus Intelligence API</td>
                <td className="py-3 px-4 text-slate-400">Endpoints for announcement ingestion, transcript verification OCR, and inquiry dispatch.</td>
                <td className="py-3 px-4 font-mono text-accent-indigo">Beta Access</td>
                <td className="py-3 px-4">
                  <Link href="/products/astra" className="text-brand-400 hover:underline">View Specs</Link>
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-white">Authentication & API Key Management</td>
                <td className="py-3 px-4 text-slate-400">Guidelines for generating, revoking, and securely storing SHA-256 hashed keys.</td>
                <td className="py-3 px-4 font-mono text-emerald-400">Live in Dashboard</td>
                <td className="py-3 px-4">
                  <Link href="/dashboard" className="text-brand-400 hover:underline">Open Keys</Link>
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-white">Webhook Ingestion & Idempotency</td>
                <td className="py-3 px-4 text-slate-400">Cryptographic webhook signature verification and replay protection.</td>
                <td className="py-3 px-4 font-mono text-slate-400">Documentation Available</td>
                <td className="py-3 px-4">
                  <Link href="/launch" className="text-brand-400 hover:underline">Read Guide</Link>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
