import React from "react";
import Link from "next/link";
import { SectionHeader } from "@/components/SectionHeader";
import { BRAND_CONFIG } from "@/config/brand";
import { EarlyAccessForm } from "@/components/EarlyAccessForm";
import {
  Cloud,
  Server,
  Zap,
  ShieldCheck,
  CheckCircle2,
  HardDrive,
  Cpu,
  Layers,
  ArrowRight,
  Activity,
  Lock,
} from "lucide-react";

export const metadata = {
  title: "Astropic Cloud — AI-Native Sovereign Cloud Infrastructure & Compute Clusters",
  description:
    "A sovereign, high-density GPU and TPU cloud platform optimized for distributed model training, low-latency inference, and enterprise data isolation with zero data egress fees.",
};

export default function CloudProductPage() {
  const cloud = BRAND_CONFIG.products.find((p) => p.id === "cloud")!;

  return (
    <div className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-parchment-pattern">
      {/* Product Hero */}
      <div className="relative rounded-3xl bg-white border border-[#E2DED4] p-8 lg:p-16 mb-20 overflow-hidden shadow-academic">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-100/50 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-3xl relative z-10">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-cyan-50 text-cyan-900 border border-cyan-200 text-xs font-mono uppercase font-semibold mb-6 shadow-xs">
            <Cloud className="w-3.5 h-3.5 text-cyan-800" />
            <span>{cloud.positioning}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold text-oxford-900 tracking-tight mb-4 font-serif">
            Astropic Cloud
          </h1>

          <p className="text-xl sm:text-2xl font-serif italic text-oxford-800 mb-6 leading-relaxed font-medium">
            &ldquo;{cloud.tagline}&rdquo;
          </p>

          <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-8 font-sans">
            {cloud.longDescription}
          </p>

          {/* Metrics Plaque */}
          <div className="grid grid-cols-3 gap-4 p-4 rounded-2xl bg-[#FAF9F6] border border-[#E2DED4] max-w-lg mb-8 shadow-xs">
            {cloud.metrics.map((m, idx) => (
              <div key={idx} className="text-center">
                <span className="block text-sm sm:text-base font-bold text-oxford-900 font-mono">
                  {m.value}
                </span>
                <span className="block text-[11px] text-slate-500 font-medium truncate">
                  {m.label}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-4">
            <a
              href="#preview"
              className="px-6 py-3.5 rounded-xl bg-oxford hover:bg-oxford-800 text-white font-serif font-bold text-sm shadow-sm border border-[#C5A880]/50 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              Reserve GPU Cluster Capacity
            </a>
            <Link
              href="/developers/docs/cloud"
              className="px-6 py-3.5 rounded-xl bg-white hover:bg-[#FAF7F2] text-oxford-900 font-sans font-semibold text-sm border border-[#E2DED4] shadow-xs transition-all hover:border-[#C5A880]"
            >
              Bare-Metal & InfiniBand Specs
            </Link>
          </div>
        </div>
      </div>

      {/* Interactive Cluster & Slurm Telemetry Workbench */}
      <div id="cluster-preview" className="mb-24 p-6 sm:p-8 rounded-3xl bg-white border border-[#E2DED4] shadow-academic">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#E2DED4] mb-6 gap-3">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-rose-500/80" />
            <div className="w-3 h-3 rounded-full bg-amber-500/80" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
            <span className="text-xs font-mono text-slate-700 ml-2 font-semibold">
              astropic-cloud :: cluster-mgmt #h100-pod-eu-nord01
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-50 text-cyan-900 border border-cyan-200 font-semibold">
              3.2 TBPS INFINIBAND RDMA
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold">
              CONFIDENTIAL ENCLAVE ACTIVE
            </span>
          </div>
        </div>

        {/* Cluster Telemetry Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Node Status & Fabric Topology */}
          <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E2DED4] space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase font-bold text-oxford-900 flex items-center space-x-1.5">
                <Server className="w-3.5 h-3.5 text-cyan-800" />
                <span>Node Cluster Topology</span>
              </span>
              <span className="text-[10px] font-mono text-emerald-800 font-semibold">ONLINE (64 NODES)</span>
            </div>

            <div className="space-y-2 text-xs font-mono">
              <div className="p-2.5 rounded-lg bg-white border border-[#E2DED4]">
                <div className="flex justify-between text-[10px] text-slate-500 mb-1">
                  <span>INSTANCE TYPE</span>
                  <span className="text-cyan-800 font-bold">baremetal.h100.8sxm5</span>
                </div>
                <span className="font-bold text-oxford-900 text-xs">8x NVIDIA H100 80GB SXM5</span>
              </div>

              <div className="p-2.5 rounded-lg bg-white border border-[#E2DED4]">
                <div className="flex justify-between text-[10px] text-slate-500 mb-1">
                  <span>MEMORY & ENCLAVE</span>
                  <span className="text-emerald-700 font-bold">AMD SEV-SNP ON</span>
                </div>
                <span className="font-bold text-oxford-900 text-xs">2.0 TB DDR5-4800 ECC (Encrypted)</span>
              </div>

              <div className="p-2.5 rounded-lg bg-white border border-[#E2DED4]">
                <div className="flex justify-between text-[10px] text-slate-500 mb-1">
                  <span>FABRIC INTERCONNECT</span>
                  <span className="text-indigo-800 font-bold">Quantum-2 NDR</span>
                </div>
                <span className="font-bold text-oxford-900 text-xs">3,200 Gbps Non-Blocking Spine-Leaf</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white border border-[#E2DED4] space-y-1.5 text-xs font-mono">
              <span className="text-[10px] uppercase text-slate-500 font-bold block">
                Thermal & Green Efficiency
              </span>
              <div className="flex justify-between text-xs">
                <span className="text-slate-600">Power Usage Effectiveness:</span>
                <span className="font-bold text-emerald-700">1.08 PUE</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-600">Renewable Energy Source:</span>
                <span className="font-bold text-oxford-900">100% Hydro/Wind</span>
              </div>
            </div>
          </div>

          {/* Slurm Job Batch & Storage Console */}
          <div className="lg:col-span-2 space-y-4">
            <div className="p-4 rounded-2xl bg-[#001733] border border-[#163860] text-white">
              <div className="flex items-center justify-between pb-3 border-b border-[#163860] mb-3 text-xs font-mono">
                <div className="flex items-center space-x-2 text-slate-300">
                  <Activity className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="text-cyan-400 font-bold">Slurm sbatch --partition=frontier-h100</span>
                </div>
                <span className="text-emerald-400 text-[11px]">Job #48291 RUNNING</span>
              </div>

              <pre className="font-mono text-xs text-slate-200 overflow-x-auto leading-relaxed">
{`# Astropic Cloud Distributed Training Job Specification
#SBATCH --nodes=16
#SBATCH --gpus-per-node=8
#SBATCH --network=infiniband_ndr_quantum2
#SBATCH --storage-mount=astropic-nvme-fs:/workspace/checkpoints

srun torchrun \\
    --nnodes=16 --nproc_per_node=8 \\
    --rdzv_backend=c10d --rdzv_endpoint=$MASTER_ADDR:29500 \\
    pretrain_astropic_70b.py \\
    --deepspeed zero3_offload.json \\
    --egress-protection=enclave-strict`}
              </pre>
            </div>

            {/* Storage & Egress Telemetry Plaque */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E2DED4]">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-mono font-bold text-oxford-900 flex items-center space-x-1.5">
                    <HardDrive className="w-3.5 h-3.5 text-cyan-800" />
                    <span>NVMe-oF Shared Storage</span>
                  </span>
                  <span className="text-[10px] font-mono text-emerald-700 font-bold">22.4M IOPS</span>
                </div>
                <p className="text-xs text-slate-600 font-sans leading-relaxed">
                  Sub-50 microsecond read latency across petabyte dataset caches with auto-tiering.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E2DED4]">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-mono font-bold text-oxford-900 flex items-center space-x-1.5">
                    <Zap className="w-3.5 h-3.5 text-amber-600" />
                    <span>Zero Data Egress Tariff</span>
                  </span>
                  <span className="text-[10px] font-mono text-emerald-700 font-bold">$0.00 / GB</span>
                </div>
                <p className="text-xs text-slate-600 font-sans leading-relaxed">
                  Export training weights and model checkpoints without unexpected network transfer bills.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Capabilities & Architectural Modules */}
      <div className="mb-24">
        <SectionHeader
          badge="Platform Architecture"
          title="Engineered for Sovereign Frontier Compute"
          subtitle="Explore the operational modules powering Astropic Cloud."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cloud.features.map((feature, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-white border border-[#E2DED4] shadow-academic flex flex-col justify-between hover:border-[#C5A880] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-semibold text-oxford uppercase">
                    Module 0{idx + 1}
                  </span>
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-[#FAF9F6] text-oxford-900 border border-[#E2DED4] font-medium">
                    {feature.status}
                  </span>
                </div>
                <h3 className="text-base font-serif font-bold text-oxford-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed font-sans mb-4">
                  {feature.description}
                </p>
              </div>
              <div className="pt-3 border-t border-[#E2DED4] text-[11px] text-slate-500 flex items-center space-x-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-800" />
                <span>Enterprise grade compute</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Early Access / Cluster Reservation */}
      <div id="preview" className="max-w-2xl mx-auto">
        <SectionHeader
          badge="Capacity Reservation"
          title="Reserve Astropic Cloud Compute"
          subtitle="Direct procurement for multi-node GPU clusters, dedicated VPCs, and sovereign private enclaves."
        />
        <EarlyAccessForm defaultProduct="cloud" />
      </div>
    </div>
  );
}
