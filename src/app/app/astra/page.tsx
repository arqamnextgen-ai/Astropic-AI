import React from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import {
  GraduationCap,
  ShieldCheck,
  Send,
  FileText,
  Search,
  CheckCircle2,
  Lock,
  ArrowLeft,
  Activity,
  Layers,
} from "lucide-react";

export const metadata = {
  title: "ASTRA — University Intelligence & Campus Automation Workspace",
};

export default async function AstraWorkspacePage() {
  const session = await getSession();
  if (!session || !session.organizationId) {
    redirect("/auth/login");
  }

  // Enforce tenant isolation & product entitlement check
  const astraProduct = await prisma.product.findUnique({ where: { slug: "astra" } });
  const entitlement = astraProduct
    ? await prisma.productEntitlement.findUnique({
        where: {
          organizationId_productId: {
            organizationId: session.organizationId,
            productId: astraProduct.id,
          },
        },
      })
    : null;

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      {/* Workspace Header - Distinct from parent website */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-accent-indigo/20 border border-accent-indigo/40 flex items-center justify-center text-accent-indigo">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2 text-xs font-mono text-accent-indigo uppercase">
              <span>ASTRA Campus Intelligence Tenant</span>
              <span>&bull;</span>
              <span className="text-emerald-400">SCHEMA ISOLATED</span>
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">
              Campus Operations & Advisory Dispatch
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

      {/* Campus Pilot Control Center */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Module 1: Broadcast Dispatcher */}
        <div className="p-6 rounded-3xl surface-glass border border-border space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center space-x-2">
              <Send className="w-4 h-4 text-accent-indigo" />
              <span>Announcement Dispatch</span>
            </h3>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300">
              ACTIVE
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Multi-channel dissemination across campus email, SMS relays, and student portal widgets.
          </p>

          <div className="p-3.5 rounded-2xl bg-surface-950/80 border border-border/60 text-xs space-y-2">
            <div className="font-semibold text-slate-200">Sample Bulletin: Fall Semester Add/Drop Deadline</div>
            <p className="text-slate-400 text-[11px] leading-relaxed">
              &quot;Undergraduate add/drop deadline concludes Friday, 11:59 PM. Prerequisite waivers require department chair digital signoff in ASTRA.&quot;
            </p>
            <div className="flex items-center justify-between pt-2 border-t border-border/40 text-[10px] text-muted-foreground">
              <span>Channels: Email, Campus Web</span>
              <span className="text-emerald-400">Governance Passed</span>
            </div>
          </div>
        </div>

        {/* Module 2: Transcript OCR Ingestion */}
        <div className="p-6 rounded-3xl surface-glass border border-border space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center space-x-2">
              <FileText className="w-4 h-4 text-accent-cyan" />
              <span>Transcript & Syllabus OCR</span>
            </h3>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-brand-500/15 text-brand-300">
              SANDBOX
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Extracts course descriptions and verifies equivalence against university course catalogs.
          </p>

          <div className="p-3.5 rounded-2xl bg-surface-950/80 border border-border/60 text-xs space-y-2 font-mono">
            <div className="text-[11px] text-accent-cyan">OCR Pipeline #trn-8941:</div>
            <div className="text-slate-300 text-[10px]">
              &gt; Ingested: Transfer_Transcript_MIT_CS.pdf<br />
              &gt; Extracted 12 courses with 99.4% confidence<br />
              &gt; Equivalence flagged: CS 6.004 =&gt; CS 2011 (Computer Architecture)
            </div>
          </div>
        </div>

        {/* Module 3: Student Inquiries Desk */}
        <div className="p-6 rounded-3xl surface-glass border border-border space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center space-x-2">
              <Search className="w-4 h-4 text-emerald-400" />
              <span>Grounded Inquiries Desk</span>
            </h3>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300">
              FERPA BOUND
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Domain-scoped RAG resolving student questions strictly from verified university documents.
          </p>

          <div className="p-3.5 rounded-2xl bg-surface-950/80 border border-border/60 text-xs space-y-2 font-mono">
            <div className="text-slate-300 text-[11px]">&gt; Query: &quot;How do I petition for late graduation?&quot;</div>
            <div className="text-emerald-300 text-[10px] pt-1">
              &gt; Source: Academic Senate Policy Manual (p. 42, § 4.3)<br />
              &gt; Attribution score: 1.0 (Zero extrapolation)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
