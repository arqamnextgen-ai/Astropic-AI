import React from "react";
import Link from "next/link";
import { SectionHeader } from "@/components/SectionHeader";
import { BRAND_CONFIG } from "@/config/brand";
import {
  Compass,
  Target,
  Cpu,
  Shield,
  Users,
  Briefcase,
  ArrowRight,
  Sparkles,
  MapPin,
  Mail,
} from "lucide-react";

export const metadata = {
  title: "About Us — Mission, Vision & Engineering Principles",
  description:
    "Learn about ASTROPIC: an AI-first, multi-product technology company building AI-powered SaaS platforms, enterprise software, and developer tools.",
};

export default function AboutPage() {
  return (
    <div className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-parchment-pattern">
      {/* Brand Legal Notice Banner */}
      <div className="p-4 rounded-2xl bg-white border border-[#C5A880]/60 text-xs font-mono text-oxford-900 mb-10 max-w-3xl shadow-xs">
        <span className="font-serif font-bold text-harvard">{BRAND_CONFIG.company.parentName}:</span> {BRAND_CONFIG.company.legalNotice}
      </div>

      <SectionHeader
        badge="Institutional Charter"
        title="Intelligence. Engineered for Impact."
        subtitle={BRAND_CONFIG.company.positioning}
      />

      {/* Mission & Vision Split in Academic Plaques */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
        <div className="p-8 lg:p-10 rounded-3xl bg-white border border-[#E2DED4] shadow-academic">
          <Compass className="w-8 h-8 text-oxford mb-4" />
          <h3 className="text-2xl font-serif font-bold text-oxford-900 mb-3">Our Mission</h3>
          <p className="text-sm text-slate-600 leading-relaxed font-sans">
            {BRAND_CONFIG.company.mission}
          </p>
        </div>

        <div className="p-8 lg:p-10 rounded-3xl bg-white border border-[#E2DED4] shadow-academic">
          <Target className="w-8 h-8 text-harvard mb-4" />
          <h3 className="text-2xl font-serif font-bold text-oxford-900 mb-3">Our Long-Term Vision</h3>
          <p className="text-sm text-slate-600 leading-relaxed font-sans">
            {BRAND_CONFIG.company.vision}
          </p>
        </div>
      </div>

      {/* Founder-Led Philosophy & Origins */}
      <div className="mb-20 p-8 lg:p-12 rounded-3xl bg-white border border-[#E2DED4] shadow-academic">
        <div className="max-w-3xl">
          <span className="text-xs font-mono uppercase text-academic-amber font-bold tracking-wider block mb-2">
            Origins & Structure
          </span>
          <h3 className="text-2xl sm:text-3xl font-serif font-extrabold text-oxford-900 mb-4">
            A Founder-Led Engineering Venture
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed mb-4 font-sans">
            ASTROPIC was founded on a fundamental realization: existing AI solutions operate on probabilistic guessing without deterministic safety bounds. In higher education governance and mission-critical software engineering, hallucinations and unverified mutations are unacceptable.
          </p>
          <p className="text-sm text-slate-500 leading-relaxed mb-6 font-sans">
            We operate as a focused, founder-led software engineering and systems research group. We intentionally avoid fabricated executive hierarchies or premature organizational bloat, directing our energy toward compiler-grade AST parsing, deterministic sandboxing, and strict tenant privacy.
          </p>
          <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E2DED4] flex items-center space-x-3 text-xs text-oxford-900 font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            <span>Operational Structure: {BRAND_CONFIG.company.status}</span>
          </div>
        </div>
      </div>

      {/* Technology Philosophy */}
      <div className="mb-20">
        <SectionHeader
          badge="Core Principles"
          title="Our Technology Philosophy"
          subtitle="Non-negotiable architectural commitments that guide every platform we build."
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white border border-[#E2DED4] shadow-xs">
            <div className="text-oxford font-serif font-bold text-base mb-2">01 / Determinism Over Luck</div>
            <p className="text-xs text-slate-600 leading-relaxed font-sans">
              We never apply code changes without real sandbox test execution. An AI modification is only valid if verified by compiler contracts and automated test runners.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-white border border-[#E2DED4] shadow-xs">
            <div className="text-harvard font-serif font-bold text-base mb-2">02 / Tenant Data Sovereignty</div>
            <p className="text-xs text-slate-600 leading-relaxed font-sans">
              Customer data is strictly isolated by database schemas or dedicated VPC partitions. Customer IP is never used for foundation model training.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-white border border-[#E2DED4] shadow-xs">
            <div className="text-academic-amber font-serif font-bold text-base mb-2">03 / Total Transparency</div>
            <p className="text-xs text-slate-600 leading-relaxed font-sans">
              We communicate exact software capabilities and development phases honestly. We never claim completed certifications or proprietary foundational weights that do not exist.
            </p>
          </div>
        </div>
      </div>

      {/* Careers & Contact */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-8 rounded-3xl bg-white border border-[#E2DED4] shadow-academic">
          <Briefcase className="w-6 h-6 text-oxford mb-3" />
          <h4 className="text-xl font-serif font-bold text-oxford-900 mb-2">Careers & Fellowships</h4>
          <p className="text-xs text-slate-600 leading-relaxed mb-6 font-sans">
            We are looking for compilers specialists, distributed systems engineers, and RAG architecture researchers. If you are passionate about building deterministic agent runtimes:
          </p>
          <Link
            href="/contact?type=careers"
            className="inline-flex items-center space-x-2 text-xs font-serif font-bold text-oxford hover:text-harvard"
          >
            <span>Explore Engineering Openings</span>
            <ArrowRight className="w-3.5 h-3.5 text-academic-gold" />
          </Link>
        </div>

        <div className="p-8 rounded-3xl bg-white border border-[#E2DED4] shadow-academic">
          <Mail className="w-6 h-6 text-harvard mb-3" />
          <h4 className="text-xl font-serif font-bold text-oxford-900 mb-2">Direct Correspondence</h4>
          <p className="text-xs text-slate-600 leading-relaxed mb-4 font-sans">
            Direct your inquiries to our core team:
          </p>
          <div className="space-y-1.5 font-mono text-xs">
            <div className="text-slate-600">General: <a href={`mailto:${BRAND_CONFIG.company.contactEmail}`} className="text-oxford hover:underline font-semibold">{BRAND_CONFIG.company.contactEmail}</a></div>
            <div className="text-slate-600">Security: <a href={`mailto:${BRAND_CONFIG.company.securityEmail}`} className="text-oxford hover:underline font-semibold">{BRAND_CONFIG.company.securityEmail}</a></div>
          </div>
        </div>
      </div>
    </div>
  );
}
