import React from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AdminProductManager } from "@/components/AdminProductManager";
import { AdminAnnouncementForm } from "@/components/AdminAnnouncementForm";
import { AdminInquiryReviewer } from "@/components/AdminInquiryReviewer";
import { AdminPilotManager } from "@/components/AdminPilotManager";
import { LogoutButton } from "@/components/LogoutButton";
import {
  ShieldAlert,
  Layers,
  MessageSquare,
  Users,
  Bell,
  Mail,
  Activity,
  ArrowRight,
  CheckCircle2,
  Lock,
} from "lucide-react";

export const metadata = {
  title: "Administrative Control Center",
  description: "ASTROPIC Internal Administration: Catalogue, Launches, Inquiries, and Ecosystem Oversight.",
};

export default async function AdminPage() {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") {
    redirect("/auth/login");
  }

  // Load administrative data from database
  const [
    products,
    announcements,
    contacts,
    earlyAccess,
    subscribers,
    auditLogs,
  ] = await Promise.all([
    prisma.product.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.launchAnnouncement.findMany({ orderBy: { publishedAt: "desc" }, take: 10 }),
    prisma.contactSubmission.findMany({ orderBy: { createdAt: "desc" }, take: 25 }),
    prisma.earlyAccessRequest.findMany({ orderBy: { createdAt: "desc" }, take: 25 }),
    prisma.newsletterSubscriber.findMany({ orderBy: { subscribedAt: "desc" }, take: 25 }),
    prisma.auditLog.findMany({ orderBy: { createdAt: "desc" }, take: 10 }),
  ]);

  const productRecords = products.map((p) => ({
    id: p.id,
    slug: p.slug,
    name: p.name,
    category: p.category,
    status: p.status,
    version: p.version,
    tagline: p.tagline,
    shortDescription: p.shortDescription,
  }));

  const contactRecords = contacts.map((c) => ({
    id: c.id,
    name: c.name,
    email: c.email,
    company: c.company,
    inquiryType: c.inquiryType,
    message: c.message,
    status: c.status,
    createdAt: c.createdAt,
  }));

  const pilotRecords = earlyAccess.map((ea) => ({
    id: ea.id,
    name: ea.name,
    email: ea.email,
    organization: ea.organization,
    productInterest: ea.productInterest,
    useCase: ea.useCase,
    status: ea.status,
    createdAt: ea.createdAt,
  }));

  return (
    <div className="py-10 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border">
        <div>
          <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-300 text-[10px] font-mono uppercase mb-2">
            <Lock className="w-3 h-3" />
            <span>Authorized Administration Portal</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Ecosystem Operations & Content Control
          </h1>
          <p className="text-xs text-slate-400 font-mono mt-1">
            Administrator: {session.name} ({session.email})
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <Link
            href="/dashboard"
            className="px-3 py-1.5 rounded-xl surface-glass border border-border text-xs font-semibold text-slate-300 hover:text-white"
          >
            Switch to Customer View
          </Link>
          <LogoutButton />
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
        <div className="p-4 rounded-2xl surface-glass border border-border">
          <span className="text-[10px] font-mono uppercase text-muted-foreground block mb-1">Products</span>
          <span className="text-2xl font-bold text-white font-mono">{products.length}</span>
        </div>
        <div className="p-4 rounded-2xl surface-glass border border-border">
          <span className="text-[10px] font-mono uppercase text-muted-foreground block mb-1">Releases</span>
          <span className="text-2xl font-bold text-white font-mono">{announcements.length}</span>
        </div>
        <div className="p-4 rounded-2xl surface-glass border border-border">
          <span className="text-[10px] font-mono uppercase text-muted-foreground block mb-1">Inquiries</span>
          <span className="text-2xl font-bold text-white font-mono">{contacts.length}</span>
        </div>
        <div className="p-4 rounded-2xl surface-glass border border-border">
          <span className="text-[10px] font-mono uppercase text-muted-foreground block mb-1">Early Access</span>
          <span className="text-2xl font-bold text-white font-mono">{earlyAccess.length}</span>
        </div>
        <div className="p-4 rounded-2xl surface-glass border border-border">
          <span className="text-[10px] font-mono uppercase text-muted-foreground block mb-1">Subscribers</span>
          <span className="text-2xl font-bold text-white font-mono">{subscribers.length}</span>
        </div>
      </div>

      {/* 1. Dynamic Product Catalogue Persistence Manager */}
      <div className="surface-glass rounded-3xl border border-border p-6 sm:p-8">
        <AdminProductManager initialProducts={productRecords} />
      </div>

      {/* 2. Release Announcement Publishing Engine */}
      <div className="surface-glass rounded-3xl border border-border p-6 sm:p-8">
        <div className="mb-6">
          <div className="flex items-center space-x-2 text-xs font-mono text-brand-400 uppercase mb-1">
            <Bell className="w-3.5 h-3.5" />
            <span>Release Management System</span>
          </div>
          <h2 className="text-xl font-bold text-white">Publish New Announcement or Changelog</h2>
          <p className="text-xs text-slate-400 mt-1">
            Updates published here immediately appear on the public <Link href="/launch" className="text-brand-400 hover:underline">/launch</Link> feed and homepage release ticker.
          </p>
        </div>
        <AdminAnnouncementForm />
      </div>

      {/* 3. Inquiries & Early Access Management Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="surface-glass rounded-3xl border border-border p-6">
          <AdminInquiryReviewer initialContacts={contactRecords} />
        </div>

        <div className="surface-glass rounded-3xl border border-border p-6">
          <AdminPilotManager initialPilots={pilotRecords} />
        </div>
      </div>

      {/* 4. Newsletter Subscribers & Audit Log Stream */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="surface-glass rounded-3xl border border-border p-6">
          <div className="flex items-center space-x-2 text-xs font-mono text-emerald-400 uppercase mb-2">
            <Mail className="w-4 h-4" />
            <span>Subscribers</span>
          </div>
          <h3 className="text-base font-bold text-white mb-4">Engineering Release Feed</h3>
          <div className="space-y-2 font-mono text-xs max-h-64 overflow-y-auto pr-1">
            {subscribers.map((s) => (
              <div key={s.id} className="p-2.5 rounded-xl bg-surface-950/70 border border-border/50 flex items-center justify-between">
                <span className="text-slate-300 text-[11px] truncate">{s.email}</span>
                <span className="text-[10px] text-emerald-400 uppercase">{s.status}</span>
              </div>
            ))}
            {subscribers.length === 0 && (
              <div className="text-center py-6 text-slate-500 font-sans text-xs">
                No active newsletter subscribers.
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-2 surface-glass rounded-3xl border border-border p-6">
          <div className="flex items-center space-x-2 text-xs font-mono text-accent-cyan uppercase mb-2">
            <Activity className="w-4 h-4" />
            <span>Audit Trail</span>
          </div>
          <h3 className="text-base font-bold text-white mb-4">System Security Audit Logs</h3>
          <div className="space-y-2 font-mono text-xs max-h-64 overflow-y-auto pr-1">
            {auditLogs.map((log) => (
              <div key={log.id} className="p-2.5 rounded-xl bg-surface-950/70 border border-border/50 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <div>
                  <span className="font-bold text-brand-300">{log.action}</span>
                  <span className="text-slate-500 mx-2">&bull;</span>
                  <span className="text-slate-300">{log.details || log.resource}</span>
                </div>
                <span className="text-[10px] text-muted-foreground whitespace-nowrap">
                  {new Date(log.createdAt).toLocaleTimeString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
