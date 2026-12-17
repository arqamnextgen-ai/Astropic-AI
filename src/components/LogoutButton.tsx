"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

export function LogoutButton() {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/");
      router.refresh();
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  return (
    <button
      type="button"
      onClick={handleLogout}
      className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl surface-glass border border-border text-xs font-medium text-slate-300 hover:text-white hover:bg-surface-800 transition-colors"
    >
      <LogOut className="w-3.5 h-3.5" />
      <span>Sign Out</span>
    </button>
  );
}
