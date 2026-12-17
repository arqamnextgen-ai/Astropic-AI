"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";

interface ContactFormProps {
  initialType?: string;
}

export function ContactForm({ initialType = "general" }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    inquiryType: initialType,
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus("success");
        setFeedback(data.message || "Thank you. Your message has been received.");
        setFormData({
          name: "",
          email: "",
          company: "",
          inquiryType: initialType,
          message: "",
        });
      } else {
        setStatus("error");
        setFeedback(data.error || "Failed to submit inquiry. Please review your input.");
      }
    } catch {
      setStatus("error");
      setFeedback("Network connection error. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <div className="p-8 rounded-3xl surface-glass border border-emerald-500/40 text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-bold text-white">Message Logged Successfully</h3>
        <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
          {feedback} A member of our team will follow up at your provided email address shortly.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="text-xs font-semibold text-brand-400 hover:underline pt-2"
        >
          Send another inquiry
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
          <span>{feedback}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1" htmlFor="cf-name">
            Full Name *
          </label>
          <input
            id="cf-name"
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Alex Rivera"
            className="w-full px-3.5 py-2.5 rounded-xl bg-surface-950/80 border border-border text-white text-xs placeholder-slate-500 focus:outline-none focus:border-brand-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1" htmlFor="cf-email">
            Email Address *
          </label>
          <input
            id="cf-email"
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="alex@organization.org"
            className="w-full px-3.5 py-2.5 rounded-xl bg-surface-950/80 border border-border text-white text-xs placeholder-slate-500 focus:outline-none focus:border-brand-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1" htmlFor="cf-company">
            Organization / University (Optional)
          </label>
          <input
            id="cf-company"
            type="text"
            value={formData.company}
            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            placeholder="Enterprise or Academic Institute"
            className="w-full px-3.5 py-2.5 rounded-xl bg-surface-950/80 border border-border text-white text-xs placeholder-slate-500 focus:outline-none focus:border-brand-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1" htmlFor="cf-type">
            Inquiry Pathway *
          </label>
          <select
            id="cf-type"
            value={formData.inquiryType}
            onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-surface-950/80 border border-border text-white text-xs focus:outline-none focus:border-brand-500"
          >
            <option value="sales">Enterprise Sales & Pilot Inquiries</option>
            <option value="support">Technical & Product Support</option>
            <option value="partnership">Strategic Higher Ed Partnerships</option>
            <option value="research">Research Collaboration</option>
            <option value="developer">Developer & API Support</option>
            <option value="media">Media & Press Inquiries</option>
            <option value="general">General Inquiries</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-300 mb-1" htmlFor="cf-msg">
          Your Message *
        </label>
        <textarea
          id="cf-msg"
          rows={4}
          required
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Please explain how we can assist you..."
          className="w-full px-3.5 py-2.5 rounded-xl bg-surface-950/80 border border-border text-white text-xs placeholder-slate-500 focus:outline-none focus:border-brand-500"
        />
      </div>

      <p className="text-[11px] text-muted-foreground leading-relaxed">
        By submitting, you consent to our team processing your contact details for communication regarding your request.
      </p>

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-600 to-accent-indigo hover:from-brand-500 hover:to-accent-indigo text-white font-semibold text-xs shadow-md shadow-brand-600/30 transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
      >
        <span>{status === "loading" ? "Transmitting..." : "Send Secure Message"}</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </form>
  );
}
