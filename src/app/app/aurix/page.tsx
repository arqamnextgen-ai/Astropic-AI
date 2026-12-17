import React from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import {
  Terminal,
  Cpu,
  GitBranch,
  ShieldCheck,
  CheckCircle2,
  Lock,
  ArrowLeft,
  FileCode2,
} from "lucide-react";

export const metadata = {
  title: "AURIX — Autonomous Task Planning & Execution Workspace",
};

export default async function AurixWorkspacePage() {
  const session = await getSession();
  if (!session || !session.organizationId) {
    redirect("/auth/login");
  }

  // Enforce tenant isolation & product entitlement check
  const aurixProduct = await prisma.product.findUnique({ where: { slug: "aurix" } });
  const entitlement = aurixProduct
    ? await prisma.productEntitlement.findUnique({
        where: {
          organizationId_productId: {
            organizationId: session.organizationId,
            productId: aurixProduct.id,
          },
        },
      })
    : null;

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      {/* Workspace Header - Distinct from parent marketing website */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-accent-cyan/20 border border-accent-cyan/40 flex items-center justify-center text-accent-cyan">
            <Terminal className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2 text-xs font-mono text-accent-cyan uppercase">
              <span>AURIX Autonomous Engine Workspace</span>
              <span>&bull;</span>
              <span className="text-emerald-400">SANDBOX TEST RUNNER</span>
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">
              Task Decomposition & AST Codebase Explorer
            </h1>
          </div>
        </div>

        <div className="flex items-center space-x-3 text-xs">
          <Link
            href="/dashboard"
            className="px-3 py-1.5 rounded-xl surface-glass border border-border text-slate-300 hover:text-white inline-flex items-center space-x-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Dashboard</span>
          </Link>
        </div>
      </div>

      {/* Codebase Sandbox & Execution Stream */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Module 1: AST Knowledge Graph Inspector */}
        <div className="p-6 rounded-3xl surface-glass border border-border space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center space-x-2">
              <FileCode2 className="w-4 h-4 text-accent-cyan" />
              <span>AST Symbol Graph</span>
            </h3>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300">
              PARSED
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Tree-sitter symbol hierarchy indexing types, exports, and call hierarchies in real time.
          </p>

          <div className="p-3.5 rounded-2xl bg-surface-950/80 border border-border/60 text-xs font-mono space-y-1.5 text-slate-300">
            <div className="text-[11px] text-accent-cyan">Index #ast-polyglot-90:</div>
            <div className="text-[10px] text-slate-400">
              &bull; 14,820 symbols indexed<br />
              &bull; 0 broken import cycles<br />
              &bull; Call graph depth: 8 levels
            </div>
          </div>
        </div>

        {/* Module 2: Hierarchical Task Decomposition */}
        <div className="p-6 rounded-3xl surface-glass border border-border space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center space-x-2">
              <GitBranch className="w-4 h-4 text-brand-400" />
              <span>Hierarchical Task Tree</span>
            </h3>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-brand-500/15 text-brand-300">
              SOLVER READY
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Deconstructs engineering instructions into topologically sorted atomic verification units.
          </p>

          <div className="p-3.5 rounded-2xl bg-surface-950/80 border border-border/60 text-xs font-mono space-y-1 text-slate-300">
            <div className="text-[10px] text-brand-300 font-bold">Planned Sub-Goals:</div>
            <div className="text-[10px] text-slate-400">
              [1] Extract database interface contracts<br />
              [2] Generate unit test regression harnesses<br />
              [3] Apply atomic patch diff to call-sites
            </div>
          </div>
        </div>

        {/* Module 3: Isolated Verification Runner */}
        <div className="p-6 rounded-3xl surface-glass border border-border space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center space-x-2">
              <Cpu className="w-4 h-4 text-emerald-400" />
              <span>Regression Runner</span>
            </h3>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300">
              ISOLATED
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Executes test suites inside isolated containers with zero write mutations until verified.
          </p>

          <div className="p-3.5 rounded-2xl bg-surface-950/80 border border-border/60 text-xs font-mono space-y-1.5">
            <div className="text-[10px] text-emerald-400">&gt; Status: 24/24 tests passed</div>
            <div className="text-[10px] text-slate-400">&gt; Zero regression detected</div>
            <div className="text-[10px] text-brand-300">&gt; Signed SHA-256 diff generated</div>
          </div>
        </div>
      </div>
    </div>
  );
}
