import React from "react";
import Link from "next/link";
import { BRAND_CONFIG } from "@/config/brand";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Privacy Policy",
  description: "ASTROPIC Privacy Policy and Data Subject Processing Guarantees.",
};

export default function PrivacyPolicyPage() {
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
            Legal Transparency
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-xs text-muted-foreground mt-2">
            Last Updated: February 2026 &bull; Version 1.0 (Review Prior to Live Launch)
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">1. Introduction and Scope</h2>
          <p>
            {BRAND_CONFIG.company.legalName} (&quot;{BRAND_CONFIG.company.name}&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) is committed to protecting the privacy and security of institutional and personal data processed through our SaaS ecosystem and autonomous software platforms, including ASTRA and AURIX.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">2. Our Non-Training Commitment</h2>
          <p className="p-4 rounded-xl bg-surface-950/80 border border-brand-500/30 text-white font-medium">
            We do not use customer codebases, repository contents, academic documents, student transcripts, or private prompt interactions to train, improve, or fine-tune public foundation AI models.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">3. Data We Collect</h2>
          <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-400">
            <li><strong>Account Information:</strong> Name, work email address, organization identity, and hashed credentials.</li>
            <li><strong>Authentication & Security Telemetry:</strong> IP addresses, session cookies, user-agent metadata, and audit logs.</li>
            <li><strong>Service Processing Data:</strong> Code files submitted to AURIX or university announcements processed by ASTRA, stored strictly within the customer&apos;s isolated tenant boundary.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">4. University Student Data & FERPA Alignment</h2>
          <p>
            When institutions deploy ASTRA, the university retains complete ownership of all academic records. Student inquiries and document evaluations are processed under institutional direction with zero secondary marketing or data sharing.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">5. Contact Information</h2>
          <p>
            For privacy inquiries or data deletion requests, contact our data protection team at{" "}
            <a href={`mailto:${BRAND_CONFIG.company.securityEmail}`} className="text-brand-400 hover:underline">
              {BRAND_CONFIG.company.securityEmail}
            </a>.
          </p>
        </section>
      </div>
    </div>
  );
}
