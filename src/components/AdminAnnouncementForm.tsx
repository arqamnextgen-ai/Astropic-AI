"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, CheckCircle2, AlertCircle } from "lucide-react";

export function AdminAnnouncementForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    version: "v0.9.0",
    summary: "",
    content: "",
    releaseType: "feature",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setMsg("");

    try {
      const res = await fetch("/api/admin/announcements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus("success");
        setMsg("Announcement successfully published to the live public Launch feed.");
        setFormData({
          title: "",
          slug: "",
          version: "v0.9.0",
          summary: "",
          content: "",
          releaseType: "feature",
        });
        router.refresh();
      } else {
        setStatus("error");
        setMsg(data.error || "Failed to publish announcement.");
      }
    } catch {
      setStatus("error");
      setMsg("Network error.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {status === "success" && (
        <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
          <span>{msg}</span>
        </div>
      )}
      {status === "error" && (
        <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{msg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            Announcement Title *
          </label>
          <input
            type="text"
            required
            value={formData.title}
            onChange={(e) => {
              const title = e.target.value;
              const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
              setFormData({ ...formData, title, slug });
            }}
            placeholder="AURIX v0.7.0 Incremental AST Indexing Released"
            className="w-full px-3 py-2 rounded-xl bg-surface-950 border border-border text-white text-xs placeholder-slate-500 focus:outline-none focus:border-brand-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            Version Tag *
          </label>
          <input
            type="text"
            required
            value={formData.version}
            onChange={(e) => setFormData({ ...formData, version: e.target.value })}
            placeholder="v0.7.0"
            className="w-full px-3 py-2 rounded-xl bg-surface-950 border border-border text-white text-xs placeholder-slate-500 focus:outline-none focus:border-brand-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            URL Slug *
          </label>
          <input
            type="text"
            required
            value={formData.slug}
            onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
            className="w-full px-3 py-2 rounded-xl bg-surface-950 border border-border text-white text-xs placeholder-slate-500 focus:outline-none focus:border-brand-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            Release Type *
          </label>
          <select
            value={formData.releaseType}
            onChange={(e) => setFormData({ ...formData, releaseType: e.target.value })}
            className="w-full px-3 py-2 rounded-xl bg-surface-950 border border-border text-white text-xs focus:outline-none focus:border-brand-500"
          >
            <option value="major">Major Release</option>
            <option value="feature">Feature Release</option>
            <option value="improvement">Improvement</option>
            <option value="security">Security Update</option>
            <option value="preview">Developer Preview</option>
            <option value="beta">Beta Release</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-300 mb-1">
          Summary (Brief Overview) *
        </label>
        <textarea
          rows={2}
          required
          value={formData.summary}
          onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
          placeholder="Brief summary appearing on homepage cards and RSS feeds..."
          className="w-full px-3 py-2 rounded-xl bg-surface-950 border border-border text-white text-xs placeholder-slate-500 focus:outline-none focus:border-brand-500"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-300 mb-1">
          Detailed Release Content *
        </label>
        <textarea
          rows={3}
          required
          value={formData.content}
          onChange={(e) => setFormData({ ...formData, content: e.target.value })}
          placeholder="Full technical changelog specifications and migration notes..."
          className="w-full px-3 py-2 rounded-xl bg-surface-950 border border-border text-white text-xs placeholder-slate-500 focus:outline-none focus:border-brand-500"
        />
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-semibold text-xs shadow-md transition-all flex items-center space-x-1.5 disabled:opacity-50"
      >
        <Plus className="w-3.5 h-3.5" />
        <span>{status === "loading" ? "Publishing..." : "Publish Release Announcement"}</span>
      </button>
    </form>
  );
}
