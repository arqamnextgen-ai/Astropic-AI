import React from "react";
import Link from "next/link";
import { BRAND_CONFIG } from "@/config/brand";
import { ArrowLeft, ShieldAlert, KeyRound, Lock, Server, FileText } from "lucide-react";

export const metadata = {
  title: "Security Practices & Vulnerability Disclosure",
  description:
    "ASTROPIC Vulnerability Disclosure Program, RFC 9116 security guidelines, and infrastructure controls.",
};

export default function SecurityPage() {
  return (
    <div className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <Link
        href="/trust"
        className="inline-flex items-center space-x-2 text-xs font-semibold text-brand-400 hover:underline mb-8"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Trust Center</span>
      </Link>

      <div className="surface-glass rounded-3xl border border-border p-8 sm:p-12 space-y-8 text-slate-300 text-sm leading-relaxed">
        <div>
          <span className="text-xs font-mono uppercase text-brand-400 block mb-1">
            RFC 9116 Security Disclosure
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Security Practices & Vulnerability Reporting
          </h1>
          <p className="text-xs text-muted-foreground mt-2">
            Last Reviewed: February 2026 &bull; Responsible Disclosure Guidelines
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">1. Security Architecture Baseline</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-surface-950/80 border border-border/60">
              <span className="text-xs font-bold text-white block mb-1">Transport & Storage Encryption</span>
              <p className="text-xs text-slate-400">TLS 1.3 enforced for all web/API endpoints; AES-256 for all persistent disks.</p>
            </div>
            <div className="p-4 rounded-xl bg-surface-950/80 border border-border/60">
              <span className="text-xs font-bold text-white block mb-1">Hashed API Credentials</span>
              <p className="text-xs text-slate-400">Zero plaintext storage. API tokens are hashed using SHA-256 with scoped prefixes.</p>
            </div>
            <div className="p-4 rounded-xl bg-surface-950/80 border border-border/60">
              <span className="text-xs font-bold text-white block mb-1">Timing-Safe HMAC Sessions</span>
              <p className="text-xs text-slate-400">Cryptographic tokens verified using timing-safe byte equality comparisons.</p>
            </div>
            <div className="p-4 rounded-xl bg-surface-950/80 border border-border/60">
              <span className="text-xs font-bold text-white block mb-1">Network Sandboxing</span>
              <p className="text-xs text-slate-400">AURIX verification runners operate within ephemeral containers with network isolation.</p>
            </div>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">2. Vulnerability Disclosure Policy</h2>
          <p>
            We deeply appreciate independent security researchers who identify potential vulnerabilities. If you discover a security flaw in any ASTROPIC platform, please report it directly through our designated channel before making public disclosure.
          </p>
          <div className="p-4 rounded-xl bg-surface-950/80 border border-brand-500/30 space-y-2">
            <span className="text-xs font-mono font-bold text-brand-300 block">
              Direct Security Inbox:
            </span>
            <a
              href={`mailto:${BRAND_CONFIG.company.securityEmail}`}
              className="font-mono text-sm font-semibold text-white hover:underline block"
            >
              {BRAND_CONFIG.company.securityEmail}
            </a>
            <p className="text-xs text-slate-400">
              Please include reproduction steps, affected endpoints, and proof-of-concept payloads where applicable. We commit to acknowledging reports within 24 hours.
            </p>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">3. Safe Harbor</h2>
          <p>
            We will not initiate legal action against security researchers who conduct testing in good faith, avoid data exfiltration or destruction, avoid service degradation (DDoS), and provide reasonable time for remediation.
          </p>
        </section>
      </div>
    </div>
  );
}
