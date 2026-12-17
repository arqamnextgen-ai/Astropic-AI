export interface ProductInfo {
  id: string;
  name: string;
  positioning: string;
  tagline: string;
  shortDescription: string;
  longDescription: string;
  category:
    | "Higher Education & Campus Intelligence"
    | "Autonomous Engineering & DevTools"
    | "Enterprise Systems"
    | "AI Studio & Applied Intelligence"
    | "Scientific Research & Labs"
    | "Quantum Computing & Advanced Research"
    | "Sovereign Cloud & High-Density Infrastructure"
    | string;
  status: "concept" | "in-development" | "private-beta" | "public-beta" | "available" | "deprecated";
  statusBadge: string;
  href: string;
  docsUrl: string;
  pricingUrl: string;
  launchDate: string;
  version: string;
  highlights: string[];
  features: {
    title: string;
    description: string;
    status: "live" | "preview" | "planned";
  }[];
  architectureNotes: string;
  metrics: { label: string; value: string }[];
}

export interface NavItem {
  name: string;
  href: string;
  badge?: string;
  children?: {
    name: string;
    description: string;
    href: string;
    badge?: string;
    icon?: string;
  }[];
}

export const BRAND_CONFIG = {
  company: {
    publicName: "ASTROPIC",
    parentName: "ASTROPIC AI",
    name: "ASTROPIC", // Public brand display
    legalName: "ASTROPIC AI (Proposed Entity, Subject to Clearance)",
    descriptor: "AI & Advanced Technology",
    legalNotice: "ASTROPIC AI is a proposed parent brand subject to final domain, trademark, and legal clearance.",
    tagline: "Intelligence. Engineered for Impact.",
    mission: "To build intelligent, reliable, and scalable technology that empowers people, organizations, and enterprises to solve complex problems and achieve more.",
    vision: "To become a globally recognized technology company building intelligent systems, transformative software, and next-generation digital platforms.",
    positioning: "ASTROPIC is an AI-first, multi-product technology company building AI-powered SaaS platforms, enterprise software, developer tools, and future digital products.",
    foundedYear: 2024,
    status: "AI-First Technology Company & Multi-Product SaaS Ecosystem",
    headquarters: "Bengaluru, India & San Francisco, CA (Configurable Global Footprint)",
    contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contact@placeholder-astropic.internal",
    pressEmail: process.env.NEXT_PUBLIC_PRESS_EMAIL || "press@placeholder-astropic.internal",
    securityEmail: process.env.NEXT_PUBLIC_SECURITY_EMAIL || "security@placeholder-astropic.internal",
    supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "support@placeholder-astropic.internal",
  },
  // Configurable placeholder domains & contact endpoints (not hardcoded to unverified URLs)
  domains: {
    baseUrl: process.env.NEXT_PUBLIC_APP_URL || "https://placeholder-astropic.internal",
    apiBaseUrl: process.env.NEXT_PUBLIC_API_URL || "https://api.placeholder-astropic.internal",
    authBaseUrl: process.env.NEXT_PUBLIC_AUTH_URL || "https://auth.placeholder-astropic.internal",
    isPlaceholder: true,
    disclaimer: "Domain configurations are placeholders pending final trademark, domain registration, and legal verification.",
  },
  contacts: {
    general: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contact@placeholder-astropic.internal",
    press: process.env.NEXT_PUBLIC_PRESS_EMAIL || "press@placeholder-astropic.internal",
    security: process.env.NEXT_PUBLIC_SECURITY_EMAIL || "security@placeholder-astropic.internal",
    support: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "support@placeholder-astropic.internal",
  },
  socials: {
    github: "https://github.com/placeholder-astropic",
    twitter: "https://x.com/placeholder_astropic",
    linkedin: "https://linkedin.com/company/placeholder-astropic",
  },
  // Centralized Product Registry
  products: [
    {
      id: "astra",
      name: "ASTRA",
      positioning: "University Intelligence & Automation",
      tagline: "Intelligence for Every Campus.",
      shortDescription: "An AI-powered university intelligence and automation platform.",
      longDescription: "ASTRA is an enterprise-grade university intelligence and automation platform engineered for higher education institutions. It unifies administrative communication, automates academic document verification, powers multi-modal student advisory desks, and provides verified institutional analytics while enforcing strict per-campus data isolation.",
      category: "Higher Education & Campus Intelligence",
      status: "in-development",
      statusBadge: "Private Beta Access",
      href: "/products/astra",
      docsUrl: "/developers/docs/astra",
      pricingUrl: "/pricing?product=astra",
      launchDate: "Q3 2026",
      version: "v0.8.4-beta",
      highlights: [
        "Zero-leakage campus tenant data isolation",
        "Multi-modal academic document processing",
        "Autonomous student advisory and administrative dispatch",
        "Role-based access control (Students, Faculty, Deans, Administrators)",
      ],
      features: [
        {
          title: "Intelligent Announcement Dispatch",
          description: "Cross-channel dissemination (email, SMS, campus portal) with natural language drafting and tone governance.",
          status: "live",
        },
        {
          title: "Multi-Modal Document Processing",
          description: "Extracts and verifies transcripts, syllabi, fee receipts, and academic petitions with human-in-the-loop review.",
          status: "live",
        },
        {
          title: "Autonomous Student Inquiries Desk",
          description: "Domain-grounded conversational AI answering institutional questions using campus knowledge bases.",
          status: "preview",
        },
        {
          title: "ERP & SIS Interoperability",
          description: "Connectors for Banner, Peoplesoft, Canvas, and custom institutional PostgreSQL data lakes.",
          status: "planned",
        },
        {
          title: "Institutional Intelligence Dashboard",
          description: "Executive dashboards detailing student query trends, workflow bottlenecks, and resolution latencies.",
          status: "live",
        },
        {
          title: "Granular Privacy & FERPA/DPDP Compliance",
          description: "Encrypted at rest with dedicated tenant database schemas and strict audit logging.",
          status: "preview",
        },
      ],
      architectureNotes: "Constructed with isolated tenant schemas, vector semantic embeddings scoped strictly per institutional domain, and an auditable event bus.",
      metrics: [
        { label: "Query Resolution Speedup", value: "85%" },
        { label: "Data Isolation Boundary", value: "Dedicated VPC/Tenant" },
        { label: "Role Presets", value: "Student / Faculty / Admin" },
      ],
    },
    {
      id: "aurix",
      name: "AURIX",
      positioning: "Autonomous AI & Intelligent Execution",
      tagline: "From Goals to Execution.",
      shortDescription: "An AI-powered platform focused on task planning, codebase analysis, software engineering assistance, and controlled task execution.",
      longDescription: "AURIX is an autonomous AI and intelligent execution platform engineered for modern software engineering teams. It decomposes complex technical goals into verifiable task trees, performs AST-level multi-repository analysis, assists engineers with refactoring, and executes validated changes inside permission-gated verification sandboxes.",
      category: "Autonomous Engineering & DevTools",
      status: "in-development",
      statusBadge: "Developer Preview",
      href: "/products/aurix",
      docsUrl: "/developers/docs/aurix",
      pricingUrl: "/pricing?product=aurix",
      launchDate: "Q4 2026",
      version: "v0.6.1-preview",
      highlights: [
        "AST-aware repository knowledge graphs",
        "Dynamic task tree decomposition & verification",
        "Permission-gated execution sandbox",
        "Deterministic regression prevention loop",
      ],
      features: [
        {
          title: "Deep Codebase Knowledge Graphing",
          description: "Indexes symbols, call graphs, type contracts, and dependency trees across polyglot repositories.",
          status: "live",
        },
        {
          title: "Hierarchical Task Decomposition",
          description: "Breaks broad engineering goals into atomic, verifiable steps before proposing file edits.",
          status: "live",
        },
        {
          title: "Sandboxed Execution & Automated Verification",
          description: "Validates every modification through local test suites and linters before developer hand-off.",
          status: "preview",
        },
        {
          title: "Vulnerability & Debt Remediation",
          description: "Scans for known CVEs, outdated patterns, and typing gaps, generating precise patch diffs.",
          status: "preview",
        },
        {
          title: "CLI & IDE Extension Bridge",
          description: "Connects with VS Code, JetBrains, and terminal workflows via a high-performance local daemon.",
          status: "planned",
        },
        {
          title: "Scoped Human-in-the-Loop Safeguards",
          description: "Enforces strict authorization boundaries: read-only analysis, dry-run diffs, or signed branch pushes.",
          status: "live",
        },
      ],
      architectureNotes: "Built using tree-sitter AST parsers, embedded semantic indexers, and isolated execution containers with verifiable cryptographic diff signing.",
      metrics: [
        { label: "AST Parsing Speed", value: "< 250ms/10k LOC" },
        { label: "Execution Safeguard", value: "Zero Unverified Mutations" },
        { label: "Language Support", value: "TS / Python / Go / Rust / Java" },
      ],
    },
    {
      id: "ai-studio",
      name: "Astropic AI Studio",
      positioning: "Generative Model Studio & Multimodal Workbench",
      tagline: "From Prompt to Production-Grade Model Orchestration.",
      shortDescription: "A collaborative developer studio and visual workbench for fine-tuning, evaluating, prompt engineering, and deploying custom frontier AI models.",
      longDescription: "Astropic AI Studio is an enterprise-grade visual environment and orchestration workbench built for AI practitioners, researchers, and product teams. It enables rapid prompt prototyping, multimodal dataset curation, parameter-efficient fine-tuning (LoRA, QLoRA), automated red-teaming, and zero-downtime model serving across private cloud and on-premise infrastructure.",
      category: "AI Studio & Applied Intelligence",
      status: "in-development",
      statusBadge: "Developer Beta",
      href: "/products/ai-studio",
      docsUrl: "/developers/docs/ai-studio",
      pricingUrl: "/pricing?product=ai-studio",
      launchDate: "Q1 2027",
      version: "v1.2.0-beta",
      highlights: [
        "Multi-model prompt playground with automated latency and cost benchmarking",
        "Parameter-efficient fine-tuning (PEFT/LoRA) with synthetic data synthesis",
        "Built-in alignment, bias screening, and automated red-teaming harnesses",
        "Zero-downtime containerized model endpoint deployment (vLLM, TensorRT)",
      ],
      features: [
        {
          title: "Multi-Model Playground",
          description: "Side-by-side prompt engineering, token latency analysis, and cost comparisons across frontier models.",
          status: "live",
        },
        {
          title: "Synthetic Data & Alignment Harness",
          description: "Generate domain-tailored training pairs with automated preference filtering and constitutional AI rules.",
          status: "live",
        },
        {
          title: "Fine-Tuning & Weight Distillation",
          description: "Run custom PEFT/LoRA pipelines on private cluster infrastructure with zero customer data leakage.",
          status: "preview",
        },
        {
          title: "Automated Red-Teaming & Guardrails",
          description: "Continuous safety screening against prompt injection, hallucination, and confidential data extraction.",
          status: "live",
        },
        {
          title: "One-Click Serving Registry",
          description: "Serve models via OpenAI-compatible endpoints with dynamic load-balancing and auto-scaling.",
          status: "preview",
        },
        {
          title: "Collaborative Team Workspaces",
          description: "Role-based permissions, experiment tracking, and synchronized team prompt repositories.",
          status: "live",
        },
      ],
      architectureNotes: "Built with Kubernetes-native model serving orchestration, TensorRT-LLM acceleration, and isolated LoRA adapter caches.",
      metrics: [
        { label: "Inference Latency", value: "< 18ms TTFT" },
        { label: "Fine-Tuning Efficiency", value: "4x Speedup" },
        { label: "Red-Team Recall", value: "99.94%" },
      ],
    },
    {
      id: "research-platform",
      name: "Astropic Research Platform",
      positioning: "Scientific Discovery & Academic Knowledge Synthesis",
      tagline: "Accelerating Scientific Discovery Through Automated Intelligence.",
      shortDescription: "A comprehensive academic research workbench integrating hypothesis generation, automated literature synthesis across millions of papers, and reproducible computational workflows.",
      longDescription: "Astropic Research Platform is designed for world-class universities, national laboratories, and corporate R&D divisions. By unifying large-scale citation graphs, semantic literature retrieval, autonomous experiment planning, and verifiable data provenance, the platform shortens the lifecycle from scientific hypothesis to peer-reviewed publication.",
      category: "Scientific Research & Labs",
      status: "in-development",
      statusBadge: "Academic Preview",
      href: "/products/research-platform",
      docsUrl: "/developers/docs/research-platform",
      pricingUrl: "/pricing?product=research-platform",
      launchDate: "Q2 2027",
      version: "v0.9.0-preview",
      highlights: [
        "Automated citation graph mapping across 200M+ peer-reviewed papers",
        "Verifiable hypothesis formulation & automated literature meta-analysis",
        "Reproducible computational notebooks with provenance tracking",
        "Institutional peer-review collaboration & grant proposal synthesis",
      ],
      features: [
        {
          title: "Deep Academic Graph Engine",
          description: "Semantic vector search over arXiv, PubMed, IEEE, and proprietary university preprint repositories.",
          status: "live",
        },
        {
          title: "Autonomous Literature Synthesis",
          description: "Generates structured state-of-the-art literature reviews with exact DOI citations and evidence matrices.",
          status: "live",
        },
        {
          title: "Experiment Protocol Decomposer",
          description: "Decomposes scientific goals into reproducible computational protocols and code execution chains.",
          status: "preview",
        },
        {
          title: "Cryptographic Data Provenance",
          description: "Logs raw research artifacts and seeds to ensure fully reproducible and verifiable science.",
          status: "live",
        },
        {
          title: "Peer-Review Simulation",
          description: "Automated critique for statistical power, methodology flaws, and citation coverage gaps.",
          status: "preview",
        },
        {
          title: "Grant & Proposal Drafting",
          description: "Transforms preliminary research findings into rigorous, submission-ready grant proposals.",
          status: "planned",
        },
      ],
      architectureNotes: "Built upon distributed semantic citation graphs, verified DOI resolvers, and sandboxed computational kernels.",
      metrics: [
        { label: "Paper Index Coverage", value: "220M+ Publications" },
        { label: "Literature Review Latency", value: "Hours vs Weeks" },
        { label: "Citation Accuracy", value: "100% Grounded DOIs" },
      ],
    },
    {
      id: "api-platform",
      name: "Astropic API Platform",
      positioning: "High-Throughput Intelligence Infrastructure & Developer Gateway",
      tagline: "Enterprise Intelligence. One Unified API Gateway.",
      shortDescription: "A high-throughput, low-latency API gateway delivering unified inference, embedding generation, semantic retrieval, and agent execution across global edge nodes.",
      longDescription: "The Astropic API Platform delivers the robust developer backbone for integrating ASTROPIC intelligence into enterprise software. Featuring sub-millisecond edge routing, granular rate-limiting, cryptographically verifiable audit logs, and polyglot SDKs (TypeScript, Python, Go, Rust), it provides 99.99% SLA uptime for mission-critical production applications.",
      category: "Enterprise Systems",
      status: "available",
      statusBadge: "Live Platform",
      href: "/products/api-platform",
      docsUrl: "/developers/docs/api-platform",
      pricingUrl: "/pricing?product=api-platform",
      launchDate: "Q4 2026",
      version: "v2.4.0",
      highlights: [
        "Global Anycast edge routing with sub-millisecond gateway overhead",
        "Streaming SSE & WebSockets with native token cancellation",
        "Scoped cryptographic API keys with per-endpoint token quotas",
        "Real-time observability, distributed tracing, and automated failover",
      ],
      features: [
        {
          title: "Unified Inference Endpoint",
          description: "Single OpenAI-compatible endpoint with automatic model fallback and semantic caching.",
          status: "live",
        },
        {
          title: "Dense & Sparse Vector Embeddings",
          description: "Sub-10ms high-dimensional vector generation for enterprise RAG and semantic search.",
          status: "live",
        },
        {
          title: "Function Calling & Agentic Hooks",
          description: "Native JSON Schema validation with stateful multi-turn execution loops.",
          status: "live",
        },
        {
          title: "Scoped Keys & Tiered Quotas",
          description: "Issue fine-grained access tokens with automated rate-limiting and cost budgets.",
          status: "live",
        },
        {
          title: "Comprehensive Polyglot SDKs",
          description: "Official type-safe libraries for TypeScript, Python, Go, Java, and Rust.",
          status: "live",
        },
        {
          title: "Enterprise VPC & Private Link",
          description: "Route inference traffic entirely within AWS VPC, GCP Interconnect, or Azure ExpressRoute.",
          status: "preview",
        },
      ],
      architectureNotes: "Architected on Anycast Cloudflare/Envoy edges with distributed Redis token buckets and multi-region fallback.",
      metrics: [
        { label: "Edge Gateway P99", value: "< 2.4ms" },
        { label: "Availability SLA", value: "99.99% Uptime" },
        { label: "Global PoPs", value: "38 Edge Locations" },
      ],
    },
    {
      id: "quantum-research",
      name: "Astropic Quantum Research",
      positioning: "Quantum Algorithms & Hybrid Classical-Quantum Computing",
      tagline: "Pioneering the Quantum Frontier with Intelligent Synthesis.",
      shortDescription: "A hybrid classical-quantum research platform and simulator exploring error-mitigated quantum algorithms, tensor network contractions, and quantum machine learning.",
      longDescription: "Astropic Quantum Research represents our foundational inquiry into post-classical computation. By combining deep neural networks with quantum circuit optimization, Hamiltonian simulation, and tensor network contraction algorithms, this platform bridges NISQ devices with fault-tolerant quantum algorithms for materials discovery, cryptography, and complex optimization.",
      category: "Quantum Computing & Advanced Research",
      status: "concept",
      statusBadge: "Research Division",
      href: "/products/quantum-research",
      docsUrl: "/developers/docs/quantum-research",
      pricingUrl: "/pricing?product=quantum-research",
      launchDate: "Q3 2027",
      version: "v0.4.0-concept",
      highlights: [
        "Tensor-network quantum circuit simulation up to 100+ qubits",
        "Hybrid Variational Quantum Eigensolver (VQE) optimization pipelines",
        "Post-quantum cryptographic resistance analysis & lattice-based simulations",
        "Hardware-agnostic transpilation (Superconducting, Trapped-Ion, Photonic)",
      ],
      features: [
        {
          title: "State Vector & MPS Simulator",
          description: "GPU-accelerated tensor contraction engine for complex quantum circuits and noisy simulations.",
          status: "preview",
        },
        {
          title: "Quantum Machine Learning (QML)",
          description: "Parameterized quantum circuits integrated with PyTorch and JAX backpropagation.",
          status: "preview",
        },
        {
          title: "Circuit Optimization & Transpiler",
          description: "Reduces gate depth and CNOT counts tailored to specific quantum hardware topologies.",
          status: "live",
        },
        {
          title: "Hamiltonian & Chemistry Simulation",
          description: "Molecular energy surface estimation for drug and novel battery material discovery.",
          status: "planned",
        },
        {
          title: "Error Mitigation Protocols",
          description: "Zero-noise extrapolation (ZNE) and probabilistic error cancellation (PEC) modules.",
          status: "preview",
        },
        {
          title: "Post-Quantum Security Benchmarks",
          description: "Mathematical verification of key exchange schemes against Shor's algorithm.",
          status: "live",
        },
      ],
      architectureNotes: "Built with cuQuantum GPU acceleration, Matrix Product States (MPS) tensor contractions, and OpenQASM 3.0 compilation.",
      metrics: [
        { label: "Simulated Qubit Depth", value: "120 Qubits (MPS)" },
        { label: "Gate Optimization", value: "35% Gate Reduction" },
        { label: "Hardware Targets", value: "Rigetti / IBM / Classical GPU" },
      ],
    },
    {
      id: "cloud",
      name: "Astropic Cloud",
      positioning: "AI-Native Sovereign Cloud Infrastructure & Compute Clusters",
      tagline: "Dedicated AI Compute. Sovereign, Scalable, and Sustainable.",
      shortDescription: "A sovereign, high-density GPU and TPU cloud platform optimized for distributed model training, low-latency inference, and enterprise data isolation with zero data egress fees.",
      longDescription: "Astropic Cloud provides sovereign, high-performance computing infrastructure engineered specifically for frontier AI workloads. Offering bare-metal NVIDIA H100/H200 and custom accelerator clusters with 3.2 Tbps InfiniBand fabrics, confidential compute enclaves, automated Kubernetes orchestration, and carbon-intelligent power scheduling, Astropic Cloud ensures enterprises maintain complete architectural data sovereignty and cost predictability.",
      category: "Sovereign Cloud & High-Density Infrastructure",
      status: "in-development",
      statusBadge: "Enterprise Cloud",
      href: "/products/cloud",
      docsUrl: "/developers/docs/cloud",
      pricingUrl: "/pricing?product=cloud",
      launchDate: "Q1 2027",
      version: "v2.1.0-cloud",
      highlights: [
        "Bare-metal NVIDIA H100/H200 SXM5 & B200 GPU instances with 3.2 Tbps InfiniBand",
        "Hardware-level Confidential Computing (AMD SEV-SNP & NVIDIA Hopper CC)",
        "Zero data egress fees & predictable fixed-capacity multi-year reserve pricing",
        "Kubernetes & Slurm native orchestrator with automated checkpoint fault recovery",
      ],
      features: [
        {
          title: "High-Density GPU Clusters",
          description: "Instant provisioning of 8x to 512x GPU bare-metal nodes with ultra-fast NVLink and RDMA fabrics.",
          status: "live",
        },
        {
          title: "Sovereign Data Enclaves",
          description: "Hardware memory-encrypted confidential computing guaranteeing zero host or provider access.",
          status: "live",
        },
        {
          title: "Slurm & Kubernetes Native",
          description: "Seamless batch job scheduling with pre-configured PyTorch, JAX, and DeepSpeed images.",
          status: "live",
        },
        {
          title: "High-IOPS Distributed Filesystem",
          description: "NVMe-over-Fabrics shared storage delivering 20M+ IOPS for petabyte-scale training sets.",
          status: "preview",
        },
        {
          title: "Zero Egress Pricing Model",
          description: "Predictable flat-rate billing without predatory bandwidth transfer penalties.",
          status: "live",
        },
        {
          title: "Carbon-Intelligent Scheduler",
          description: "Automatically routes non-urgent training jobs to data center zones with surplus green energy.",
          status: "preview",
        },
      ],
      architectureNotes: "Constructed on Tier IV certified data centers with non-blocking Quantum-2 InfiniBand spine-leaf topologies and liquid-cooled racks.",
      metrics: [
        { label: "Interconnect Bandwidth", value: "3.2 Tbps InfiniBand" },
        { label: "Cluster Efficiency", value: "99.2% Scaling Efficiency" },
        { label: "Data Egress Fee", value: "$0.00 / GB" },
      ],
    },
  ] as ProductInfo[],
  navigation: [
    {
      name: "Products",
      href: "/products",
      children: [
        {
          name: "ASTRA",
          description: "University Intelligence & Automation",
          href: "/products/astra",
          badge: "Private Beta",
        },
        {
          name: "AURIX",
          description: "Autonomous AI & Intelligent Execution",
          href: "/products/aurix",
          badge: "Dev Preview",
        },
        {
          name: "Astropic AI Studio",
          description: "Generative Model Studio & Multimodal Workbench",
          href: "/products/ai-studio",
          badge: "Dev Beta",
        },
        {
          name: "Astropic Research Platform",
          description: "Scientific Discovery & Academic Knowledge Synthesis",
          href: "/products/research-platform",
          badge: "Preview",
        },
        {
          name: "Astropic API Platform",
          description: "High-Throughput Intelligence Infrastructure & Gateway",
          href: "/products/api-platform",
          badge: "Live",
        },
        {
          name: "Astropic Quantum Research",
          description: "Quantum Algorithms & Hybrid Classical-Quantum Computing",
          href: "/products/quantum-research",
          badge: "Research",
        },
        {
          name: "Astropic Cloud",
          description: "AI-Native Sovereign Cloud & GPU Compute Clusters",
          href: "/products/cloud",
          badge: "Enterprise",
        },
        {
          name: "Product Catalogue",
          description: "Explore our full data-driven roadmap and ecosystem",
          href: "/products",
        },
      ],
    },
    {
      name: "Solutions",
      href: "/solutions",
      children: [
        {
          name: "Higher Education",
          description: "Campus automation, student advising, and academic analytics",
          href: "/solutions#education",
        },
        {
          name: "Enterprise Automation",
          description: "Complex workflow orchestration and mission-critical reliability",
          href: "/solutions#enterprise",
        },
        {
          name: "Software Engineering",
          description: "Autonomous refactoring, codebase graph analysis, and QA",
          href: "/solutions#software-development",
        },
        {
          name: "AI Productivity",
          description: "Knowledge worker leverage and document synthesis",
          href: "/solutions#ai-productivity",
        },
        {
          name: "Research & Labs",
          description: "Hypothesis testing, experiment tracking, and synthesis",
          href: "/solutions#research",
        },
        {
          name: "Business Operations",
          description: "Cross-system orchestration and ERP intelligence",
          href: "/solutions#business-operations",
        },
      ],
    },
    {
      name: "AI & Technology",
      href: "/technology",
    },
    {
      name: "Enterprise",
      href: "/enterprise",
    },
    {
      name: "Developers",
      href: "/developers",
    },
    {
      name: "Research",
      href: "/research",
    },
    {
      name: "Launch & Updates",
      href: "/launch",
      badge: "v2026.1",
    },
    {
      name: "Pricing",
      href: "/pricing",
    },
  ],
  pricingTiers: [
    {
      id: "starter",
      name: "Starter",
      description: "For individual developers, academic researchers, and exploratory evaluation.",
      monthlyPriceUSD: 0,
      annualPriceUSD: 0,
      monthlyPriceINR: 0,
      annualPriceINR: 0,
      badge: "Free Tier",
      features: [
        "Community forum & docs access",
        "AURIX: 1 repository index (up to 25k LOC)",
        "ASTRA: Sandbox demonstration environment",
        "API Rate Limit: 60 req/min",
        "Standard execution latency",
        "Public roadmap voting",
      ],
      cta: "Get Started Free",
      href: "/auth/register",
      popular: false,
    },
    {
      id: "pro",
      name: "Developer Pro",
      description: "For senior engineers and power users building and maintaining serious software.",
      monthlyPriceUSD: 29,
      annualPriceUSD: 24,
      monthlyPriceINR: 2399,
      annualPriceINR: 1999,
      badge: "Most Popular",
      features: [
        "Everything in Starter, plus:",
        "AURIX: Up to 10 active repos (up to 250k LOC each)",
        "Automated regression verification runner",
        "Personal scoped API keys (500 req/min)",
        "Priority task decomposition queue",
        "Direct email developer support",
      ],
      cta: "Start 14-Day Pro Trial",
      href: "/auth/register?plan=pro",
      popular: true,
    },
    {
      id: "business",
      name: "Campus & Team",
      description: "For academic departments, universities, and high-velocity engineering teams.",
      monthlyPriceUSD: 199,
      annualPriceUSD: 169,
      monthlyPriceINR: 16499,
      annualPriceINR: 13999,
      badge: "Teams",
      features: [
        "Everything in Pro, plus:",
        "ASTRA: Full university announcement & doc processing suite",
        "Role-based access (Faculty, Student, Admin roles)",
        "Dedicated organization tenant with schema isolation",
        "Team seat management & shared audit logs",
        "API access with custom webhook triggers",
        "4-hour SLA support",
      ],
      cta: "Deploy for Team",
      href: "/contact?type=business",
      popular: false,
    },
    {
      id: "enterprise",
      name: "Enterprise Custom",
      description: "For premier global universities, multi-campus systems, and large enterprises.",
      customPricing: true,
      priceLabel: "Custom Contract",
      badge: "Enterprise",
      features: [
        "Everything in Business, plus:",
        "Custom on-premise or dedicated VPC deployment",
        "SSO / SAML 2.0 / Okta / Azure AD integration",
        "ERP / SIS direct data connectors (Banner, Peoplesoft)",
        "Custom SLA (99.95% uptime commitment)",
        "Dedicated security review & custom DPA",
        "24/7 dedicated solutions engineering team",
      ],
      cta: "Schedule Enterprise Briefing",
      href: "/enterprise#contact",
      popular: false,
    },
  ],
};
