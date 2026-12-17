import React from "react";
import Link from "next/link";
import { SectionHeader } from "@/components/SectionHeader";
import { BRAND_CONFIG } from "@/config/brand";
import {
  ShieldCheck,
  Lock,
  FileCheck2,
  Database,
  KeyRound,
  AlertTriangle,
  ArrowRight,
  EyeOff,
  Server,
} from "lucide-react";

export const metadata = {
  title: "Trust Center & Security Architecture",
  description:
    "Security practices, data privacy guarantees, responsible disclosure, and tenant isolation policies at ASTROPIC.",
};

export default function TrustPage() {
  return (
    <div className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeader
        badge="Trust & Security"
        title="Security by Design, Privacy by Architecture"
        subtitle="We build verifiable security boundaries directly into our software stack. Explore our policies, commitments, and architecture specifications."
      />

      {/* Trust Center Navigation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
        <Link
          href="/trust/security"
          className="p-8 rounded-3xl surface-glass border border-border/80 hover:border-brand-500/50 transition-all group flex flex-col justify-between"
        >
          <div>
            <ShieldCheck className="w-8 h-8 text-brand-400 mb-4" />
            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-brand-300 transition-colors">
              Security Practices & Vulnerability Disclosure
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              Explore our encryption standards, API key hashing, penetration testing schedules, and responsible disclosure inbox.
            </p>
          </div>
          <span className="text-xs font-semibold text-brand-400 group-hover:underline inline-flex items-center space-x-1">
            <span>Read Security Specifications</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </Link>

        <Link
          href="/trust/privacy"
          className="p-8 rounded-3xl surface-glass border border-border/80 hover:border-brand-500/50 transition-all group flex flex-col justify-between"
        >
          <div>
            <Lock className="w-8 h-8 text-accent-cyan mb-4" />
            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-brand-300 transition-colors">
              Privacy Policy & Tenant Data Bounds
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              Our legal commitments on how customer telemetry, student records, and institutional data are processed and protected.
            </p>
          </div>
          <span className="text-xs font-semibold text-accent-cyan group-hover:underline inline-flex items-center space-x-1">
            <span>Read Privacy Policy</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </Link>

        <Link
          href="/trust/terms"
          className="p-8 rounded-3xl surface-glass border border-border/80 hover:border-brand-500/50 transition-all group flex flex-col justify-between"
        >
          <div>
            <FileCheck2 className="w-8 h-8 text-emerald-400 mb-4" />
            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-brand-300 transition-colors">
              Terms of Service & Acceptable Use
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              Service contracts, API usage bounds, fair use guidelines, intellectual property terms, and customer rights.
            </p>
          </div>
          <span className="text-xs font-semibold text-emerald-400 group-hover:underline inline-flex items-center space-x-1">
            <span>Read Terms of Service</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </Link>
      </div>

      {/* Core Architectural Guarantees */}
      <div className="p-8 lg:p-12 rounded-3xl bg-surface-900/40 border border-border">
        <h3 className="text-2xl font-bold text-white mb-6">
          Fundamental Architectural Commitments
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 rounded-2xl bg-surface-950/80 border border-border/60">
            <EyeOff className="w-6 h-6 text-brand-400 mb-3" />
            <h4 className="text-sm font-bold text-white mb-1">Zero Training on Customer Data</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              We never pool or reuse customer source code, academic transcripts, or customer queries to train public foundation weights.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-surface-950/80 border border-border/60">
            <Server className="w-6 h-6 text-accent-cyan mb-3" />
            <h4 className="text-sm font-bold text-white mb-1">Isolated Tenant Schemas</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Each university and enterprise tenant is provisioned with cryptographically separated database schemas or dedicated VPC containers.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-surface-950/80 border border-border/60">
            <KeyRound className="w-6 h-6 text-emerald-400 mb-3" />
            <h4 className="text-sm font-bold text-white mb-1">Cryptographic Key Hashing</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              API secrets are only shown once during creation; stored strictly as SHA-256 hashes in database records.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
