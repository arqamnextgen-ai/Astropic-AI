"use client";

import React, { useState } from "react";
import { MessageSquare, Check, Eye, Clock } from "lucide-react";

interface ContactRecord {
  id: string;
  name: string;
  email: string;
  company?: string | null;
  inquiryType: string;
  message: string;
  status: string;
  createdAt: string | Date;
}

interface AdminInquiryReviewerProps {
  initialContacts: ContactRecord[];
}

export function AdminInquiryReviewer({ initialContacts }: AdminInquiryReviewerProps) {
  const [contacts, setContacts] = useState<ContactRecord[]>(initialContacts);

  const updateStatus = async (id: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/admin/contacts/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setContacts(contacts.map((c) => (c.id === id ? { ...c, status: newStatus } : c)));
      }
    } catch (err) {
      console.error("Status update error:", err);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-border/60">
        <h3 className="text-base font-bold text-white flex items-center space-x-2">
          <MessageSquare className="w-4 h-4 text-accent-cyan" />
          <span>Contact & Enterprise Inquiries</span>
        </h3>
        <span className="text-[10px] font-mono text-muted-foreground">
          {contacts.length} total messages
        </span>
      </div>

      <div className="space-y-3 font-mono text-xs max-h-[480px] overflow-y-auto pr-1">
        {contacts.map((c) => (
          <div key={c.id} className="p-4 rounded-2xl bg-surface-950/80 border border-border/60 space-y-2">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-bold text-white text-sm font-sans">{c.name}</span>
                <span className="text-slate-400 text-xs ml-2">({c.email})</span>
              </div>
              <span
                className={`text-[10px] uppercase px-2 py-0.5 rounded-full font-bold ${
                  c.status === "resolved"
                    ? "bg-emerald-500/15 text-emerald-300"
                    : c.status === "reviewed"
                    ? "bg-accent-cyan/15 text-accent-cyan"
                    : "bg-amber-500/15 text-amber-300"
                }`}
              >
                {c.status}
              </span>
            </div>

            <div className="text-[11px] text-muted-foreground">
              Org: {c.company || "Individual"} &bull; Type: <span className="uppercase text-brand-300">{c.inquiryType}</span>
            </div>

            <p className="text-slate-300 font-sans text-xs pt-1 leading-relaxed bg-surface-900/60 p-2.5 rounded-xl border border-border/40">
              {c.message}
            </p>

            <div className="flex items-center justify-between pt-2 border-t border-border/40 text-[10px]">
              <span className="text-slate-500">
                {new Date(c.createdAt).toLocaleString()}
              </span>

              <div className="flex items-center space-x-2 font-sans">
                {c.status !== "reviewed" && c.status !== "resolved" && (
                  <button
                    type="button"
                    onClick={() => updateStatus(c.id, "reviewed")}
                    className="px-2 py-1 rounded-lg bg-surface-900 hover:bg-surface-800 text-slate-300 text-[11px] flex items-center space-x-1"
                  >
                    <Eye className="w-3 h-3 text-accent-cyan" />
                    <span>Review</span>
                  </button>
                )}
                {c.status !== "resolved" && (
                  <button
                    type="button"
                    onClick={() => updateStatus(c.id, "resolved")}
                    className="px-2 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 text-[11px] flex items-center space-x-1"
                  >
                    <Check className="w-3 h-3" />
                    <span>Resolve</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}

        {contacts.length === 0 && (
          <div className="text-center py-10 text-slate-500 font-sans text-xs">
            No incoming customer inquiries recorded.
          </div>
        )}
      </div>
    </div>
  );
}
