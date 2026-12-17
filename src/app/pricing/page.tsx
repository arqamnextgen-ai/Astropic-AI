import React from "react";
import { SectionHeader } from "@/components/SectionHeader";
import { PricingTable } from "@/components/PricingTable";
import { CheckCircle2, HelpCircle } from "lucide-react";

export const metadata = {
  title: "Pricing Plans & Subscriptions",
  description:
    "Configurable, transparent pricing for ASTROPIC platforms: Starter, Developer Pro, Campus & Team, and Enterprise Custom tiers.",
};

export default function PricingPage() {
  return (
    <div className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeader
        badge="Platform Plans"
        title="Predictable, Scalable Pricing"
        subtitle="Designed for individual developers exploring autonomous reasoning up to multi-campus higher education university systems."
      />

      <PricingTable />

      {/* Feature Comparison Matrix */}
      <div className="mt-24 p-8 lg:p-12 rounded-3xl surface-glass border border-border">
        <h3 className="text-2xl font-bold text-white mb-6">Detailed Capability Matrix</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="border-b border-border text-slate-400 uppercase font-mono text-[10px]">
              <tr>
                <th className="py-3 px-4">Feature / Guarantee</th>
                <th className="py-3 px-4">Starter</th>
                <th className="py-3 px-4">Developer Pro</th>
                <th className="py-3 px-4">Campus & Team</th>
                <th className="py-3 px-4">Enterprise</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/40 font-mono">
              <tr>
                <td className="py-3 px-4 font-sans font-medium text-white">AURIX Codebase Indexing</td>
                <td className="py-3 px-4 text-slate-400">1 repo (25k LOC)</td>
                <td className="py-3 px-4 text-brand-300">10 repos (250k LOC)</td>
                <td className="py-3 px-4 text-slate-300">50 repos (1M LOC)</td>
                <td className="py-3 px-4 text-emerald-400 font-bold">Unlimited</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-sans font-medium text-white">ASTRA Campus Intelligence</td>
                <td className="py-3 px-4 text-slate-500">Sandbox only</td>
                <td className="py-3 px-4 text-slate-500">Sandbox only</td>
                <td className="py-3 px-4 text-brand-300">Full Suite</td>
                <td className="py-3 px-4 text-emerald-400 font-bold">Multi-Campus + SIS</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-sans font-medium text-white">Deterministic Test Verification</td>
                <td className="py-3 px-4 text-slate-400">Standard</td>
                <td className="py-3 px-4 text-emerald-400 font-bold">Priority Sandbox</td>
                <td className="py-3 px-4 text-emerald-400 font-bold">Parallel Sandboxes</td>
                <td className="py-3 px-4 text-emerald-400 font-bold">Dedicated VPC Runner</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-sans font-medium text-white">API Rate Limit</td>
                <td className="py-3 px-4 text-slate-400">60 req / min</td>
                <td className="py-3 px-4 text-brand-300">500 req / min</td>
                <td className="py-3 px-4 text-brand-300">2,000 req / min</td>
                <td className="py-3 px-4 text-emerald-400 font-bold">Custom Negotiated</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-sans font-medium text-white">Single Sign-On (SAML / Okta)</td>
                <td className="py-3 px-4 text-slate-500">Not included</td>
                <td className="py-3 px-4 text-slate-500">Not included</td>
                <td className="py-3 px-4 text-emerald-400">Supported</td>
                <td className="py-3 px-4 text-emerald-400 font-bold">Custom SCIM + MFA</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-sans font-medium text-white">Tenant Data Isolation</td>
                <td className="py-3 px-4 text-slate-400">Shared Multi-Tenant</td>
                <td className="py-3 px-4 text-slate-400">Shared Multi-Tenant</td>
                <td className="py-3 px-4 text-brand-300">Schema Partitioned</td>
                <td className="py-3 px-4 text-emerald-400 font-bold">Dedicated VPC / DB</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
