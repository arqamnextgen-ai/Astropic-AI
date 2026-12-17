"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";

interface EarlyAccessFormProps {
  defaultProduct?:
    | "astra"
    | "aurix"
    | "ai-studio"
    | "research-platform"
    | "api-platform"
    | "quantum-research"
    | "cloud"
    | "both"
    | "all"
    | string;
}

export function EarlyAccessForm({ defaultProduct = "all" }: EarlyAccessFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    organization: "",
    productInterest: defaultProduct,
    useCase: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/early-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus("success");
        setMessage(data.message || "Your early-access request has been registered successfully.");
        setFormData({
          name: "",
          email: "",
          organization: "",
          productInterest: defaultProduct,
          useCase: "",
        });
      } else {
        setStatus("error");
        setMessage(data.error || "Failed to submit request. Please verify your details.");
      }
    } catch {
      setStatus("error");
      setMessage("A network error occurred. Please check your connection and retry.");
    }
  };

  if (status === "success") {
    return (
      <div className="p-8 rounded-3xl surface-glass border border-emerald-500/40 text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-bold text-white">Application Received</h3>
        <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
          {message} Our engineering team reviews registrations in weekly cohorts. You will receive an invitation token directly at your email.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="text-xs font-semibold text-brand-400 hover:underline pt-2"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="p-8 rounded-3xl surface-glass border border-border space-y-4 text-left"
    >
      {status === "error" && (
        <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{message}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1" htmlFor="name">
            Full Name *
          </label>
          <input
            id="name"
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Dr. Jordan Hayes"
            className="w-full px-3.5 py-2.5 rounded-xl bg-surface-950/80 border border-border text-white text-xs placeholder-slate-500 focus:outline-none focus:border-brand-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1" htmlFor="email">
            Institutional or Work Email *
          </label>
          <input
            id="email"
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="j.hayes@university.edu"
            className="w-full px-3.5 py-2.5 rounded-xl bg-surface-950/80 border border-border text-white text-xs placeholder-slate-500 focus:outline-none focus:border-brand-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1" htmlFor="org">
            University / Organization Name *
          </label>
          <input
            id="org"
            type="text"
            required
            value={formData.organization}
            onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
            placeholder="Stanford University / Acme Corp"
            className="w-full px-3.5 py-2.5 rounded-xl bg-surface-950/80 border border-border text-white text-xs placeholder-slate-500 focus:outline-none focus:border-brand-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1" htmlFor="interest">
            Platform of Interest *
          </label>
          <select
            id="interest"
            value={formData.productInterest}
            onChange={(e) =>
              setFormData({ ...formData, productInterest: e.target.value as any })
            }
            className="w-full px-3.5 py-2.5 rounded-xl bg-surface-950/80 border border-border text-white text-xs focus:outline-none focus:border-brand-500"
          >
            <option value="astra">ASTRA (University Intelligence & Automation)</option>
            <option value="aurix">AURIX (Autonomous AI & Intelligent Execution)</option>
            <option value="ai-studio">Astropic AI Studio (Model Orchestration)</option>
            <option value="research-platform">Astropic Research Platform (Scientific Discovery)</option>
            <option value="api-platform">Astropic API Platform (Enterprise Gateway)</option>
            <option value="quantum-research">Astropic Quantum Research (Hybrid Quantum)</option>
            <option value="cloud">Astropic Cloud (AI-Native Sovereign Infrastructure)</option>
            <option value="all">Full ASTROPIC Ecosystem / Multi-Platform</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-300 mb-1" htmlFor="usecase">
          Intended Use Case or Pilot Scope *
        </label>
        <textarea
          id="usecase"
          rows={3}
          required
          value={formData.useCase}
          onChange={(e) => setFormData({ ...formData, useCase: e.target.value })}
          placeholder="Briefly describe your team size, repository volume, or campus workflow requirements..."
          className="w-full px-3.5 py-2.5 rounded-xl bg-surface-950/80 border border-border text-white text-xs placeholder-slate-500 focus:outline-none focus:border-brand-500"
        />
      </div>

      <p className="text-[11px] text-muted-foreground leading-relaxed">
        By submitting, you agree to receive pilot onboarding communications. We do not sell or distribute contact records.
      </p>

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-600 to-accent-indigo hover:from-brand-500 hover:to-accent-indigo text-white font-semibold text-xs shadow-md shadow-brand-600/30 transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
      >
        <span>{status === "loading" ? "Registering..." : "Submit Early Access Application"}</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </form>
  );
}
