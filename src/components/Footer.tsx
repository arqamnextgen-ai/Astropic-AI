"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BRAND_CONFIG } from "@/config/brand";
import { BrandLogo } from "@/components/BrandLogo";
import { ArrowRight, Code2, Globe } from "lucide-react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setStatus("error");
      setMessage("Please enter a valid academic or work email address.");
      return;
    }
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus("success");
        setMessage(data.message || "Thank you for subscribing to engineering dispatches.");
        setEmail("");
      } else {
        setStatus("error");
        setMessage(data.error || "Unable to subscribe. Please try again later.");
      }
    } catch {
      setStatus("error");
      setMessage("Connection issue. Please verify your internet connection.");
    }
  };

  return (
    <footer className="border-t border-[#E2DED4] bg-[#002147] text-slate-300 text-sm">
      {/* Decorative Gold Header Ribbon */}
      <div className="h-1 bg-gradient-to-r from-[#801424] via-[#C5A880] to-[#0A2540]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 mb-16">
          {/* Brand & Newsletter Section */}
          <div className="lg:col-span-2 space-y-5">
            <Link href="/" className="flex items-center space-x-3 group">
              <BrandLogo size={36} />
              <div className="flex flex-col">
                <span className="font-serif font-bold text-white tracking-tight text-xl">
                  {BRAND_CONFIG.company.name}
                </span>
                <span className="text-[10px] text-[#C5A880] uppercase tracking-widest font-mono font-semibold -mt-1">
                  {BRAND_CONFIG.company.descriptor}
                </span>
              </div>
            </Link>
            <p className="text-xs text-slate-300 leading-relaxed pr-6 font-sans">
              {BRAND_CONFIG.company.mission}
            </p>
            <div className="pt-2">
              <span className="block text-xs font-serif font-bold uppercase tracking-wider text-[#C5A880] mb-2">
                Engineering & Research Dispatches
              </span>
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="flex max-w-sm">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@university.edu"
                    aria-label="Email address for engineering updates"
                    className="w-full px-3.5 py-2.5 text-xs rounded-l-lg bg-[#001733] border border-[#163860] text-white placeholder-slate-400 focus:outline-none focus:border-[#C5A880]"
                    disabled={status === "loading" || status === "success"}
                    required
                  />
                  <button
                    type="submit"
                    disabled={status === "loading" || status === "success"}
                    className="px-4 py-2.5 bg-[#C5A880] hover:bg-[#b59870] text-[#002147] rounded-r-lg text-xs font-bold transition-colors flex items-center justify-center disabled:opacity-50"
                  >
                    {status === "loading" ? "..." : <ArrowRight className="w-3.5 h-3.5" />}
                  </button>
                </div>
                {message && (
                  <p
                    className={`text-xs ${
                      status === "success" ? "text-emerald-300" : "text-rose-300"
                    }`}
                  >
                    {message}
                  </p>
                )}
              </form>
            </div>
          </div>

          {/* Column 1: Products */}
          <div className="space-y-3">
            <span className="block text-xs font-serif font-bold uppercase tracking-wider text-white">
              Platforms
            </span>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/products/astra" className="hover:text-white transition-colors">
                  ASTRA (Campus Intelligence)
                </Link>
              </li>
              <li>
                <Link href="/products/aurix" className="hover:text-white transition-colors">
                  AURIX (Autonomous Execution)
                </Link>
              </li>
              <li>
                <Link href="/products/ai-studio" className="hover:text-white transition-colors">
                  Astropic AI Studio
                </Link>
              </li>
              <li>
                <Link href="/products/research-platform" className="hover:text-white transition-colors">
                  Astropic Research Platform
                </Link>
              </li>
              <li>
                <Link href="/products/api-platform" className="hover:text-white transition-colors">
                  Astropic API Platform
                </Link>
              </li>
              <li>
                <Link href="/products/quantum-research" className="hover:text-white transition-colors">
                  Astropic Quantum Research
                </Link>
              </li>
              <li>
                <Link href="/products/cloud" className="hover:text-white transition-colors">
                  Astropic Cloud
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-[#C5A880] transition-colors font-medium">
                  Full Catalogue &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Solutions */}
          <div className="space-y-3">
            <span className="block text-xs font-serif font-bold uppercase tracking-wider text-white">
              Solutions
            </span>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/solutions#education" className="hover:text-white transition-colors">
                  Higher Education
                </Link>
              </li>
              <li>
                <Link href="/solutions#enterprise" className="hover:text-white transition-colors">
                  Enterprise Automation
                </Link>
              </li>
              <li>
                <Link href="/solutions#software-development" className="hover:text-white transition-colors">
                  Software Engineering
                </Link>
              </li>
              <li>
                <Link href="/solutions#research" className="hover:text-white transition-colors">
                  Scientific Research
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Developers */}
          <div className="space-y-3">
            <span className="block text-xs font-serif font-bold uppercase tracking-wider text-white">
              Developers & Research
            </span>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/developers" className="hover:text-white transition-colors">
                  API Architecture & SDKs
                </Link>
              </li>
              <li>
                <Link href="/research" className="hover:text-white transition-colors">
                  Technical Whitepapers
                </Link>
              </li>
              <li>
                <Link href="/technology" className="hover:text-white transition-colors">
                  AST Verification Pipeline
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-white transition-colors">
                  Academic & Pro Pricing
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Institution */}
          <div className="space-y-3">
            <span className="block text-xs font-serif font-bold uppercase tracking-wider text-white">
              Institution
            </span>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About ASTROPIC AI
                </Link>
              </li>
              <li>
                <Link href="/enterprise" className="hover:text-white transition-colors">
                  Enterprise IAM & VPC
                </Link>
              </li>
              <li>
                <Link href="/trust" className="hover:text-white transition-colors">
                  Trust Center & Security
                </Link>
              </li>
              <li>
                <Link href="/newsroom" className="hover:text-white transition-colors">
                  Newsroom Dispatches
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact & Sales
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Line & Legal Notice */}
        <div className="pt-8 border-t border-[#163860] flex flex-col space-y-4">
          <div className="p-3.5 rounded-xl bg-[#001733] border border-[#163860] text-[11px] text-slate-300 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span>{BRAND_CONFIG.company.legalNotice}</span>
            <span className="font-mono text-[#C5A880]">{BRAND_CONFIG.domains.disclaimer}</span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
            <div className="flex items-center space-x-2">
              <span>
                &copy; {new Date().getFullYear()} {BRAND_CONFIG.company.name}. All rights reserved.
              </span>
              <span>&bull;</span>
              <span className="font-mono text-[11px] text-slate-300">
                {BRAND_CONFIG.company.status}
              </span>
            </div>

            <div className="flex items-center space-x-6">
              <Link href="/trust/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/trust/terms" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
              <Link href="/trust/security" className="hover:text-white transition-colors">
                Security
              </Link>
              <a
                href={BRAND_CONFIG.socials.github}
                target="_blank"
                rel="noreferrer"
                className="text-slate-400 hover:text-white transition-colors flex items-center space-x-1"
                aria-label="GitHub Repository"
              >
                <Code2 className="w-4 h-4" />
                <span className="text-[11px] font-mono">GitHub</span>
              </a>
              <a
                href={BRAND_CONFIG.socials.twitter}
                target="_blank"
                rel="noreferrer"
                className="text-slate-400 hover:text-white transition-colors flex items-center space-x-1"
                aria-label="Social Updates"
              >
                <Globe className="w-4 h-4" />
                <span className="text-[11px] font-mono">Network</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
