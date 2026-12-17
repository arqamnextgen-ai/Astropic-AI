"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BRAND_CONFIG } from "@/config/brand";
import { Sparkles, ArrowRight, AlertCircle, Building2 } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    organizationName: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (res.ok) {
        router.push("/dashboard");
        router.refresh();
      } else {
        setStatus("error");
        setErrorMsg(data.error || "Failed to create account.");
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
            <Building2 className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">
            Create Organization Account
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            Get instant developer access to AURIX and ASTRA sandboxes.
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
            <label className="block text-xs font-semibold text-slate-300 mb-1" htmlFor="reg-name">
              Full Name *
            </label>
            <input
              id="reg-name"
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Dr. Maya Patel"
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-950/80 border border-border text-white text-xs placeholder-slate-500 focus:outline-none focus:border-brand-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1" htmlFor="reg-org">
              Organization or University Name *
            </label>
            <input
              id="reg-org"
              type="text"
              required
              value={formData.organizationName}
              onChange={(e) => setFormData({ ...formData, organizationName: e.target.value })}
              placeholder="Cambridge University / Hyperion Engineering"
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-950/80 border border-border text-white text-xs placeholder-slate-500 focus:outline-none focus:border-brand-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1" htmlFor="reg-email">
              Work or Institutional Email *
            </label>
            <input
              id="reg-email"
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="maya.patel@cam.ac.uk"
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-950/80 border border-border text-white text-xs placeholder-slate-500 focus:outline-none focus:border-brand-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1" htmlFor="reg-password">
              Password (min. 8 characters) *
            </label>
            <input
              id="reg-password"
              type="password"
              required
              minLength={8}
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-950/80 border border-border text-white text-xs placeholder-slate-500 focus:outline-none focus:border-brand-500"
            />
          </div>

          <p className="text-[11px] text-muted-foreground leading-relaxed">
            By creating an account, you agree to the{" "}
            <Link href="/trust/terms" className="text-brand-400 hover:underline">Terms of Service</Link>{" "}
            and{" "}
            <Link href="/trust/privacy" className="text-brand-400 hover:underline">Privacy Policy</Link>.
          </p>

          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-600 to-accent-indigo hover:from-brand-500 hover:to-accent-indigo text-white font-semibold text-xs shadow-md shadow-brand-600/30 transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            <span>{status === "loading" ? "Initializing..." : "Create Organization & Workspace"}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-border/60 text-center text-xs text-muted-foreground">
          Already registered?{" "}
          <Link href="/auth/login" className="text-brand-400 font-semibold hover:underline">
            Sign In here
          </Link>
        </div>
      </div>
    </div>
  );
}
