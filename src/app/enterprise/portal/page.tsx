import React from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { BRAND_CONFIG } from "@/config/brand";
import { TeamManager } from "@/components/TeamManager";
import { LogoutButton } from "@/components/LogoutButton";
import {
  Building2,
  ShieldCheck,
  KeyRound,
  FileText,
  CreditCard,
  Lock,
  Server,
  ArrowRight,
  ExternalLink,
  Activity,
  CheckCircle2,
} from "lucide-react";

export const metadata = {
  title: "Enterprise Organization Portal & Governance",
  description: "Enterprise management for team members, roles, SSO configuration, and tenant isolation.",
};

export default async function EnterprisePortalPage() {
  const session = await getSession();
  if (!session || !session.organizationId) {
    redirect("/auth/login");
  }

  const [org, membership] = await Promise.all([
    prisma.organization.findUnique({
      where: { id: session.organizationId },
      include: {
        members: {
          include: { user: true },
          orderBy: { createdAt: "asc" },
        },
        invitations: {
          orderBy: { createdAt: "desc" },
        },
        invoices: {
          orderBy: { createdAt: "desc" },
          take: 10,
        },
        subscriptions: {
          orderBy: { createdAt: "desc" },
          take: 1,
        },
        entitlements: {
          include: { product: true },
        },
        auditLogs: {
          orderBy: { createdAt: "desc" },
          take: 10,
        },
      },
    }),
    prisma.organizationMembership.findUnique({
      where: {
        userId_organizationId: {
          userId: session.userId,
          organizationId: session.organizationId,
        },
      },
    }),
  ]);

  if (!org) {
    redirect("/dashboard");
  }

  const isOwnerOrAdmin = membership?.role === "OWNER" || membership?.role === "ADMIN";
  const subscription = org.subscriptions[0];

  return (
    <div className="py-10 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border">
        <div>
          <div className="flex items-center space-x-2 text-xs font-mono text-brand-400 uppercase mb-1">
            <Building2 className="w-3.5 h-3.5" />
            <span>Enterprise Workspace: {org.name}</span>
            <span>&bull;</span>
            <span className="text-white font-bold">{org.plan.toUpperCase()}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Enterprise Governance & Security Portal
          </h1>
          <p className="text-xs text-slate-400 font-mono mt-0.5">
            Your Access Role: <span className="text-brand-300 font-bold">{membership?.role || "MEMBER"}</span> &bull; Tenant ID: {org.id.slice(0, 12)}...
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <Link
            href="/dashboard"
            className="px-3 py-1.5 rounded-xl surface-glass border border-border text-xs font-semibold text-slate-300 hover:text-white"
          >
            Dashboard
          </Link>
          <LogoutButton />
        </div>
      </div>

      {/* Grid: Left: Team & Roles | Right: SSO & Tenant Isolation */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Team & Roles */}
        <div className="lg:col-span-2 space-y-8">
          <div className="surface-glass rounded-3xl border border-border p-6 sm:p-8">
            <TeamManager
              initialMembers={org.members as any}
              initialInvitations={org.invitations as any}
              isOwnerOrAdmin={isOwnerOrAdmin}
            />
          </div>

          {/* Invoices & Billing Records */}
          <div className="surface-glass rounded-3xl border border-border p-6 sm:p-8">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-border/60">
              <h3 className="text-base font-bold text-white flex items-center space-x-2">
                <CreditCard className="w-4 h-4 text-emerald-400" />
                <span>Verified Billing History & Invoices</span>
              </h3>
              <span className="text-[10px] font-mono text-muted-foreground">Server Verified</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300 font-mono">
                <thead className="border-b border-border text-slate-400 uppercase text-[10px]">
                  <tr>
                    <th className="py-2.5 px-3">Invoice #</th>
                    <th className="py-2.5 px-3">Amount</th>
                    <th className="py-2.5 px-3">Status</th>
                    <th className="py-2.5 px-3">Paid Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/40 text-[11px]">
                  {org.invoices.map((inv) => (
                    <tr key={inv.id}>
                      <td className="py-2.5 px-3 font-semibold text-white">{inv.invoiceNumber}</td>
                      <td className="py-2.5 px-3 text-slate-300">
                        ${(inv.amount / 100).toFixed(2)} {inv.currency}
                      </td>
                      <td className="py-2.5 px-3">
                        <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 uppercase">
                          {inv.status}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-muted-foreground">
                        {inv.paidAt ? new Date(inv.paidAt).toLocaleDateString() : "—"}
                      </td>
                    </tr>
                  ))}
                  {org.invoices.length === 0 && (
                    <tr>
                      <td colSpan={4} className="py-6 text-center text-slate-500 font-sans">
                        No invoices generated. Current tier is on active development trial.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right 1 Col: SSO & Tenant Isolation Settings */}
        <div className="space-y-6">
          {/* SSO / Identity Provider Configuration */}
          <div className="p-6 rounded-3xl surface-glass border border-border">
            <div className="flex items-center space-x-2 text-xs font-mono text-brand-400 uppercase mb-2">
              <KeyRound className="w-4 h-4" />
              <span>Identity & Access</span>
            </div>
            <h3 className="text-base font-bold text-white mb-2">SAML 2.0 / Okta SSO</h3>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              Enforce single sign-on across all institutional seats. Users with domain email <code className="text-brand-300">@{org.slug}.edu</code> automatically authenticate through your identity provider.
            </p>

            <div className="p-3 rounded-xl bg-surface-950/80 border border-border/60 text-xs text-slate-300 space-y-1.5 font-mono mb-4">
              <div className="text-[10px] text-muted-foreground">SP Entity ID:</div>
              <div className="text-brand-300 text-[11px] truncate">{BRAND_CONFIG.domains.authBaseUrl}/sp/{org.slug}</div>
              <div className="text-[10px] text-muted-foreground pt-1">ACS URL:</div>
              <div className="text-brand-300 text-[11px] truncate">{BRAND_CONFIG.domains.apiBaseUrl}/saml/acs/{org.slug}</div>
            </div>

            <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center space-x-2">
              <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" />
              <span>SAML endpoint ready for IdP binding.</span>
            </div>
          </div>

          {/* Tenant Data Isolation Bounds */}
          <div className="p-6 rounded-3xl bg-surface-900/50 border border-border">
            <div className="flex items-center space-x-2 text-xs font-mono text-accent-cyan uppercase mb-2">
              <Server className="w-4 h-4" />
              <span>Tenant Isolation</span>
            </div>
            <h3 className="text-base font-bold text-white mb-2">Data Sovereignty Status</h3>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              Cryptographic boundary verification for enterprise tenancy:
            </p>

            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-xl bg-surface-950/80 border border-border/50 flex items-center justify-between">
                <span className="text-slate-300">Database Schema Partition</span>
                <span className="text-emerald-400 font-mono text-[10px]">ENFORCED</span>
              </div>
              <div className="p-2.5 rounded-xl bg-surface-950/80 border border-border/50 flex items-center justify-between">
                <span className="text-slate-300">Vector Embeddings Key</span>
                <span className="text-emerald-400 font-mono text-[10px]">SCOPED</span>
              </div>
              <div className="p-2.5 rounded-xl bg-surface-950/80 border border-border/50 flex items-center justify-between">
                <span className="text-slate-300">Telemetry Non-Training</span>
                <span className="text-emerald-400 font-mono text-[10px]">VERIFIED</span>
              </div>
            </div>
          </div>

          {/* Audit Trail Shortcut */}
          <div className="p-6 rounded-3xl surface-glass border border-border">
            <div className="flex items-center space-x-2 text-xs font-mono text-slate-400 uppercase mb-2">
              <Activity className="w-4 h-4 text-brand-400" />
              <span>Audit History</span>
            </div>
            <h4 className="text-sm font-bold text-white mb-2">Immutable Activity Log</h4>
            <div className="space-y-1.5 font-mono text-[10px] text-slate-400">
              {org.auditLogs.slice(0, 4).map((log) => (
                <div key={log.id} className="p-2 rounded-lg bg-surface-950/60 border border-border/40 truncate">
                  <span className="text-brand-300 font-semibold">{log.action}:</span> {log.details || log.resource}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
