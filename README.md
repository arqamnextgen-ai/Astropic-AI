# ASTROPIC AI (`Astropic-AI`)

**Intelligence. Engineered for Impact.**

ASTROPIC is an AI-first, multi-product technology platform and SaaS ecosystem building deterministic AI software, enterprise infrastructure, developer tools, and domain-grounded intelligence platforms.

---

## About ASTROPIC AI

**ASTROPIC** (*proposed parent brand: ASTROPIC AI — AI & Advanced Technology*) was created around a core engineering thesis: enterprise and academic AI systems must operate with **deterministic verification boundaries**, **strict tenant data isolation**, and **transparent technical disclosures**.

### Mission
To build intelligent, reliable, and scalable technology that empowers people, organizations, and enterprises to solve complex problems and achieve more.

### Vision
To become a globally recognized technology company building intelligent systems, transformative software, and next-generation digital platforms.

### Engineering Philosophy
1. **Determinism Over Luck** — Every AI-proposed modification or workflow is bounded by compiler contracts, AST parsing, and sandboxed verification rather than unverified probabilistic output.
2. **Tenant Data Sovereignty** — Customer and institutional records are isolated per organization tenant; customer IP and proprietary data are never used to train public foundation models.
3. **Total Transparency** — Platform modules clearly distinguish between live capabilities, preview modules, and planned roadmap items, without fabricated certifications or placeholder claims.

---

## Flagship Platforms & Ecosystem

Defined centrally in `src/config/brand.ts` and persisted in the Prisma database:

| Platform | Positioning | Status | Route |
|---|---|---|---|
| **ASTRA** | University Intelligence & Automation | Private Beta Access (`v0.8.4-beta`) | `/products/astra`, `/app/astra` |
| **AURIX** | Autonomous AI & Intelligent Execution | Developer Preview (`v0.6.1-preview`) | `/products/aurix`, `/app/aurix` |
| **Astropic AI Studio** | Generative Model Studio & Multimodal Workbench | Developer Beta (`v1.2.0-beta`) | `/products/ai-studio` |
| **Astropic Research Platform** | Scientific Discovery & Academic Knowledge Synthesis | Academic Preview (`v0.9.0-preview`) | `/products/research-platform` |
| **Astropic API Platform** | High-Throughput Intelligence Infrastructure & Gateway | Live Platform (`v2.4.0`) | `/products/api-platform` |
| **Astropic Quantum Research** | Quantum Algorithms & Hybrid Classical-Quantum Computing | Research Division (`v0.4.0-concept`) | `/products/quantum-research` |
| **Astropic Cloud** | AI-Native Sovereign Cloud Infrastructure & Compute Clusters | Enterprise Cloud (`v2.1.0-cloud`) | `/products/cloud` |

---

## Core Platform Capabilities

- **Public Ecosystem & Showcase (13+ Routes)**: Home (`/`), Product Catalogue (`/products`), Solutions (`/solutions`), AI & Technology (`/technology`), Enterprise (`/enterprise`), Developers (`/developers`), Pricing (`/pricing`), Research (`/research`), Newsroom (`/newsroom`), About Us (`/about`), Trust Center (`/trust`), Contact (`/contact`), and Launch & Updates (`/launch`).
- **Authentication & RBAC (`src/lib/auth.ts`)**: HMAC SHA-256 signed `HttpOnly` session cookies with timing-safe verification and `bcryptjs` password hashing (`USER`, `ADMIN`, `SYSTEM`).
- **Multi-Tenant Organization Portal (`/dashboard`, `/enterprise/portal`)**: Organization scoping, role-based membership (`OWNER`, `ADMIN`, `MEMBER`), and team invitations (`/api/organizations/invitations`).
- **Scoped API Key Management (`/api/keys`)**: Generates `ast_live_` / `ast_test_` keys while persisting only SHA-256 hashes in the database.
- **Administrative Operations Center (`/admin`)**: Restricted admin console for managing products, publishing launch announcements, reviewing contact inquiries, and approving early-access pilot applications.
- **Idempotent Billing Webhooks (`/api/billing/webhook`, `src/lib/billing.ts`)**: Timing-safe HMAC webhook verification and `BillingEvent` deduplication, with dual-currency pricing (USD / INR).
- **Rate Limiting & Validation (`src/lib/security.ts`)**: Token-bucket rate limiting and strict `zod` request validation across API endpoints.

---

## Tech Stack

- **Framework**: Next.js 15 (`App Router`), React 19, TypeScript 5.7
- **Styling & UI**: Tailwind CSS 3.4, Lucide React (`lucide-react`)
- **Database & ORM**: Prisma 6.4 (`prisma/schema.prisma`) — SQLite for zero-setup local development (`prisma/dev.db`), PostgreSQL-ready for production
- **Security & Validation**: `bcryptjs`, Node `crypto` (HMAC SHA-256, `timingSafeEqual`), `zod`
- **Tooling**: `tsx` for seeding and automated integration tests

---

## Project Structure

```text
├── prisma/
│   └── schema.prisma           # Multi-tenant database schema (Users, Orgs, Products, Keys, Billing, AuditLog)
├── src/
│   ├── app/                    # Next.js App Router pages and REST API route handlers
│   │   ├── about/              # Institutional charter, mission, vision, and engineering principles
│   │   ├── admin/              # Admin operations center
│   │   ├── api/                # Auth, keys, organizations, billing webhook, contact, early-access, admin APIs
│   │   ├── app/                # Dedicated product workspaces (/app/astra, /app/aurix)
│   │   ├── dashboard/          # Customer workspace dashboard
│   │   ├── enterprise/         # Enterprise overview & IAM portal
│   │   └── products/           # Flagship product landing pages & dynamic [slug] route
│   ├── components/             # UI components (Navbar, Footer, AmbientGlow, managers & forms)
│   ├── config/
│   │   └── brand.ts            # Central brand, product registry, navigation, and pricing tiers
│   ├── lib/                    # Auth, billing, Prisma client, security/rate-limiting, and seed helpers
│   └── scripts/
│       ├── run-seed.ts         # Database seeding script
│       └── run-tests.ts        # Automated 12-suite verification script
├── .env.example                # Environment variable template
├── .gitignore                  # Excludes .env, node_modules, .next, and local SQLite DB files
├── PROJECT_STATUS.md           # Detailed audit & architecture status report
└── package.json
```

---

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and set your local values (`.env` is gitignored and never committed to the repository):

```bash
cp .env.example .env
```

Key variables in `.env.example`:
- `DATABASE_URL` — Defaults to `"file:./dev.db"` (SQLite) for local dev; use a PostgreSQL connection string in production.
- `NEXT_PUBLIC_APP_URL` — Base URL of the application (e.g., `http://localhost:3000`).
- `SESSION_SECRET` — Secret used to sign session tokens (generate with `openssl rand -base64 32`).
- Optional integrations: `RESEND_API_KEY` / SMTP settings for outbound email, and `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` for live billing.

### 3. Push Database Schema & Seed Data

```bash
npx prisma generate
npx prisma db push
npx tsx src/scripts/run-seed.ts
```

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Testing & Production Build

Run the automated 12-suite integration test suite:

```bash
npm test
```

Run lint and production build:

```bash
npm run lint
npm run build
```

---

## Security & Legal Notice

- **Environment Isolation**: `.env` and local database files (`prisma/*.db`) are explicitly ignored in `.gitignore`.
- **Brand & Domain Notice**: `ASTROPIC AI` and placeholder domains configured in `src/config/brand.ts` are configurable pending final domain, trademark, and legal clearance.
