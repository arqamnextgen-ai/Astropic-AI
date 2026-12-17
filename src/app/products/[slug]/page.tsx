import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SectionHeader } from "@/components/SectionHeader";
import { EarlyAccessForm } from "@/components/EarlyAccessForm";
import { prisma } from "@/lib/prisma";
import {
  Sparkles,
  Layers,
  CheckCircle2,
  Lock,
  ArrowRight,
  Terminal,
  Cpu,
} from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await prisma.product.findUnique({ where: { slug } });
  if (!product) return { title: "Product Not Found" };
  return {
    title: `${product.name} — ${product.tagline || product.category}`,
    description: product.shortDescription,
  };
}

export default async function DynamicProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await prisma.product.findUnique({
    where: { slug },
    include: { releaseNotes: true },
  });

  if (!product) {
    notFound();
  }

  let highlights: string[] = [];
  let features: any[] = [];
  let metrics: any[] = [];

  try {
    if (product.highlights) highlights = JSON.parse(product.highlights);
    if (product.features) features = JSON.parse(product.features);
    if (product.metrics) metrics = JSON.parse(product.metrics);
  } catch {}

  return (
    <div className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Dynamic Product Hero */}
      <div className="relative rounded-3xl surface-glass border border-border p-8 lg:p-16 mb-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-600/15 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-500/15 text-brand-300 border border-brand-500/30 text-xs font-mono uppercase mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{product.category}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight mb-6">
            {product.name}
          </h1>

          {product.tagline && (
            <p className="text-xl sm:text-2xl font-medium text-slate-200 mb-6 leading-relaxed">
              {product.tagline}
            </p>
          )}

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8">
            {product.longDescription || product.shortDescription}
          </p>

          {metrics.length > 0 && (
            <div className="grid grid-cols-3 gap-4 p-4 rounded-2xl bg-surface-950/80 border border-border/60 max-w-lg mb-8">
              {metrics.map((m: any, idx: number) => (
                <div key={idx} className="text-center">
                  <span className="block text-sm sm:text-base font-bold text-white font-mono">
                    {m.value}
                  </span>
                  <span className="block text-[11px] text-muted-foreground truncate">
                    {m.label}
                  </span>
                </div>
              ))}
            </div>
          )}

          <div className="flex flex-wrap gap-4">
            <a
              href="#early-access"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-brand-600 to-accent-indigo hover:from-brand-500 hover:to-accent-indigo text-white font-semibold text-sm shadow-lg shadow-brand-600/30 transition-all"
            >
              Request Access
            </a>
            {product.docsUrl && (
              <Link
                href={product.docsUrl}
                className="px-6 py-3 rounded-xl surface-glass border border-border hover:bg-surface-800 text-slate-200 font-medium text-sm transition-all"
              >
                Documentation
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Highlights & Features */}
      {features.length > 0 && (
        <div className="mb-24">
          <SectionHeader
            badge="Platform Capabilities"
            title={`Architecture of ${product.name}`}
            subtitle="Explore the operational modules powering this platform."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature: any, idx: number) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-surface-900/40 border border-border/70 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono font-semibold text-brand-400 uppercase">
                      Module 0{idx + 1}
                    </span>
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-surface-800 text-slate-300 border border-border">
                      {feature.status || "available"}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed mb-4">
                    {feature.description}
                  </p>
                </div>
                <div className="pt-3 border-t border-border/40 text-[11px] text-muted-foreground flex items-center space-x-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-brand-400" />
                  <span>Verified platform capability</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Release Notes */}
      {product.releaseNotes.length > 0 && (
        <div className="mb-24 p-8 rounded-3xl surface-glass border border-border">
          <h3 className="text-xl font-bold text-white mb-4">Release History</h3>
          <div className="space-y-4">
            {product.releaseNotes.map((rn) => (
              <div key={rn.id} className="p-4 rounded-2xl bg-surface-950/70 border border-border/50">
                <div className="flex items-center space-x-2 text-xs font-mono mb-1">
                  <span className="font-bold text-accent-cyan">{rn.version}</span>
                  <span className="text-slate-500">&bull;</span>
                  <span className="text-slate-300">{rn.title}</span>
                </div>
                <p className="text-xs text-slate-400">{rn.notes}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Early Access Form */}
      <div id="early-access" className="max-w-2xl mx-auto">
        <SectionHeader
          badge="Access"
          title={`Register for ${product.name}`}
          subtitle="Pilot onboarding for approved organizations."
        />
        <EarlyAccessForm defaultProduct={product.slug as any} />
      </div>
    </div>
  );
}
