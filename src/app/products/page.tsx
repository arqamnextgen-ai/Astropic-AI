import React from "react";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeader } from "@/components/SectionHeader";
import { BRAND_CONFIG, ProductInfo } from "@/config/brand";
import { prisma } from "@/lib/prisma";
import { Layers, Sparkles, Filter, Info } from "lucide-react";

export const metadata = {
  title: "Products & Digital Ecosystem",
  description:
    "Data-driven product directory for ASTROPIC platforms including ASTRA (University Intelligence) and AURIX (Autonomous Software Engineering).",
};

export default async function ProductsPage() {
  // Query database for all active products
  let dbProducts: any[] = [];
  try {
    dbProducts = await prisma.product.findMany({
      orderBy: { createdAt: "asc" },
    });
  } catch (err) {
    console.error("Failed to fetch products from DB:", err);
  }

  // Format DB products into ProductInfo domain interface
  const displayProducts: ProductInfo[] = dbProducts.length > 0
    ? dbProducts.map((p) => {
        let highlights: string[] = [];
        let features: any[] = [];
        let metrics: any[] = [];
        try {
          if (p.highlights) highlights = JSON.parse(p.highlights);
          if (p.features) features = JSON.parse(p.features);
          if (p.metrics) metrics = JSON.parse(p.metrics);
        } catch {}

        return {
          id: p.slug,
          name: p.name,
          positioning:
            BRAND_CONFIG.products.find((cp) => cp.id === p.slug)?.positioning ||
            (p.category === "Higher Education & Campus Intelligence"
              ? "University Intelligence & Automation"
              : p.category === "Autonomous Engineering & DevTools"
              ? "Autonomous AI & Intelligent Execution"
              : p.category === "AI Studio & Applied Intelligence"
              ? "Generative Model Studio & Multimodal Workbench"
              : p.category === "Scientific Research & Labs"
              ? "Scientific Discovery & Academic Knowledge Synthesis"
              : p.category === "Quantum Computing & Advanced Research"
              ? "Quantum Algorithms & Hybrid Classical-Quantum Computing"
              : p.category === "Sovereign Cloud & High-Density Infrastructure"
              ? "AI-Native Sovereign Cloud Infrastructure & Compute Clusters"
              : "Enterprise AI & Advanced Technology"),
          tagline: p.tagline || "",
          shortDescription: p.shortDescription || "",
          longDescription: p.longDescription || "",
          category: p.category as any,
          status: p.status as any,
          statusBadge: p.statusBadge || "Beta Access",
          href: `/products/${p.slug}`,
          docsUrl: p.docsUrl || `/developers/docs/${p.slug}`,
          pricingUrl: p.pricingUrl || `/pricing?product=${p.slug}`,
          launchDate: p.launchDate || "TBA",
          version: p.version,
          highlights,
          features,
          architectureNotes: "",
          metrics,
        };
      })
    : BRAND_CONFIG.products;

  return (
    <div className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeader
        badge="Platform Ecosystem"
        title="Scalable Digital Platforms"
        subtitle="Designed from first principles to automate mission-critical workflows, govern high-volume knowledge, and accelerate engineering."
      />

      {/* Transparency Banner on Product Statuses */}
      <div className="mb-12 p-4 rounded-2xl bg-white border border-[#E2DED4] shadow-xs flex items-start space-x-3 text-xs text-slate-700">
        <Info className="w-4 h-4 text-oxford mt-0.5 flex-shrink-0" />
        <div className="leading-relaxed">
          <span className="font-serif font-bold text-oxford-900">Data-Driven Ecosystem Directory: </span>
          All {displayProducts.length} platforms below are persisted and managed directly via our database catalogue. New platforms can be registered via the administrative interface with dynamic page rendering.
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
        {displayProducts.map((product) => (
          <ProductCard key={product.id} product={product} featured />
        ))}
      </div>

      {/* Extensible Future Products Architecture Note */}
      <div className="p-8 lg:p-12 rounded-3xl bg-white border border-[#E2DED4] shadow-academic">
        <div className="max-w-3xl">
          <span className="text-xs font-mono uppercase text-academic-amber font-bold tracking-wider block mb-2">
            Ecosystem Roadmap
          </span>
          <h3 className="text-2xl font-serif font-bold text-oxford-900 mb-3">
            Adding Products to the ASTROPIC Ecosystem
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed mb-6 font-sans">
            ASTROPIC is architected as a modular multi-product enterprise platform. New AI agents, specialized industry tools, and APIs can be registered via our central configuration schema without requiring platform refactoring or re-indexing.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E2DED4]">
              <span className="text-xs font-serif font-bold text-oxford-900 block mb-1">01 / Unified IAM</span>
              <span className="text-xs text-slate-600">Scoped organization roles across all platforms</span>
            </div>
            <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E2DED4]">
              <span className="text-xs font-serif font-bold text-oxford-900 block mb-1">02 / Tenant Schema Isolation</span>
              <span className="text-xs text-slate-600">Zero data mixing between discrete customer databases</span>
            </div>
            <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E2DED4]">
              <span className="text-xs font-serif font-bold text-oxford-900 block mb-1">03 / Metered Billing Hooks</span>
              <span className="text-xs text-slate-600">Centralized subscription entitlements and usage logs</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
