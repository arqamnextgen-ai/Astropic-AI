"use client";

import React, { useState } from "react";
import { KeyRound, Plus, Copy, Check, Trash2, AlertTriangle } from "lucide-react";

interface KeyRecord {
  id: string;
  name: string;
  keyPrefix: string;
  scopes: string;
  revoked: boolean;
  createdAt: string | Date;
  lastUsedAt?: string | Date | null;
}

interface ApiKeyManagerProps {
  initialKeys: KeyRecord[];
}

export function ApiKeyManager({ initialKeys }: ApiKeyManagerProps) {
  const [keys, setKeys] = useState<KeyRecord[]>(initialKeys);
  const [keyName, setKeyName] = useState("");
  const [scopes, setScopes] = useState("read,write,aurix.execute");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [createdKey, setCreatedKey] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!keyName) return;
    setStatus("loading");
    setCreatedKey(null);

    try {
      const res = await fetch("/api/keys", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: keyName, scopes }),
      });
      const data = await res.json();
      if (res.ok) {
        setCreatedKey(data.key.rawKey);
        setKeys([
          {
            id: data.key.id,
            name: data.key.name,
            keyPrefix: data.key.keyPrefix,
            scopes,
            revoked: false,
            createdAt: new Date().toISOString(),
          },
          ...keys,
        ]);
        setKeyName("");
        setStatus("idle");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const handleRevoke = async (id: string) => {
    if (!confirm("Are you sure you want to revoke this API key? This action is immediate and cannot be undone.")) {
      return;
    }
    try {
      const res = await fetch(`/api/keys/${id}/revoke`, { method: "POST" });
      if (res.ok) {
        setKeys(keys.map((k) => (k.id === id ? { ...k, revoked: true } : k)));
      }
    } catch (err) {
      console.error("Revoke error:", err);
    }
  };

  const copyToClipboard = () => {
    if (createdKey) {
      navigator.clipboard.writeText(createdKey);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-6">
      {/* Newly Created Key Alert (Shown Only Once) */}
      {createdKey && (
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/40 text-amber-200 space-y-2">
          <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            <span>Save Your Secret API Key Now</span>
          </div>
          <p className="text-xs text-amber-300">
            This secret token is never shown again. If you lose it, you will need to generate a new key.
          </p>
          <div className="flex items-center space-x-2 bg-surface-950 p-2 rounded-xl border border-amber-500/30">
            <code className="text-xs font-mono text-white flex-grow break-all">{createdKey}</code>
            <button
              type="button"
              onClick={copyToClipboard}
              className="p-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 text-xs flex items-center space-x-1"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>
      )}

      {/* Create Key Form */}
      <form onSubmit={handleCreate} className="p-4 rounded-2xl bg-surface-950/70 border border-border/60 flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          required
          value={keyName}
          onChange={(e) => setKeyName(e.target.value)}
          placeholder="Key Label (e.g. CI/CD Runner, Backend Daemon)"
          className="flex-grow px-3.5 py-2 rounded-xl bg-surface-900 border border-border text-white text-xs placeholder-slate-500 focus:outline-none focus:border-brand-500"
        />
        <select
          value={scopes}
          onChange={(e) => setScopes(e.target.value)}
          className="px-3 py-2 rounded-xl bg-surface-900 border border-border text-white text-xs focus:outline-none focus:border-brand-500"
        >
          <option value="read,write,aurix.execute">Full Platform (Read, Write, AURIX Execute)</option>
          <option value="read,astra.query">ASTRA Read & Query Only</option>
          <option value="read,aurix.plan">AURIX Task Plan Read-Only</option>
        </select>
        <button
          type="submit"
          disabled={status === "loading"}
          className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold shadow-md flex items-center justify-center space-x-1.5 disabled:opacity-50"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Generate Token</span>
        </button>
      </form>

      {/* Keys List */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs text-slate-300">
          <thead className="border-b border-border/60 text-slate-400 uppercase font-mono text-[10px]">
            <tr>
              <th className="py-2.5 px-3">Name</th>
              <th className="py-2.5 px-3">Prefix</th>
              <th className="py-2.5 px-3">Scopes</th>
              <th className="py-2.5 px-3">Status</th>
              <th className="py-2.5 px-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/40 font-mono">
            {keys.map((k) => (
              <tr key={k.id}>
                <td className="py-3 px-3 font-sans font-medium text-white">{k.name}</td>
                <td className="py-3 px-3 text-brand-300">{k.keyPrefix}...</td>
                <td className="py-3 px-3 text-slate-400 text-[11px]">{k.scopes}</td>
                <td className="py-3 px-3">
                  {k.revoked ? (
                    <span className="text-[10px] px-2 py-0.5 rounded bg-rose-500/15 text-rose-300">Revoked</span>
                  ) : (
                    <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300">Active</span>
                  )}
                </td>
                <td className="py-3 px-3 text-right">
                  {!k.revoked && (
                    <button
                      type="button"
                      onClick={() => handleRevoke(k.id)}
                      className="text-xs text-rose-400 hover:text-rose-300 hover:underline"
                    >
                      Revoke
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {keys.length === 0 && (
              <tr>
                <td colSpan={5} className="py-6 text-center text-slate-500 font-sans">
                  No API keys generated for this organization.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
