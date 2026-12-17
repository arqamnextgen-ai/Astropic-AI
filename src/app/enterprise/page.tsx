import React from "react";
import Link from "next/link";
import { SectionHeader } from "@/components/SectionHeader";
import { EnterpriseContactForm } from "@/components/EnterpriseContactForm";
import {
  ShieldCheck,
  Building2,
  Lock,
  Server,
  KeyRound,
  FileCheck2,
  ArrowRight,
  CheckCircle2,
  Users2,
  Database,
} from "lucide-react";

export const metadata = {
  title: "Enterprise Solutions & Custom Deployment",
  description:
    "Enterprise AI architecture for higher education systems and engineering organizations: SAML SSO, dedicated VPC isolation, and custom SLAs.",
};

export default function EnterprisePage() {
  return (
    <div className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeader
        badge="Enterprise Architecture"
        title="Institutional Reliability & Security"
        subtitle="Engineered for universities with hundreds of thousands of students and engineering organizations with mission-critical IP."
      />

      {/* Enterprise Capabilities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
        <div className="p-8 rounded-3xl surface-glass border border-border/70 hover:border-slate-700 transition-colors">
          <KeyRound className="w-8 h-8 text-brand-400 mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">
            Enterprise IAM & SAML SSO
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed mb-4">
            Direct integration with Okta, Azure Active Directory, Google Workspace, and SAML 2.0 identity providers. Enforce organization-level MFA and automated SCIM user provisioning.
          </p>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
            READY FOR PILOT INTEGRATION
          </span>
        </div>

        <div className="p-8 rounded-3xl surface-glass border border-border/70 hover:border-slate-700 transition-colors">
          <Server className="w-8 h-8 text-accent-cyan mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">
            Dedicated VPC or On-Premise
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed mb-4">
            For premier campuses and regulated institutions: deploy ASTROPIC compute and vector embeddings inside your private AWS, Azure, or GCP Virtual Private Cloud (VPC).
          </p>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-brand-500/20 text-brand-300">
            ENTERPRISE CONTRACT
          </span>
        </div>

        <div className="p-8 rounded-3xl surface-glass border border-border/70 hover:border-slate-700 transition-colors">
          <FileCheck2 className="w-8 h-8 text-emerald-400 mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">
            Immutable Audit Logs
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed mb-4">
            Every access request, document query, task plan execution, and administrative mutation is timestamped and cryptographically logged for compliance review.
          </p>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
            CURRENT PRODUCTION
          </span>
        </div>
      </div>

      {/* Security Transparency & Compliance Roadmap */}
      <div className="mb-20 p-8 lg:p-12 rounded-3xl bg-surface-900/50 border border-border">
        <div className="max-w-3xl mb-8">
          <span className="text-xs font-mono uppercase text-brand-400 tracking-wider block mb-2">
            Trust & Governance
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
            Honest Compliance & Certification Roadmap
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            In accordance with our core commitment to truthful software engineering, we disclose our exact compliance status:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-surface-950/80 border border-border/60">
            <span className="text-xs font-mono uppercase text-slate-400 block mb-1">FERPA & DPDP</span>
            <span className="text-sm font-bold text-emerald-400 block mb-1">Architecture Aligned</span>
            <p className="text-[11px] text-slate-400">Strict student record isolation and non-disclosure models.</p>
          </div>
          <div className="p-4 rounded-2xl bg-surface-950/80 border border-border/60">
            <span className="text-xs font-mono uppercase text-slate-400 block mb-1">SOC 2 Type II</span>
            <span className="text-sm font-bold text-amber-300 block mb-1">In Audit Preparation</span>
            <p className="text-[11px] text-slate-400">Continuous control monitoring underway for external audit.</p>
          </div>
          <div className="p-4 rounded-2xl bg-surface-950/80 border border-border/60">
            <span className="text-xs font-mono uppercase text-slate-400 block mb-1">Data Encryption</span>
            <span className="text-sm font-bold text-emerald-400 block mb-1">AES-256 & TLS 1.3</span>
            <p className="text-[11px] text-slate-400">Encrypted in transit and at rest across all database layers.</p>
          </div>
          <div className="p-4 rounded-2xl bg-surface-950/80 border border-border/60">
            <span className="text-xs font-mono uppercase text-slate-400 block mb-1">Uptime SLA</span>
            <span className="text-sm font-bold text-accent-cyan block mb-1">Up to 99.95%</span>
            <p className="text-[11px] text-slate-400">Backed by enterprise financial credits and 24/7 escalation.</p>
          </div>
        </div>
      </div>

      {/* Enterprise Demo Booking & Custom Inquiries */}
      <div id="contact" className="max-w-3xl mx-auto scroll-mt-28">
        <SectionHeader
          badge="Direct Engagement"
          title="Schedule an Enterprise Briefing"
          subtitle="Speak with our principal systems architects about your campus topology, repository scale, or custom deployment requirements."
        />
        <EnterpriseContactForm />
      </div>
    </div>
  );
}
