"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { BRAND_CONFIG } from "@/config/brand";
import { BrandLogo } from "@/components/BrandLogo";
import {
  ChevronDown,
  Menu,
  X,
  ArrowRight,
} from "lucide-react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on Esc key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        setActiveDropdown(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md border-b border-[#E2DED4] shadow-sm py-3"
          : "bg-transparent py-4 sm:py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Mark with Collegiate Crest */}
          <Link
            href="/"
            className="flex items-center space-x-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-oxford rounded-lg p-1"
          >
            <BrandLogo size={36} />
            <div className="flex flex-col">
              <span className="font-serif font-bold tracking-tight text-lg sm:text-xl text-oxford-900 group-hover:text-oxford transition-colors">
                {BRAND_CONFIG.company.name}
              </span>
              <span className="text-[10px] text-academic-amber uppercase tracking-widest font-mono font-semibold -mt-1">
                {BRAND_CONFIG.company.descriptor}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden md:flex items-center space-x-1 lg:space-x-2"
            aria-label="Main Navigation"
          >
            {BRAND_CONFIG.navigation.map((item) => {
              if (item.children) {
                const isOpen = activeDropdown === item.name;
                return (
                  <div
                    key={item.name}
                    className="relative"
                    onMouseEnter={() => setActiveDropdown(item.name)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveDropdown(isOpen ? null : item.name)}
                      className="flex items-center space-x-1 px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:text-oxford-900 hover:bg-[#FAF7F2] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-oxford"
                      aria-expanded={isOpen}
                    >
                      <span>{item.name}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-oxford" : "text-slate-400"
                        }`}
                      />
                    </button>

                    {/* Mega-menu / Dropdown Container */}
                    {isOpen && (
                      <div className="absolute top-full left-0 mt-1.5 w-80 lg:w-96 rounded-2xl bg-white border border-[#E2DED4] p-3 shadow-academic-lg animate-in fade-in zoom-in-95 duration-150">
                        <div className="grid gap-2">
                          {item.children.map((sub) => (
                            <Link
                              key={sub.name}
                              href={sub.href}
                              onClick={() => setActiveDropdown(null)}
                              className="group p-2.5 rounded-xl hover:bg-[#FAF7F2] transition-all border border-transparent hover:border-[#E2DED4]/60"
                            >
                              <div className="flex items-center justify-between mb-0.5">
                                <span className="text-sm font-serif font-bold text-oxford-900 group-hover:text-oxford transition-colors">
                                  {sub.name}
                                </span>
                                {sub.badge && (
                                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-oxford-50 text-oxford border border-oxford-200">
                                    {sub.badge}
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-slate-500 leading-relaxed line-clamp-2 font-sans">
                                {sub.description}
                              </p>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className="relative px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:text-oxford-900 hover:bg-[#FAF7F2] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-oxford"
                >
                  {item.name}
                  {item.badge && (
                    <span className="ml-1.5 text-[10px] font-mono px-1.5 py-0.5 rounded bg-harvard-50 text-harvard border border-harvard-200">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* User Auth & Platform Portal Actions */}
          <div className="hidden md:flex items-center space-x-3">
            <Link
              href="/auth/login"
              className="text-xs font-semibold text-slate-700 hover:text-oxford px-3 py-2 rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-oxford"
            >
              Sign In
            </Link>
            <Link
              href="/dashboard"
              className="relative inline-flex items-center space-x-2 text-xs font-semibold px-4 py-2.5 rounded-xl bg-oxford hover:bg-oxford-800 text-white border border-[#C5A880]/50 shadow-sm transition-all hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-oxford"
            >
              <span>Platform Portal</span>
              <ArrowRight className="w-3.5 h-3.5 text-academic-gold" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-700 hover:text-oxford hover:bg-[#FAF7F2] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-oxford"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/98 border-b border-[#E2DED4] px-4 pt-3 pb-6 space-y-3 shadow-lg animate-in slide-in-from-top-4 duration-200">
          <div className="space-y-1">
            {BRAND_CONFIG.navigation.map((item) => (
              <div key={item.name} className="py-1">
                <Link
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium text-slate-800 hover:bg-[#FAF7F2]"
                >
                  <span className="font-serif font-bold text-oxford-900">{item.name}</span>
                  {item.badge && (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-harvard-50 text-harvard">
                      {item.badge}
                    </span>
                  )}
                </Link>
                {item.children && (
                  <div className="pl-4 mt-1 space-y-1 border-l border-[#E2DED4] ml-3">
                    {item.children.map((sub) => (
                      <Link
                        key={sub.name}
                        href={sub.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block px-3 py-1.5 text-xs text-slate-600 hover:text-oxford"
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-[#E2DED4] flex flex-col space-y-2">
            <Link
              href="/auth/login"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2.5 rounded-xl border border-[#E2DED4] text-sm font-medium text-slate-700 hover:bg-[#FAF7F2]"
            >
              Sign In
            </Link>
            <Link
              href="/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2.5 rounded-xl bg-oxford text-sm font-semibold text-white shadow-sm border border-[#C5A880]/50"
            >
              Platform Portal
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
