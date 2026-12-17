"use client";

import React, { useState } from "react";
import { Users, CheckCircle2, Clock } from "lucide-react";

interface EarlyAccessRecord {
  id: string;
  name: string;
  email: string;
  organization: string;
  productInterest: string;
  useCase: string;
  status: string;
  createdAt: string | Date;
}

interface AdminPilotManagerProps {
  initialPilots: EarlyAccessRecord[];
}

export function AdminPilotManager({ initialPilots }: AdminPilotManagerProps) {
  const [pilots, setPilots] = useState<EarlyAccessRecord[]>(initialPilots);

  const updateStatus = async (id: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/admin/early-access/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setPilots(pilots.map((p) => (p.id === id ? { ...p, status: newStatus } : p)));
      }
    } catch (err) {
      console.error("Status update error:", err);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-border/60">
        <h3 className="text-base font-bold text-white flex items-center space-x-2">
          <Users className="w-4 h-4 text-brand-400" />
          <span>Early Access Pilot Cohorts</span>
        </h3>
        <span className="text-[10px] font-mono text-muted-foreground">
          {pilots.length} total applications
        </span>
      </div>

      <div className="space-y-3 font-mono text-xs max-h-[480px] overflow-y-auto pr-1">
        {pilots.map((p) => (
          <div key={p.id} className="p-4 rounded-2xl bg-surface-950/80 border border-border/60 space-y-2">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-bold text-white text-sm font-sans">{p.name}</span>
                <span className="text-slate-400 text-xs ml-2">({p.email})</span>
              </div>
              <span
                className={`text-[10px] uppercase px-2 py-0.5 rounded-full font-bold ${
                  p.status === "approved"
                    ? "bg-emerald-500/15 text-emerald-300"
                    : p.status === "waitlisted"
                    ? "bg-amber-500/15 text-amber-300"
                    : "bg-surface-800 text-slate-400"
                }`}
              >
                {p.status}
              </span>
            </div>

            <div className="text-[11px] text-muted-foreground">
              Org: <span className="text-white">{p.organization}</span> &bull; Interest:{" "}
              <span className="uppercase text-accent-cyan font-bold">{p.productInterest}</span>
            </div>

            <p className="text-slate-300 font-sans text-xs pt-1 leading-relaxed bg-surface-900/60 p-2.5 rounded-xl border border-border/40">
              {p.useCase}
            </p>

            <div className="flex items-center justify-between pt-2 border-t border-border/40 text-[10px]">
              <span className="text-slate-500">
                {new Date(p.createdAt).toLocaleDateString()}
              </span>

              <div className="flex items-center space-x-2 font-sans">
                {p.status !== "approved" && (
                  <button
                    type="button"
                    onClick={() => updateStatus(p.id, "approved")}
                    className="px-2.5 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 text-[11px] flex items-center space-x-1"
                  >
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Approve</span>
                  </button>
                )}
                {p.status !== "waitlisted" && (
                  <button
                    type="button"
                    onClick={() => updateStatus(p.id, "waitlisted")}
                    className="px-2.5 py-1 rounded-lg bg-surface-900 hover:bg-surface-800 text-amber-300 text-[11px] flex items-center space-x-1"
                  >
                    <Clock className="w-3 h-3" />
                    <span>Waitlist</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}

        {pilots.length === 0 && (
          <div className="text-center py-10 text-slate-500 font-sans text-xs">
            No pilot registrations recorded yet.
          </div>
        )}
      </div>
    </div>
  );
}
