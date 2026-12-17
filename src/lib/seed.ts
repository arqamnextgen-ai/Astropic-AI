import { prisma } from "./prisma";
import { hashPassword } from "./auth";
import { BRAND_CONFIG } from "../config/brand";

export async function ensureDatabaseSeeded() {
  try {
    // 1. Seed or Update Rich Products Catalogue
    for (const prod of BRAND_CONFIG.products) {
      await prisma.product.upsert({
        where: { slug: prod.id },
        update: {
          name: prod.name,
          tagline: prod.tagline,
          shortDescription: prod.shortDescription,
          longDescription: prod.longDescription,
          category: prod.category,
          status: prod.status,
          statusBadge: prod.statusBadge,
          version: prod.version,
          docsUrl: prod.docsUrl,
          pricingUrl: prod.pricingUrl,
          launchDate: prod.launchDate,
          highlights: JSON.stringify(prod.highlights),
          features: JSON.stringify(prod.features),
          metrics: JSON.stringify(prod.metrics),
        },
        create: {
          slug: prod.id,
          name: prod.name,
          tagline: prod.tagline,
          shortDescription: prod.shortDescription,
          longDescription: prod.longDescription,
          category: prod.category,
          status: prod.status,
          statusBadge: prod.statusBadge,
          version: prod.version,
          docsUrl: prod.docsUrl,
          pricingUrl: prod.pricingUrl,
          launchDate: prod.launchDate,
          highlights: JSON.stringify(prod.highlights),
          features: JSON.stringify(prod.features),
          metrics: JSON.stringify(prod.metrics),
        },
      });
    }

    const allProducts = await prisma.product.findMany();
    const productMap = new Map(allProducts.map((p) => [p.slug, p]));

    // 2. Seed Release Notes for Products missing them
    for (const prod of allProducts) {
      const existingNotes = await prisma.releaseNote.count({ where: { productId: prod.id } });
      if (existingNotes === 0) {
        let noteTitle = "Initial Platform Release";
        let noteDesc = prod.shortDescription || "Initial preview release of platform architecture.";
        if (prod.slug === "astra") {
          noteTitle = "Private Beta Pilot Release";
          noteDesc = "Multi-channel announcement dispatch, OCR transcript extraction, and campus tenant isolation.";
        } else if (prod.slug === "aurix") {
          noteTitle = "Developer Preview";
          noteDesc = "Tree-sitter AST repository indexer, dynamic task decomposition trees, and sandboxed test execution.";
        } else if (prod.slug === "ai-studio") {
          noteTitle = "Developer Beta Architecture";
          noteDesc = "Prompt playground, QLoRA fine-tuning harnesses, and automated red-teaming guardrails.";
        } else if (prod.slug === "research-platform") {
          noteTitle = "Academic Preview Intake";
          noteDesc = "Deep citation graph engine across 220M+ papers, hypothesis decomposition, and reproducible kernels.";
        } else if (prod.slug === "api-platform") {
          noteTitle = "Production Gateway v2.4";
          noteDesc = "Sub-2.4ms Anycast edge routing, streaming SSE inference, and polyglot SDK bindings.";
        } else if (prod.slug === "quantum-research") {
          noteTitle = "Foundational Division Preview";
          noteDesc = "120-qubit MPS simulator, hybrid VQE optimization, and post-quantum cryptographic benchmarks.";
        } else if (prod.slug === "cloud") {
          noteTitle = "Sovereign Cloud Launch";
          noteDesc = "Bare-metal H100 clusters, 3.2 Tbps Quantum-2 InfiniBand, and zero-egress pricing.";
        }

        await prisma.releaseNote.create({
          data: {
            productId: prod.id,
            version: prod.version,
            title: noteTitle,
            notes: noteDesc,
          },
        });
      }
    }

    // 3. Seed Default Admin User & Org if empty
    const userCount = await prisma.user.count();
    let org = await prisma.organization.findFirst({ where: { slug: "astropic-hq" } });

    if (userCount === 0) {
      const passwordHash = await hashPassword("Admin@Astropic2026!");
      const adminUser = await prisma.user.create({
        data: {
          name: "System Administrator",
          email: "admin@astropic.ai",
          passwordHash,
          role: "ADMIN",
        },
      });

      if (!org) {
        org = await prisma.organization.create({
          data: {
            name: "ASTROPIC Global Operations",
            slug: "astropic-hq",
            plan: "enterprise",
          },
        });
      }

      await prisma.organizationMembership.create({
        data: {
          userId: adminUser.id,
          organizationId: org.id,
          role: "OWNER",
        },
      });
    }

    // Ensure all products are entitled to the main org if it exists
    if (org) {
      for (const prod of allProducts) {
        await prisma.productEntitlement.upsert({
          where: {
            organizationId_productId: {
              organizationId: org.id,
              productId: prod.id,
            },
          },
          update: { status: "active" },
          create: {
            organizationId: org.id,
            productId: prod.id,
            status: "active",
          },
        });
      }
    }

    // 4. Seed Launch Announcements if empty
    const announcementCount = await prisma.launchAnnouncement.count();
    if (announcementCount === 0) {
      await prisma.launchAnnouncement.createMany({
        data: [
          {
            productId: aurix?.id,
            title: "Announcing ASTROPIC and Developer Preview of AURIX v0.6.1",
            slug: "announcing-astropic-and-aurix-preview",
            version: "v0.6.1-preview",
            summary: "Introducing ASTROPIC's autonomous software engineering platform with AST codebase knowledge graphs and verified task decomposition.",
            content: "AURIX decomposes complex engineering tasks into atomic, deterministic steps, parses multi-repo ASTs, and executes sandboxed diffs with human-in-the-loop review.",
            releaseType: "preview",
            status: "published",
          },
          {
            productId: astra?.id,
            title: "ASTRA Campus Intelligence v0.8.4 Private Beta Enters University Pilots",
            slug: "astra-campus-intelligence-private-beta",
            version: "v0.8.4-beta",
            summary: "ASTRA expands to selected higher education institutions for autonomous announcement orchestration, transcript verification, and student inquiry handling.",
            content: "Featuring isolated campus schemas, role-based governance for deans, faculty, and students, and ERP connector pilots.",
            releaseType: "beta",
            status: "published",
          },
          {
            title: "Security Advisory & Trust Architecture Whitepaper Published",
            slug: "security-architecture-whitepaper-published",
            version: "v2026.1-sec",
            summary: "Comprehensive breakdown of our tenant isolation guarantees, scoped API key hashing, and vulnerability disclosure policies.",
            content: "Detailed documentation of how ASTROPIC prevents data contamination across universities and enterprises through cryptographic isolation and strict audit logging.",
            releaseType: "security",
            status: "published",
          },
        ],
      });
    }
  } catch (err) {
    console.error("Database seed check encountered error:", err);
  }
}
