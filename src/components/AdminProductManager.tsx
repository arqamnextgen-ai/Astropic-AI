"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2, Edit3, CheckCircle2, AlertCircle, Layers, ExternalLink } from "lucide-react";

interface ProductRecord {
  id: string;
  slug: string;
  name: string;
  category: string;
  status: string;
  version: string;
  tagline: string;
  shortDescription: string;
}

interface AdminProductManagerProps {
  initialProducts: ProductRecord[];
}

export function AdminProductManager({ initialProducts }: AdminProductManagerProps) {
  const router = useRouter();
  const [products, setProducts] = useState<ProductRecord[]>(initialProducts);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    category: "Autonomous Systems",
    status: "in-development",
    version: "v0.1.0-alpha",
    tagline: "",
    shortDescription: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [msg, setMsg] = useState("");

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setMsg("");

    try {
      const res = await fetch("/api/admin/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus("success");
        setMsg(`Product "${data.product.name}" created and published to catalogue!`);
        setProducts([data.product, ...products]);
        setFormData({
          name: "",
          slug: "",
          category: "Autonomous Systems",
          status: "in-development",
          version: "v0.1.0-alpha",
          tagline: "",
          shortDescription: "",
        });
        setShowAddForm(false);
        router.refresh();
      } else {
        setStatus("error");
        setMsg(data.error || "Failed to create product.");
      }
    } catch {
      setStatus("error");
      setMsg("Network error.");
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to remove "${name}" from the product catalogue?`)) {
      return;
    }
    try {
      const res = await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
      if (res.ok) {
        setProducts(products.filter((p) => p.id !== id));
        router.refresh();
      }
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/admin/products/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setProducts(products.map((p) => (p.id === id ? { ...p, status: newStatus } : p)));
        router.refresh();
      }
    } catch (err) {
      console.error("Status update error:", err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold text-white flex items-center space-x-2">
            <Layers className="w-5 h-5 text-brand-400" />
            <span>Product Catalogue Persistence</span>
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Registered platforms are stored in the database. New products automatically gain live landing pages at <code className="text-brand-300 font-mono">/products/[slug]</code>.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-3.5 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold shadow-md flex items-center space-x-1.5 transition-all"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>{showAddForm ? "Cancel" : "Add Product"}</span>
        </button>
      </div>

      {msg && (
        <div
          className={`p-3 rounded-xl border text-xs flex items-center space-x-2 ${
            status === "success"
              ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
              : "bg-rose-500/10 border-rose-500/30 text-rose-300"
          }`}
        >
          {status === "success" ? <CheckCircle2 className="w-4 h-4 flex-shrink-0" /> : <AlertCircle className="w-4 h-4 flex-shrink-0" />}
          <span>{msg}</span>
        </div>
      )}

      {/* Add Product Form Modal / Collapsible */}
      {showAddForm && (
        <form onSubmit={handleCreate} className="p-6 rounded-2xl bg-surface-950/90 border border-brand-500/40 space-y-4 animate-in fade-in duration-200">
          <div className="text-xs font-mono uppercase text-brand-400 font-bold">
            Register New Enterprise Platform
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Product Name *</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => {
                  const name = e.target.value;
                  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
                  setFormData({ ...formData, name, slug });
                }}
                placeholder="e.g. KESTREL"
                className="w-full px-3 py-2 rounded-xl bg-surface-900 border border-border text-white text-xs placeholder-slate-500 focus:outline-none focus:border-brand-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Slug (URL Path) *</label>
              <input
                type="text"
                required
                value={formData.slug}
                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                placeholder="kestrel"
                className="w-full px-3 py-2 rounded-xl bg-surface-900 border border-border text-white text-xs placeholder-slate-500 focus:outline-none focus:border-brand-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Category *</label>
              <input
                type="text"
                required
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                placeholder="Autonomous Security"
                className="w-full px-3 py-2 rounded-xl bg-surface-900 border border-border text-white text-xs focus:outline-none focus:border-brand-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Initial Status *</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-surface-900 border border-border text-white text-xs focus:outline-none focus:border-brand-500"
              >
                <option value="concept">Concept</option>
                <option value="in-development">In Development</option>
                <option value="private-beta">Private Beta</option>
                <option value="public-beta">Public Beta</option>
                <option value="available">Available</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Version *</label>
              <input
                type="text"
                required
                value={formData.version}
                onChange={(e) => setFormData({ ...formData, version: e.target.value })}
                placeholder="v0.1.0-alpha"
                className="w-full px-3 py-2 rounded-xl bg-surface-900 border border-border text-white text-xs focus:outline-none focus:border-brand-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Tagline *</label>
            <input
              type="text"
              required
              value={formData.tagline}
              onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
              placeholder="Continuous API Security & Boundary Fuzzing"
              className="w-full px-3 py-2 rounded-xl bg-surface-900 border border-border text-white text-xs placeholder-slate-500 focus:outline-none focus:border-brand-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Short Description *</label>
            <textarea
              rows={2}
              required
              value={formData.shortDescription}
              onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
              placeholder="Enterprise security platform analyzing API surface boundaries and generating cryptographic regression suites..."
              className="w-full px-3 py-2 rounded-xl bg-surface-900 border border-border text-white text-xs placeholder-slate-500 focus:outline-none focus:border-brand-500"
            />
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold shadow-md disabled:opacity-50"
          >
            {status === "loading" ? "Saving..." : "Save & Publish to Catalogue"}
          </button>
        </form>
      )}

      {/* Product List Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs text-slate-300">
          <thead className="border-b border-border text-slate-400 uppercase font-mono text-[10px]">
            <tr>
              <th className="py-3 px-3">Product</th>
              <th className="py-3 px-3">Category</th>
              <th className="py-3 px-3">Version</th>
              <th className="py-3 px-3">Status</th>
              <th className="py-3 px-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/50">
            {products.map((p) => (
              <tr key={p.id}>
                <td className="py-3 px-3">
                  <div className="font-bold text-white flex items-center space-x-1.5">
                    <span>{p.name}</span>
                    <a
                      href={`/products/${p.slug}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-slate-500 hover:text-brand-300"
                      title="View public page"
                    >
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <div className="text-[11px] text-muted-foreground truncate max-w-xs">{p.tagline}</div>
                </td>
                <td className="py-3 px-3 text-slate-400 font-mono text-[11px]">{p.category}</td>
                <td className="py-3 px-3 font-mono text-accent-cyan">{p.version}</td>
                <td className="py-3 px-3">
                  <select
                    value={p.status}
                    onChange={(e) => handleStatusChange(p.id, e.target.value)}
                    className="px-2 py-1 rounded bg-surface-950 border border-border text-white text-[10px] font-mono focus:outline-none"
                  >
                    <option value="concept">concept</option>
                    <option value="in-development">in-development</option>
                    <option value="private-beta">private-beta</option>
                    <option value="public-beta">public-beta</option>
                    <option value="available">available</option>
                    <option value="deprecated">deprecated</option>
                  </select>
                </td>
                <td className="py-3 px-3 text-right">
                  <button
                    type="button"
                    onClick={() => handleDelete(p.id, p.name)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-surface-800 transition-colors"
                    title="Delete product"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
