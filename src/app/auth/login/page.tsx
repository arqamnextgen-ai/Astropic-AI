"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BRAND_CONFIG } from "@/config/brand";
import { Sparkles, ArrowRight, AlertCircle, Lock } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: "admin@astropic.ai", // Prefill default admin for instant pairing/testing
    password: "Admin@Astropic2026!",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (res.ok) {
        if (data.user?.role === "ADMIN") {
          router.push("/admin");
        } else {
          router.push("/dashboard");
        }
        router.refresh();
      } else {
        setStatus("error");
        setErrorMsg(data.error || "Authentication failed.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network connection error.");
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md surface-glass rounded-3xl border border-border p-8 sm:p-10 shadow-2xl">
        <div className="text-center mb-8">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-700 to-accent-indigo flex items-center justify-center mx-auto mb-4">
            <Lock className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">
            Sign In to {BRAND_CONFIG.company.name}
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            Access your customer dashboard, API tokens, and platform entitlements.
          </p>
        </div>

        {errorMsg && (
          <div className="mb-6 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1" htmlFor="email">
              Work or Institutional Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-950/80 border border-border text-white text-xs placeholder-slate-500 focus:outline-none focus:border-brand-500"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-semibold text-slate-300" htmlFor="password">
                Password
              </label>
            </div>
            <input
              id="password"
              type="password"
              required
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-950/80 border border-border text-white text-xs placeholder-slate-500 focus:outline-none focus:border-brand-500"
            />
          </div>

          <div className="p-3 rounded-xl bg-surface-950/60 border border-border/40 text-[11px] text-slate-400">
            <span className="font-semibold text-brand-300">Development Note: </span>
            The prefilled credentials belong to the local system administrator account seeded for evaluation.
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-600 to-accent-indigo hover:from-brand-500 hover:to-accent-indigo text-white font-semibold text-xs shadow-md shadow-brand-600/30 transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            <span>{status === "loading" ? "Verifying..." : "Authenticate Session"}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-border/60 text-center text-xs text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link href="/auth/register" className="text-brand-400 font-semibold hover:underline">
            Register new organization
          </Link>
        </div>
      </div>
    </div>
  );
}
