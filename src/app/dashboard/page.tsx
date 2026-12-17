import React from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { ApiKeyManager } from "@/components/ApiKeyManager";
import { LogoutButton } from "@/components/LogoutButton";
import { BRAND_CONFIG } from "@/config/brand";
import {
  ShieldCheck,
  Building2,
  Terminal,
  Layers,
  KeyRound,
  CreditCard,
  Activity,
  ArrowRight,
  ExternalLink,
  Lock,
} from "lucide-react";

export const metadata = {
  title: "Platform Dashboard & Workspace",
  description: "ASTROPIC Customer Dashboard: active products, API keys, and organization settings.",
};

export default async function DashboardPage() {
  const session = await getSession();
  if (!session) {
    redirect("/auth/login");
  }

  // Load organization, products, entitlements, keys, and audit logs
  const org = session.organizationId
    ? await prisma.organization.findUnique({
        where: { id: session.organizationId },
        include: {
          entitlements: {
            include: { product: true },
          },
          subscriptions: {
            orderBy: { createdAt: "desc" },
            take: 1,
          },
          apiKeys: {
            orderBy: { createdAt: "desc" },
          },
          auditLogs: {
            orderBy: { createdAt: "desc" },
            take: 5,
          },
        },
      })
    : null;

  const subscription = org?.subscriptions[0];
  const keys = (org?.apiKeys || []).map((k) => ({
    id: k.id,
    name: k.name,
    keyPrefix: k.keyPrefix,
    scopes: k.scopes,
    revoked: k.revoked,
    createdAt: k.createdAt,
    lastUsedAt: k.lastUsedAt,
  }));

  return (
    <div className="py-10 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border">
        <div>
          <div className="flex items-center space-x-2 text-xs font-mono text-muted-foreground uppercase mb-1">
            <Building2 className="w-3.5 h-3.5 text-brand-400" />
            <span>Organization: {org?.name || "Personal Workspace"}</span>
            <span>&bull;</span>
            <span className="text-brand-300 font-bold">{org?.plan.toUpperCase() || "STARTER"}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Welcome, {session.name}
          </h1>
          <p className="text-xs text-slate-400 font-mono mt-0.5">
            Signed in as {session.email} ({session.role})
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <Link
            href="/enterprise/portal"
            className="px-3 py-1.5 rounded-xl surface-glass border border-border text-slate-300 hover:text-white text-xs font-semibold flex items-center space-x-1"
          >
            <Building2 className="w-3.5 h-3.5 text-accent-cyan" />
            <span>Enterprise Portal</span>
          </Link>
          {session.role === "ADMIN" && (
            <Link
              href="/admin"
              className="px-3 py-1.5 rounded-xl bg-brand-600/30 border border-brand-500/50 text-brand-300 text-xs font-semibold hover:bg-brand-600/50 transition-colors flex items-center space-x-1"
            >
              <Lock className="w-3 h-3" />
              <span>Admin Portal</span>
            </Link>
          )}
          <LogoutButton />
        </div>
      </div>

      {/* Flagship Products Cards */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-white flex items-center space-x-2">
            <Layers className="w-4 h-4 text-accent-indigo" />
            <span>Active Product Entitlements</span>
          </h2>
          <span className="text-xs font-mono text-muted-foreground">
            Isolated Tenant Schema Provisioned
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* ASTRA */}
          <div className="p-6 rounded-3xl surface-glass border border-border flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono uppercase text-brand-300">ASTRA Campus Intelligence</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400">
                  SANDBOX ACTIVE
                </span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">University Orchestration Hub</h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-6">
                Connected to isolated mock campus SIS. Supports announcement drafting, OCR transcript ingestion, and role-governed student inquiries.
              </p>
            </div>
            <div className="pt-4 border-t border-border/50 flex items-center justify-between">
              <Link
                href="/app/astra"
                className="text-xs font-semibold text-brand-400 hover:underline inline-flex items-center space-x-1"
              >
                <span>Launch ASTRA Workspace</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <span className="text-[10px] font-mono text-slate-500">v0.8.4-beta</span>
            </div>
          </div>

          {/* AURIX */}
          <div className="p-6 rounded-3xl surface-glass border border-border flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono uppercase text-accent-cyan">AURIX Autonomous Dev</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400">
                  SANDBOX ACTIVE
                </span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Codebase Graphing & Verification</h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-6">
                Tree-sitter AST symbol indexer ready. Submits task plans and executes regression tests inside local sandboxes before emitting signed diffs.
              </p>
            </div>
            <div className="pt-4 border-t border-border/50 flex items-center justify-between">
              <Link
                href="/app/aurix"
                className="text-xs font-semibold text-accent-cyan hover:underline inline-flex items-center space-x-1"
              >
                <span>Launch AURIX Task Engine</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <span className="text-[10px] font-mono text-slate-500">v0.6.1-preview</span>
            </div>
          </div>
        </div>
      </div>

      {/* API Keys Management Section */}
      <div className="surface-glass rounded-3xl border border-border p-6 sm:p-8">
        <div className="mb-6">
          <div className="flex items-center space-x-2 text-xs font-mono text-brand-400 uppercase mb-1">
            <KeyRound className="w-3.5 h-3.5" />
            <span>Developer Credentials</span>
          </div>
          <h2 className="text-xl font-bold text-white">API Keys & Access Tokens</h2>
          <p className="text-xs text-slate-400 mt-1">
            Generate scoped tokens for CLI integration, GitHub Actions runners, or campus ERP synchronization.
          </p>
        </div>
        <ApiKeyManager initialKeys={keys} />
      </div>

      {/* Subscription & Audit Log Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Subscription Info */}
        <div className="p-6 rounded-3xl surface-glass border border-border flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-2 text-xs font-mono text-emerald-400 uppercase mb-2">
              <CreditCard className="w-3.5 h-3.5" />
              <span>Current Subscription</span>
            </div>
            <h3 className="text-lg font-bold text-white mb-2 capitalize">
              {org?.plan || "Starter"} Tier
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              Status: <span className="text-emerald-400 font-bold uppercase">{subscription?.status || "Active"}</span>
            </p>
            <div className="p-3 rounded-xl bg-surface-950/80 border border-border/50 text-xs text-slate-400 space-y-1 font-mono">
              <div>Currency: {subscription?.currency || "USD"}</div>
              <div>Billing Provider: Internal Sandbox</div>
            </div>
          </div>

          <div className="pt-6">
            <Link
              href="/pricing"
              className="w-full py-2.5 rounded-xl bg-surface-900 hover:bg-surface-800 border border-border text-xs font-semibold text-white text-center block transition-colors"
            >
              Upgrade or Change Plan
            </Link>
          </div>
        </div>

        {/* Audit Log Stream */}
        <div className="lg:col-span-2 p-6 rounded-3xl surface-glass border border-border">
          <div className="flex items-center space-x-2 text-xs font-mono text-accent-cyan uppercase mb-2">
            <Activity className="w-3.5 h-3.5" />
            <span>Organization Security Audit Logs</span>
          </div>
          <h3 className="text-lg font-bold text-white mb-4">Recent Account Actions</h3>

          <div className="space-y-2 font-mono text-xs">
            {org?.auditLogs.map((log) => (
              <div
                key={log.id}
                className="p-3 rounded-xl bg-surface-950/70 border border-border/50 flex flex-col sm:flex-row sm:items-center justify-between gap-1"
              >
                <div>
                  <span className="font-bold text-brand-300">{log.action}</span>
                  <span className="text-slate-500 mx-2">&bull;</span>
                  <span className="text-slate-300">{log.details || log.resource}</span>
                </div>
                <span className="text-[10px] text-muted-foreground">
                  {new Date(log.createdAt).toLocaleTimeString()}
                </span>
              </div>
            ))}
            {(!org?.auditLogs || org.auditLogs.length === 0) && (
              <div className="p-4 text-center text-slate-500 font-sans text-xs">
                No recorded audit events for this session.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
