import React from "react";
import Link from "next/link";
import { AmbientGlow } from "@/components/AmbientGlow";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeader } from "@/components/SectionHeader";
import { BRAND_CONFIG } from "@/config/brand";
import { prisma } from "@/lib/prisma";
import {
  ArrowRight,
  Shield,
  Cpu,
  Terminal,
  Zap,
  Layers,
  Lock,
  GitBranch,
  BookOpen,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

export default async function HomePage() {
  // Fetch latest published launch announcements from database
  let announcements: any[] = [];
  try {
    announcements = await prisma.launchAnnouncement.findMany({
      where: { status: "published" },
      orderBy: { publishedAt: "desc" },
      take: 2,
    });
  } catch (err) {
    console.error("Could not load announcements for home:", err);
  }

  return (
    <div className="relative overflow-hidden bg-parchment-pattern">
      {/* Ambient Caustic Light Dispersion */}
      <AmbientGlow />

      {/* Hero Section */}
      <section className="relative pt-12 pb-24 lg:pt-20 lg:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        {/* Academic Release Pill Banner */}
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white border border-[#C5A880]/60 text-xs font-mono text-slate-800 mb-8 shadow-xs hover:border-[#C5A880] transition-colors">
          <span className="w-2 h-2 rounded-full bg-harvard animate-pulse" />
          <span className="text-oxford-900 font-serif font-bold">{BRAND_CONFIG.company.name}</span>
          <span className="text-[#C5A880]">&bull;</span>
          <span className="text-slate-600">{BRAND_CONFIG.company.descriptor}</span>
          <span className="text-[#C5A880]">&bull;</span>
          <Link href="/launch" className="text-oxford hover:text-harvard underline font-medium">
            Roadmap & Releases
          </Link>
          <ArrowRight className="w-3 h-3 text-academic-amber" />
        </div>

        {/* Main Headline in Academic Editorial Serif */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-oxford-900 max-w-5xl mx-auto leading-[1.12] mb-6 font-serif">
          Intelligence.{" "}
          <span className="italic font-serif bg-clip-text text-transparent bg-gradient-to-r from-oxford via-harvard to-oxford-700">
            Engineered for Impact.
          </span>
        </h1>

        {/* Supporting Brand Positioning & Mission */}
        <p className="text-lg sm:text-xl text-slate-700 max-w-3xl mx-auto leading-relaxed mb-4 font-normal font-sans">
          {BRAND_CONFIG.company.positioning}
        </p>
        <p className="text-sm sm:text-base text-slate-500 max-w-2xl mx-auto leading-relaxed mb-10 font-sans">
          {BRAND_CONFIG.company.mission}
        </p>

        {/* Hero CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto mb-16">
          <Link
            href="/products"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-7 py-3.5 rounded-xl bg-oxford hover:bg-oxford-800 text-white font-serif font-bold text-sm shadow-md border border-[#C5A880]/50 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Explore Platforms</span>
            <ArrowRight className="w-4 h-4 text-academic-gold" />
          </Link>
          <Link
            href="/developers"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-7 py-3.5 rounded-xl bg-white hover:bg-[#FAF7F2] text-oxford-900 font-sans font-semibold text-sm border border-[#E2DED4] shadow-xs transition-all hover:border-[#C5A880]"
          >
            <Terminal className="w-4 h-4 text-oxford" />
            <span>Developer Portal</span>
          </Link>
        </div>

        {/* Architectural Principles Bar in Collegiate Plaque Style */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto pt-6 text-left">
          <div className="p-4 rounded-2xl bg-white border border-[#E2DED4] shadow-academic hover:border-[#C5A880]/70 transition-all">
            <span className="block text-xs font-serif font-bold uppercase text-oxford mb-1 tracking-wider">
              I &bull; Determinism
            </span>
            <span className="text-xs text-slate-600 leading-relaxed block font-sans">
              Verifiable sandboxed execution for every AI proposed action.
            </span>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-[#E2DED4] shadow-academic hover:border-[#C5A880]/70 transition-all">
            <span className="block text-xs font-serif font-bold uppercase text-harvard mb-1 tracking-wider">
              II &bull; Tenant Isolation
            </span>
            <span className="text-xs text-slate-600 leading-relaxed block font-sans">
              Zero cross-tenant data contamination with dedicated schema boundaries.
            </span>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-[#E2DED4] shadow-academic hover:border-[#C5A880]/70 transition-all">
            <span className="block text-xs font-serif font-bold uppercase text-oxford mb-1 tracking-wider">
              III &bull; Grounding
            </span>
            <span className="text-xs text-slate-600 leading-relaxed block font-sans">
              Tree-sitter AST parsing and institutional ontology knowledge graphs.
            </span>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-[#E2DED4] shadow-academic hover:border-[#C5A880]/70 transition-all">
            <span className="block text-xs font-serif font-bold uppercase text-academic-amber mb-1 tracking-wider">
              IV &bull; Verified Control
            </span>
            <span className="text-xs text-slate-600 leading-relaxed block font-sans">
              Human-in-the-loop review protocols for mission-critical workflows.
            </span>
          </div>
        </div>
      </section>

      {/* Featured Products Showcase Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <SectionHeader
          badge="Collegiate, Enterprise & Research Platforms"
          title="Intelligence Built for Mission-Critical Impact"
          subtitle="Explore the ASTROPIC multi-product ecosystem: university automation, autonomous engineering, generative model studios, academic literature synthesis, enterprise APIs, and hybrid quantum algorithms."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BRAND_CONFIG.products.map((product) => (
            <ProductCard key={product.id} product={product} featured />
          ))}
        </div>
      </section>

      {/* Interactive Architecture Flow / Visual Pipeline */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="rounded-3xl bg-white border border-[#E2DED4] p-8 lg:p-14 shadow-academic">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-mono uppercase tracking-wider text-academic-amber font-bold block mb-2">
              System Architecture & Methodology
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-oxford-900 tracking-tight mb-4 font-serif">
              The Closed-Loop Verification Pipeline
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-sans">
              How ASTROPIC platforms transform complex institutional directives into verified, deterministic outcomes without hallucinations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {/* Step 1 */}
            <div className="p-6 rounded-2xl bg-[#FAF9F6] border border-[#E2DED4] hover:border-[#C5A880] transition-colors shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-oxford-50 border border-oxford-200 flex items-center justify-center text-oxford mb-4 font-serif font-bold text-sm">
                01
              </div>
              <h3 className="text-base font-serif font-bold text-oxford-900 mb-2">Hierarchical Task Trees</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-sans">
                Deconstructs multi-step goals into atomic, testable sub-goals with deterministic dependency contracts.
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-6 rounded-2xl bg-[#FAF9F6] border border-[#E2DED4] hover:border-[#C5A880] transition-colors shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-harvard-50 border border-harvard-200 flex items-center justify-center text-harvard mb-4 font-serif font-bold text-sm">
                02
              </div>
              <h3 className="text-base font-serif font-bold text-oxford-900 mb-2">AST Knowledge Graphs</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-sans">
                Indexes full repository ASTs, call graphs, or institutional ontologies into isolated schema partitions.
              </p>
            </div>

            {/* Step 3 */}
            <div className="p-6 rounded-2xl bg-[#FAF9F6] border border-[#E2DED4] hover:border-[#C5A880] transition-colors shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-oxford-50 border border-oxford-200 flex items-center justify-center text-oxford mb-4 font-serif font-bold text-sm">
                03
              </div>
              <h3 className="text-base font-serif font-bold text-oxford-900 mb-2">Sandboxed Execution</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-sans">
                Executes candidate modifications inside isolated test containers and validates regression contracts.
              </p>
            </div>

            {/* Step 4 */}
            <div className="p-6 rounded-2xl bg-[#FAF9F6] border border-[#E2DED4] hover:border-[#C5A880] transition-colors shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-[#FAF7F2] border border-[#C5A880] flex items-center justify-center text-academic-amber mb-4 font-serif font-bold text-sm">
                04
              </div>
              <h3 className="text-base font-serif font-bold text-oxford-900 mb-2">Cryptographic Audit</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-sans">
                Logs every operation with timestamped SHA-256 diff signatures before deployment or repository push.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Grid Preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <SectionHeader
          badge="Applied Institutional Intelligence"
          title="Engineered Across Mission-Critical Disciplines"
          subtitle="From collegiate campus governance to enterprise autonomous software engineering, ASTROPIC powers high-stakes workflows."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-8 rounded-3xl bg-white border border-[#E2DED4] hover:border-[#C5A880] shadow-academic transition-all group">
            <Layers className="w-8 h-8 text-harvard mb-4" />
            <h3 className="text-xl font-serif font-bold text-oxford-900 mb-2">Higher Education</h3>
            <p className="text-xs text-slate-600 leading-relaxed mb-5 font-sans">
              Automated campus communication, verifiable transcript ingestion, and university data sovereignty with ASTRA.
            </p>
            <Link href="/solutions#education" className="text-xs font-serif font-bold text-oxford hover:text-harvard inline-flex items-center space-x-1.5">
              <span>Read Case Study</span>
              <ArrowRight className="w-3.5 h-3.5 text-academic-gold group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-[#E2DED4] hover:border-[#C5A880] shadow-academic transition-all group">
            <Terminal className="w-8 h-8 text-oxford mb-4" />
            <h3 className="text-xl font-serif font-bold text-oxford-900 mb-2">Software Engineering</h3>
            <p className="text-xs text-slate-600 leading-relaxed mb-5 font-sans">
              Autonomous codebase refactoring, vulnerability remediation, and compiler-verified testing with AURIX.
            </p>
            <Link href="/solutions#software-development" className="text-xs font-serif font-bold text-oxford hover:text-harvard inline-flex items-center space-x-1.5">
              <span>Read Case Study</span>
              <ArrowRight className="w-3.5 h-3.5 text-academic-gold group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-[#E2DED4] hover:border-[#C5A880] shadow-academic transition-all group">
            <Shield className="w-8 h-8 text-academic-amber mb-4" />
            <h3 className="text-xl font-serif font-bold text-oxford-900 mb-2">Enterprise Automation</h3>
            <p className="text-xs text-slate-600 leading-relaxed mb-5 font-sans">
              Cross-system orchestration, ERP connectors, SAML 2.0 single sign-on, and auditable governance logs.
            </p>
            <Link href="/solutions#enterprise" className="text-xs font-serif font-bold text-oxford hover:text-harvard inline-flex items-center space-x-1.5">
              <span>Read Case Study</span>
              <ArrowRight className="w-3.5 h-3.5 text-academic-gold group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Latest Announcements & Updates Stream */}
      {announcements.length > 0 && (
        <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="p-8 lg:p-12 rounded-3xl bg-white border border-[#E2DED4] shadow-academic">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 pb-4 border-b border-[#E2DED4]">
              <div>
                <span className="text-xs font-mono uppercase text-academic-amber font-bold block mb-1">
                  Academic Press & Engineering Releases
                </span>
                <h3 className="text-2xl font-serif font-bold text-oxford-900">Latest Engineering Dispatches</h3>
              </div>
              <Link
                href="/launch"
                className="mt-4 sm:mt-0 text-xs font-serif font-bold text-oxford hover:text-harvard inline-flex items-center space-x-1"
              >
                <span>View Full Roadmap & Changelog</span>
                <ArrowRight className="w-3.5 h-3.5 text-academic-gold" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {announcements.map((item) => (
                <div key={item.id} className="p-6 rounded-2xl bg-[#FAF9F6] border border-[#E2DED4] hover:border-[#C5A880] transition-colors">
                  <div className="flex items-center space-x-2 mb-3">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-oxford-50 text-oxford border border-oxford-200 uppercase font-semibold">
                      {item.releaseType}
                    </span>
                    <span className="text-[10px] font-mono text-slate-500">
                      {item.version}
                    </span>
                  </div>
                  <h4 className="text-base font-serif font-bold text-oxford-900 mb-2 line-clamp-1">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4 line-clamp-2 font-sans">
                    {item.summary}
                  </p>
                  <Link
                    href={`/launch#${item.slug}`}
                    className="text-xs font-serif font-bold text-oxford hover:text-harvard inline-flex items-center space-x-1"
                  >
                    <span>Read Dispatch</span>
                    <ArrowRight className="w-3 h-3 text-academic-gold" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Enterprise Trust & Transparency Callout */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <div className="max-w-3xl mx-auto p-8 sm:p-12 rounded-3xl bg-white border border-[#E2DED4] shadow-academic">
          <div className="inline-flex p-3 rounded-2xl bg-[#FAF7F2] border border-[#C5A880] text-oxford mb-6 shadow-xs">
            <Lock className="w-6 h-6 text-oxford" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-oxford-900 mb-4 font-serif">
            Built on Academic Rigor & Sovereign Data Isolation
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-8 font-sans">
            We operate with transparent engineering disclosures. We never train public foundation models on your proprietary university records, research data, or enterprise codebases.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/trust"
              className="px-6 py-3 rounded-xl bg-white hover:bg-[#FAF7F2] border border-[#E2DED4] hover:border-[#C5A880] text-xs font-serif font-bold text-oxford-900 shadow-xs transition-all"
            >
              Explore Trust Center
            </Link>
            <Link
              href="/enterprise"
              className="px-6 py-3 rounded-xl bg-oxford hover:bg-oxford-800 border border-[#C5A880]/50 text-xs font-serif font-bold text-white shadow-sm transition-all"
            >
              Request Institutional Briefing
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
