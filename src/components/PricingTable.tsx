"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BRAND_CONFIG } from "@/config/brand";
import { CheckCircle2, ArrowRight, AlertCircle } from "lucide-react";

export function PricingTable() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("monthly");
  const [currency, setCurrency] = useState<"USD" | "INR">("USD");

  return (
    <div className="space-y-12">
      {/* Controls Bar: Currency and Billing Toggle in Collegiate Ivory */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
        {/* Monthly / Annual Toggle */}
        <div className="flex items-center p-1.5 rounded-2xl bg-white border border-[#E2DED4] shadow-xs">
          <button
            type="button"
            onClick={() => setBillingCycle("monthly")}
            className={`px-4 py-2 rounded-xl text-xs font-semibold font-serif transition-all ${
              billingCycle === "monthly"
                ? "bg-oxford text-white shadow-xs"
                : "text-slate-600 hover:text-oxford"
            }`}
          >
            Monthly Billing
          </button>
          <button
            type="button"
            onClick={() => setBillingCycle("annual")}
            className={`px-4 py-2 rounded-xl text-xs font-semibold font-serif transition-all flex items-center space-x-1.5 ${
              billingCycle === "annual"
                ? "bg-oxford text-white shadow-xs"
                : "text-slate-600 hover:text-oxford"
            }`}
          >
            <span>Annual Billing</span>
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-harvard-50 text-harvard font-bold">
              Save 20%
            </span>
          </button>
        </div>

        {/* Currency Switcher (USD / INR) */}
        <div className="flex items-center p-1.5 rounded-2xl bg-white border border-[#E2DED4] shadow-xs">
          <button
            type="button"
            onClick={() => setCurrency("USD")}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold font-mono transition-all ${
              currency === "USD"
                ? "bg-[#FAF7F2] text-oxford-900 border border-[#C5A880]/60"
                : "text-slate-500 hover:text-oxford"
            }`}
          >
            USD ($)
          </button>
          <button
            type="button"
            onClick={() => setCurrency("INR")}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold font-mono transition-all ${
              currency === "INR"
                ? "bg-[#FAF7F2] text-oxford-900 border border-[#C5A880]/60"
                : "text-slate-500 hover:text-oxford"
            }`}
          >
            INR (₹)
          </button>
        </div>
      </div>

      {/* Pricing Cards Grid in Academic 3D Plaque Style */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {BRAND_CONFIG.pricingTiers.map((tier) => {
          const isAnnual = billingCycle === "annual";
          let priceDisplay = "";
          let periodLabel = isAnnual ? "/ mo (billed annually)" : "/ mo";

          if (tier.customPricing) {
            priceDisplay = tier.priceLabel || "Custom";
            periodLabel = "";
          } else {
            if (currency === "USD") {
              const price = isAnnual ? tier.annualPriceUSD : tier.monthlyPriceUSD;
              priceDisplay = price === 0 ? "$0" : `$${price}`;
            } else {
              const price = isAnnual ? tier.annualPriceINR : tier.monthlyPriceINR;
              priceDisplay = price === 0 ? "₹0" : `₹${price?.toLocaleString("en-IN")}`;
            }
          }

          return (
            <div
              key={tier.id}
              className={`relative rounded-3xl p-6 sm:p-8 flex flex-col justify-between border transition-all duration-300 bg-white shadow-academic hover:shadow-academic-lg ${
                tier.popular
                  ? "border-[#C5A880] ring-1 ring-[#C5A880]/40"
                  : "border-[#E2DED4] hover:border-[#C5A880]/60"
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-harvard text-white text-[10px] font-serif font-bold uppercase tracking-wider shadow-sm">
                  Recommended Tier
                </div>
              )}

              <div>
                {/* Header */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-xl font-serif font-bold text-oxford-900">{tier.name}</h3>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#FAF7F2] text-oxford font-semibold border border-slate-200">
                      {tier.badge}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed h-10 font-sans">
                    {tier.description}
                  </p>
                </div>

                {/* Price Display */}
                <div className="my-6 pb-6 border-b border-[#E2DED4]">
                  <div className="flex items-baseline space-x-1">
                    <span className="text-3xl sm:text-4xl font-extrabold text-oxford-900 tracking-tight font-serif">
                      {priceDisplay}
                    </span>
                    {periodLabel && (
                      <span className="text-xs text-slate-500 font-normal font-sans">
                        {periodLabel}
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] text-slate-400 block mt-1">
                    *Placeholder institutional pricing subject to formal license approval.
                  </span>
                </div>

                {/* Features List */}
                <div className="space-y-2.5 mb-8">
                  <span className="text-[11px] font-serif font-bold text-oxford-900 uppercase tracking-wider block">
                    Institutional Entitlements:
                  </span>
                  <ul className="space-y-2 font-sans">
                    {tier.features.map((feat, fIdx) => (
                      <li
                        key={fIdx}
                        className="flex items-start space-x-2 text-xs text-slate-600"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-harvard mt-0.5 flex-shrink-0" />
                        <span className="leading-snug">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Call to Action Button */}
              <div className="pt-4">
                <Link
                  href={tier.href}
                  className={`w-full py-2.5 rounded-xl text-xs font-serif font-bold flex items-center justify-center space-x-1.5 transition-all shadow-xs ${
                    tier.popular
                      ? "bg-oxford hover:bg-oxford-800 text-white border border-[#C5A880]/50"
                      : "bg-[#FAF7F2] hover:bg-[#F3EFE6] border border-[#E2DED4] text-oxford-900"
                  }`}
                >
                  <span>{tier.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-academic-gold" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Payment Provider & International Compliance Notice */}
      <div className="p-6 rounded-3xl bg-white border border-[#E2DED4] shadow-xs flex items-start space-x-3 text-xs text-slate-600 max-w-4xl mx-auto">
        <AlertCircle className="w-5 h-5 text-oxford mt-0.5 flex-shrink-0" />
        <div className="space-y-1">
          <span className="font-serif font-bold text-oxford-900">Payment Infrastructure & Regulatory Notice: </span>
          <span>
            Payment adapters for international institutional billing (Stripe) and Indian domestic payment options including UPI and NetBanking (Razorpay) are prepared in the application architecture. During current development and pilot evaluation, all live credit card processing is safely gated until final merchant onboarding is approved.
          </span>
        </div>
      </div>
    </div>
  );
}
