"use client";

import React, { useState } from "react";
import { Users, UserPlus, Trash2, Mail, Shield, CheckCircle2, AlertCircle } from "lucide-react";

interface Member {
  id: string;
  role: string;
  createdAt: string | Date;
  user: {
    id: string;
    name: string;
    email: string;
  };
}

interface Invitation {
  id: string;
  email: string;
  role: string;
  status: string;
  expiresAt: string | Date;
  createdAt: string | Date;
}

interface TeamManagerProps {
  initialMembers: Member[];
  initialInvitations: Invitation[];
  isOwnerOrAdmin: boolean;
}

export function TeamManager({
  initialMembers,
  initialInvitations,
  isOwnerOrAdmin,
}: TeamManagerProps) {
  const [members, setMembers] = useState<Member[]>(initialMembers);
  const [invitations, setInvitations] = useState<Invitation[]>(initialInvitations);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<"ADMIN" | "MEMBER">("MEMBER");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [msg, setMsg] = useState("");

  const handleInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    setMsg("");

    try {
      const res = await fetch("/api/organizations/invitations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, role }),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus("success");
        setMsg(`Invitation successfully dispatched to ${email}.`);
        setInvitations([data.invitation, ...invitations]);
        setEmail("");
      } else {
        setStatus("error");
        setMsg(data.error || "Failed to issue invitation.");
      }
    } catch {
      setStatus("error");
      setMsg("Network connection error.");
    }
  };

  const handleRevokeInvite = async (id: string) => {
    try {
      const res = await fetch(`/api/organizations/invitations/${id}`, { method: "DELETE" });
      if (res.ok) {
        setInvitations(invitations.map((inv) => (inv.id === id ? { ...inv, status: "revoked" } : inv)));
      }
    } catch (err) {
      console.error("Revoke error:", err);
    }
  };

  return (
    <div className="space-y-8">
      {/* Invite Member Box */}
      {isOwnerOrAdmin && (
        <div className="p-6 rounded-2xl bg-surface-950/70 border border-border/60">
          <h4 className="text-sm font-bold text-white mb-2 flex items-center space-x-2">
            <UserPlus className="w-4 h-4 text-brand-400" />
            <span>Invite Team Member</span>
          </h4>
          <p className="text-xs text-slate-400 mb-4">
            Send role-scoped access invitations to university faculty, systems engineers, or administrative leaders.
          </p>

          {msg && (
            <div
              className={`p-3 rounded-xl border text-xs flex items-center space-x-2 mb-4 ${
                status === "success"
                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                  : "bg-rose-500/10 border-rose-500/30 text-rose-300"
              }`}
            >
              {status === "success" ? <CheckCircle2 className="w-4 h-4 flex-shrink-0" /> : <AlertCircle className="w-4 h-4 flex-shrink-0" />}
              <span>{msg}</span>
            </div>
          )}

          <form onSubmit={handleInvite} className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="colleague@organization.edu"
              className="flex-grow px-3.5 py-2 rounded-xl bg-surface-900 border border-border text-white text-xs placeholder-slate-500 focus:outline-none focus:border-brand-500"
            />
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as any)}
              className="px-3.5 py-2 rounded-xl bg-surface-900 border border-border text-white text-xs focus:outline-none focus:border-brand-500"
            >
              <option value="MEMBER">Member (Standard Access)</option>
              <option value="ADMIN">Admin (Manage Team & Billing)</option>
            </select>
            <button
              type="submit"
              disabled={status === "loading"}
              className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold shadow-md disabled:opacity-50"
            >
              {status === "loading" ? "Dispatching..." : "Send Invitation"}
            </button>
          </form>
        </div>
      )}

      {/* Active Members Table */}
      <div>
        <h4 className="text-sm font-bold text-white mb-3 flex items-center space-x-2">
          <Users className="w-4 h-4 text-accent-cyan" />
          <span>Active Organization Members ({members.length})</span>
        </h4>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="border-b border-border/60 text-slate-400 uppercase font-mono text-[10px]">
              <tr>
                <th className="py-2.5 px-3">Name</th>
                <th className="py-2.5 px-3">Email</th>
                <th className="py-2.5 px-3">Role</th>
                <th className="py-2.5 px-3">Member Since</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/40">
              {members.map((m) => (
                <tr key={m.id}>
                  <td className="py-3 px-3 font-semibold text-white">{m.user.name}</td>
                  <td className="py-3 px-3 text-slate-400 font-mono text-[11px]">{m.user.email}</td>
                  <td className="py-3 px-3">
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded-full uppercase ${
                        m.role === "OWNER"
                          ? "bg-purple-500/20 text-purple-300 border border-purple-500/30"
                          : m.role === "ADMIN"
                          ? "bg-brand-500/20 text-brand-300 border border-brand-500/30"
                          : "bg-surface-800 text-slate-400"
                      }`}
                    >
                      {m.role}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-muted-foreground text-[11px]">
                    {new Date(m.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pending Invitations Table */}
      {invitations.length > 0 && (
        <div className="pt-4 border-t border-border/50">
          <h4 className="text-sm font-bold text-white mb-3 flex items-center space-x-2">
            <Mail className="w-4 h-4 text-amber-400" />
            <span>Invitations Roster</span>
          </h4>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="border-b border-border/60 text-slate-400 uppercase font-mono text-[10px]">
                <tr>
                  <th className="py-2.5 px-3">Email</th>
                  <th className="py-2.5 px-3">Role</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3">Expires</th>
                  {isOwnerOrAdmin && <th className="py-2.5 px-3 text-right">Action</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40 font-mono text-[11px]">
                {invitations.map((inv) => (
                  <tr key={inv.id}>
                    <td className="py-2.5 px-3 text-slate-200">{inv.email}</td>
                    <td className="py-2.5 px-3 text-brand-300">{inv.role}</td>
                    <td className="py-2.5 px-3">
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded ${
                          inv.status === "pending"
                            ? "bg-amber-500/15 text-amber-300"
                            : "bg-surface-800 text-slate-500"
                        }`}
                      >
                        {inv.status}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-muted-foreground">
                      {new Date(inv.expiresAt).toLocaleDateString()}
                    </td>
                    {isOwnerOrAdmin && (
                      <td className="py-2.5 px-3 text-right">
                        {inv.status === "pending" && (
                          <button
                            type="button"
                            onClick={() => handleRevokeInvite(inv.id)}
                            className="text-rose-400 hover:underline text-[10px]"
                          >
                            Revoke
                          </button>
                        )}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
