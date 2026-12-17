import React from "react";
import Link from "next/link";
import { BRAND_CONFIG } from "@/config/brand";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Terms of Service",
  description: "ASTROPIC Terms of Service and Customer Usage Agreement.",
};

export default function TermsOfServicePage() {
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
            Customer Agreement
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Terms of Service
          </h1>
          <p className="text-xs text-muted-foreground mt-2">
            Last Updated: October 2026 &bull; Version 1.1 (Subject to Formal Legal Review)
          </p>
          <div className="mt-4 p-3 rounded-xl bg-surface-950/80 border border-brand-500/30 text-xs font-mono text-brand-300">
            {BRAND_CONFIG.company.legalNotice}
          </div>
        </div>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">1. Agreement to Terms</h2>
          <p>
            By accessing or utilizing {BRAND_CONFIG.company.name} platforms, APIs, or SaaS applications, including ASTRA and AURIX, you agree to abide by these Terms of Service. If you represent an educational institution or enterprise entity, you confirm you have authority to bind that entity.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">2. Acceptable Use Policy</h2>
          <p>You agree not to use our platforms to:</p>
          <ul className="list-disc pl-5 space-y-1 text-xs text-slate-400">
            <li>Generate malicious code, exploits, or unapproved vulnerability payloads.</li>
            <li>Attempt to bypass tenant isolation boundaries or extract underlying model prompts.</li>
            <li>Interfere with or circumvent API rate limits or security mechanisms.</li>
            <li>Misrepresent automated AI content as unedited human legal or medical counsel.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">3. Intellectual Property & Customer Ownership</h2>
          <p>
            You retain all intellectual property rights to your existing repositories, proprietary software code, and university materials. Modifications and diffs proposed by AURIX or summaries created by ASTRA belong exclusively to you.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">4. API Keys & Account Responsibility</h2>
          <p>
            You are responsible for maintaining the confidentiality of your API keys and credentials. Any operations performed via your credentials will be deemed executed by your organization.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">5. Governing Law</h2>
          <p>
            These terms are governed in accordance with enterprise commercial law without regard to conflict of law principles.
          </p>
        </section>
      </div>
    </div>
  );
}
