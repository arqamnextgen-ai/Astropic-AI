import React from "react";
import Link from "next/link";
import { SectionHeader } from "@/components/SectionHeader";
import {
  GraduationCap,
  Building2,
  Code2,
  Zap,
  Microscope,
  Briefcase,
  ArrowRight,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

export const metadata = {
  title: "Industry Solutions & Applied Intelligence",
  description:
    "Tailored architectures for higher education, enterprise automation, autonomous software engineering, and institutional research.",
};

const solutions = [
  {
    id: "education",
    icon: GraduationCap,
    title: "Higher Education & Academic Campuses",
    tagline: "Unifying institutional communication, document verification, and student services.",
    problem:
      "Universities struggle with fragmented legacy SIS portals, delayed deadline dissemination, high advisor burnout, and manual transcript evaluation backlogs.",
    solution:
      "ASTRA introduces an isolated campus intelligence hub that synchronizes academic bulletins, resolves routine student queries using verified campus documents, and automates prerequisite verifications.",
    products: ["ASTRA (Campus AI)"],
    benefits: [
      "Zero cross-institution data contamination (FERPA/DPDP compliant)",
      "Automated multi-channel announcements (SMS, email, portal)",
      "24/7 grounded student advising desk with source attribution",
    ],
    exampleWorkflow:
      "Student uploads transfer transcript -> ASTRA OCR extracts course descriptions -> Compares against university course syllabus catalog -> Flags equivalent credit recommendations for department chair sign-off.",
    integrations: "Ellucian Banner, Oracle PeopleSoft, Canvas LMS, Blackboard, PostgreSQL data lakes.",
    ctaText: "Explore ASTRA for Higher Ed",
    ctaHref: "/products/astra",
  },
  {
    id: "software-development",
    icon: Code2,
    title: "Software Development & Autonomous Engineering",
    tagline: "Verifiable multi-repository task decomposition and regression-proof refactoring.",
    problem:
      "Engineering teams spend up to 40% of sprint capacity on dependency migrations, repetitive bug fixes, and manual codebase tracing across monolithic repositories.",
    solution:
      "AURIX constructs symbol-level AST knowledge graphs, decomposes broad engineering goals into atomic sub-tasks, and verifies proposed diffs in sandboxed test runners before developer review.",
    products: ["AURIX (Autonomous Dev)"],
    benefits: [
      "No unverified hallucinations: every change runs through test suites",
      "Dynamic task trees that show explicit verification steps",
      "Continuous technical debt and vulnerability remediation",
    ],
    exampleWorkflow:
      "Developer assigns Jira task 'Migrate Auth to session cookies' -> AURIX indexes call graph -> Proposes atomic edits -> Executes unit tests in isolated sandbox -> Signs cryptographic patch diff.",
    integrations: "GitHub, GitLab, Bitbucket, VS Code, JetBrains IDEs, Docker, CI/CD runners.",
    ctaText: "Explore AURIX Dev Preview",
    ctaHref: "/products/aurix",
  },
  {
    id: "enterprise",
    icon: Building2,
    title: "Enterprise Automation & Workflow Orchestration",
    tagline: "Mission-critical agentic pipelines with verifiable audit trails.",
    problem:
      "Enterprises face high operational latency when information is siloed across CRM, ERP, and ticketing platforms, with existing AI tools lacking deterministic safety checks.",
    solution:
      "ASTROPIC Enterprise Automation platform coordinates complex cross-system pipelines with human-in-the-loop signoffs, SAML 2.0 single sign-on, and immutable SHA-256 audit logs.",
    products: ["ASTROPIC Platform Core", "AURIX", "ASTRA"],
    benefits: [
      "Full role-based identity management (Okta, Azure AD)",
      "Dedicated VPC or on-premise container deployment options",
      "Granular permission gates preventing unauthorized writes",
    ],
    exampleWorkflow:
      "Cross-departmental policy change triggered -> System generates compliance checklists -> Scans active customer contracts -> Escalates high-liability exceptions to legal team dashboard.",
    integrations: "Salesforce, SAP, Workday, ServiceNow, Snowflake, AWS, Azure, GCP.",
    ctaText: "Request Enterprise Consultation",
    ctaHref: "/enterprise",
  },
  {
    id: "ai-productivity",
    icon: Zap,
    title: "AI-Powered Knowledge Worker Productivity",
    tagline: "Augmenting technical specialists with grounded multi-modal synthesis.",
    problem:
      "Knowledge workers spend hours searching disparate documentation, summarizing internal specifications, and drafting routine technical briefs.",
    solution:
      "Our contextual productivity layer connects to internal knowledge repositories, generating cited synthesis, policy comparisons, and structured briefs with zero prompt leakage.",
    products: ["ASTROPIC Core Assistant"],
    benefits: [
      "Strict provenance tracking: every insight cites verified sources",
      "Private data boundary: queries never leave your tenancy",
      "High-speed semantic search across heterogeneous file formats",
    ],
    exampleWorkflow:
      "Team requests summary of Q2 regulatory updates -> Platform parses multi-page PDF guidelines -> Synthesizes impact report highlighting actionable compliance tasks.",
    integrations: "Slack, Microsoft Teams, Notion, Google Workspace, Confluence.",
    ctaText: "Learn About AI Architecture",
    ctaHref: "/technology",
  },
  {
    id: "research",
    icon: Microscope,
    title: "Research Workflows & Scientific Synthesis",
    tagline: "Accelerating literature evaluation and experimental synthesis.",
    problem:
      "Academic researchers and corporate labs face literature overload and struggle with structured verification of reproducible claims across thousands of publications.",
    solution:
      "ASTROPIC Research suite orchestrates citation graph analysis, experimental parameter tracking, and automated literature matrix generation without fabricated citations.",
    products: ["ASTROPIC Research Hub"],
    benefits: [
      "Strict zero-fabrication guardrail on academic citations",
      "Automated extraction of methodology parameters and benchmarks",
      "Exportable LaTeX and BibTeX bibliographies",
    ],
    exampleWorkflow:
      "Lab uploads 50 papers on LLM verification -> System extracts benchmark scores, dataset parameters, and failure modes into a structured comparison table.",
    integrations: "arXiv, Crossref, Semantic Scholar, Overleaf, Zotero.",
    ctaText: "View ASTROPIC Research Papers",
    ctaHref: "/research",
  },
  {
    id: "business-operations",
    icon: Briefcase,
    title: "Business Operations & Systems Interoperability",
    tagline: "Connecting administrative data lakes with autonomous dispatch.",
    problem:
      "Operational teams are slowed down by manual data re-entry across incompatible databases and complex reconciliation spreadsheets.",
    solution:
      "Automated bi-directional reconciliation connectors that detect schema discrepancies, flag accounting anomalies, and orchestrate approvals.",
    products: ["ASTROPIC Core Integration Bus"],
    benefits: [
      "Real-time event streaming with idempotent webhooks",
      "Anomaly detection with human review escalation",
      "Reduced reconciliation latency from days to seconds",
    ],
    exampleWorkflow:
      "Billing webhook received -> Verified with SHA-256 signature -> Account entitlement updated -> Audit log emitted -> Invoice receipt generated.",
    integrations: "Stripe, Razorpay, QuickBooks, NetSuite, PostgreSQL, MySQL.",
    ctaText: "Schedule Operations Demo",
    ctaHref: "/contact",
  },
];

export default function SolutionsPage() {
  return (
    <div className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeader
        badge="Applied Intelligence"
        title="Solutions Tailored to Complex Organizations"
        subtitle="Explore how ASTROPIC's autonomous platforms address operational bottlenecks across education, engineering, and enterprise systems."
      />

      {/* Solutions Cards List */}
      <div className="space-y-16">
        {solutions.map((sol, idx) => {
          const Icon = sol.icon;
          return (
            <div
              key={sol.id}
              id={sol.id}
              className="scroll-mt-28 p-8 lg:p-12 rounded-3xl surface-glass border border-border/80 hover:border-slate-700 transition-colors"
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Overview */}
                <div className="lg:col-span-1 space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-brand-500/10 border border-brand-500/30 flex items-center justify-center text-brand-400">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-white tracking-tight">
                    {sol.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-brand-400 font-medium">
                    {sol.tagline}
                  </p>
                  <div className="pt-2">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground block mb-1">
                      Platform Foundation:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {sol.products.map((p, pIdx) => (
                        <span
                          key={pIdx}
                          className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-surface-950 border border-border text-slate-300"
                        >
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="pt-4">
                    <Link
                      href={sol.ctaHref}
                      className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold shadow-md transition-all"
                    >
                      <span>{sol.ctaText}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

                {/* Right Details */}
                <div className="lg:col-span-2 space-y-6 lg:border-l lg:border-border/60 lg:pl-8">
                  {/* Problem & Solution */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-surface-950/60 border border-border/50">
                      <span className="text-xs font-bold text-rose-400 block mb-1">
                        The Organizational Challenge:
                      </span>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        {sol.problem}
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-surface-950/60 border border-border/50">
                      <span className="text-xs font-bold text-emerald-400 block mb-1">
                        The ASTROPIC Architecture:
                      </span>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        {sol.solution}
                      </p>
                    </div>
                  </div>

                  {/* Benefits */}
                  <div>
                    <span className="text-xs font-bold text-white block mb-2">
                      Key Architectural Benefits:
                    </span>
                    <ul className="space-y-1.5">
                      {sol.benefits.map((b, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start space-x-2 text-xs text-slate-300"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-brand-400 mt-0.5 flex-shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Example Workflow */}
                  <div className="p-4 rounded-2xl bg-surface-950/80 border border-border/60">
                    <span className="text-xs font-mono font-bold text-accent-cyan block mb-1">
                      VERIFIED WORKFLOW PIPELINE:
                    </span>
                    <p className="text-xs font-mono text-slate-300 leading-relaxed">
                      {sol.exampleWorkflow}
                    </p>
                  </div>

                  {/* Integrations */}
                  <div className="text-xs text-muted-foreground">
                    <span className="font-semibold text-slate-400">Supported Integrations: </span>
                    <span>{sol.integrations}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
