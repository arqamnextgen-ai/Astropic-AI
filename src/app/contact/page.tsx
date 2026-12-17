import React from "react";
import { SectionHeader } from "@/components/SectionHeader";
import { ContactForm } from "@/components/ContactForm";
import { BRAND_CONFIG } from "@/config/brand";
import { Mail, MessageSquare, Shield, HelpCircle, Building2, Terminal } from "lucide-react";

export const metadata = {
  title: "Contact & Inquiries",
  description:
    "Direct contact pathways for enterprise sales, developer support, research collaboration, and media inquiries.",
};

export default function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  return (
    <div className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeader
        badge="Direct Channels"
        title="Get in Touch with Our Team"
        subtitle="Route your request directly to the appropriate engineering, enterprise, or research group."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-20">
        {/* Left: Contact Info & Pathways */}
        <div className="space-y-6">
          <div className="p-6 rounded-3xl surface-glass border border-border">
            <h3 className="text-base font-bold text-white mb-4">Dedicated Direct Mailboxes</h3>
            <div className="space-y-4 text-xs font-mono">
              <div>
                <span className="text-muted-foreground block text-[10px] uppercase">Enterprise & Sales:</span>
                <a href={`mailto:${BRAND_CONFIG.company.contactEmail}`} className="text-brand-400 hover:underline">
                  {BRAND_CONFIG.company.contactEmail}
                </a>
              </div>
              <div>
                <span className="text-muted-foreground block text-[10px] uppercase">Security & Vulnerability Disclosures:</span>
                <a href={`mailto:${BRAND_CONFIG.company.securityEmail}`} className="text-brand-400 hover:underline">
                  {BRAND_CONFIG.company.securityEmail}
                </a>
              </div>
              <div>
                <span className="text-muted-foreground block text-[10px] uppercase">Press & Media Relations:</span>
                <a href={`mailto:${BRAND_CONFIG.company.pressEmail}`} className="text-brand-400 hover:underline">
                  {BRAND_CONFIG.company.pressEmail}
                </a>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-surface-900/50 border border-border">
            <h4 className="text-sm font-bold text-white mb-2">Technical Response SLA</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Standard inquiries receive replies within 24–48 hours. Enterprise pilot customers with active agreements receive priority SLA support via dedicated Slack/Teams bridges.
            </p>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="lg:col-span-2">
          <ContactForm initialType="sales" />
        </div>
      </div>
    </div>
  );
}
