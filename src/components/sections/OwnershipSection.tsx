import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Globe,
  Layout,
  MapPin,
  Megaphone,
  ShieldCheck,
  CheckCircle2,
  Check,
} from "lucide-react";

interface TabData {
  id: string;
  label: string;
  sublabel: string;
  icon: React.ElementType;
  title: string;
  body: string;
  keyPoints: string[];
}

const TABS_DATA: TabData[] = [
  {
    id: "domain",
    label: "Domain",
    sublabel: "DNS & Registrar",
    icon: Globe,
    title: "Domain Ownership & Full DNS Control",
    body: "Your domain name is registered directly in your business name with full administrative access. You own your URL, DNS records, and domain settings outright from day one.",
    keyPoints: [
      "Registered in your name with 100% client ownership",
      "Full administrative access & DNS record control",
      "No lock-in — move or transfer your domain anywhere, anytime",
    ],
  },
  {
    id: "website",
    label: "Website",
    sublabel: "Code & Assets",
    icon: Layout,
    title: "Complete Website Code & Asset Ownership",
    body: "All custom code, page designs, imagery, and written content built for your site are entirely your property. If you ever decide to host elsewhere, your site files go with you.",
    keyPoints: [
      "100% rights to custom code, design, and media assets",
      "No proprietary hosting locks or hidden platform fees",
      "Full site export available whenever you request it",
    ],
  },
  {
    id: "google-profile",
    label: "Google Profile",
    sublabel: "Map Pack & Reviews",
    icon: MapPin,
    title: "Google Business Profile & Review Ownership",
    body: "Your Google Business Profile is created or verified directly under your Google account. All customer reviews, photo uploads, map rankings, and local search trust belong to you forever.",
    keyPoints: [
      "Primary owner authority under your own Google account",
      "All customer reviews and local SEO ranking history stay yours",
      "Full control over business hours, photos, and listing updates",
    ],
  },
  {
    id: "ad-account",
    label: "Ad Account",
    sublabel: "Campaigns & Billing",
    icon: Megaphone,
    title: "Dedicated Google Ad Account & Campaign Rights",
    body: "Your Google Ads account is set up under your name with direct billing to Google. You keep full control over your ad campaigns, conversion tracking, keyword strategy, and historical data.",
    keyPoints: [
      "Direct Google billing with zero ad spend markup",
      "Full ownership of ad copy, negative keyword lists, and tracking",
      "Complete admin access to your advertising metrics and budget",
    ],
  },
];

export default function OwnershipSection() {
  const [activeTab, setActiveTab] = useState<string>("domain");

  const currentTab = TABS_DATA.find((tab) => tab.id === activeTab) || TABS_DATA[0];
  const CurrentIcon = currentTab.icon;

  return (
    <section
      id="ownership"
      data-webild-section="OwnershipSection"
      className="scroll-mt-24 sm:scroll-mt-28 relative w-full py-16 sm:py-24 bg-[#F8F9FA] text-[#182848] border-y border-slate-200 overflow-hidden"
    >
      {/* Background radial accent */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-orange-50/60 via-transparent to-transparent opacity-80" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center z-10">
        {/* Header Block */}
        <div className="space-y-4 max-w-3xl mx-auto mb-10 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100/80 border border-orange-200/80 text-[#DF4601] text-xs font-extrabold uppercase tracking-wider shadow-sm">
            <ShieldCheck className="w-4 h-4 text-[#DF4601]" />
            <span>100% Client Ownership Guarantee</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#182848] tracking-tight leading-tight">
            You own everything we build.
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto font-medium">
            Your domain, your website, your Google profile, your ad account. All in your name from day one. If you ever leave, you leave with all of it.
          </p>
        </div>

        {/* Tab Buttons (48px tall min, 4 in a row wrapping to 2 rows on mobile) */}
        <div
          role="tablist"
          aria-label="Ownership categories"
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto w-full mb-8"
        >
          {TABS_DATA.map((tab) => {
            const isSelected = activeTab === tab.id;
            const IconComponent = tab.icon;
            return (
              <button
                key={tab.id}
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[48px] px-3 sm:px-4 py-3 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 text-xs sm:text-sm md:text-base font-extrabold select-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#DF4601] ${
                  isSelected
                    ? "bg-[#DF4601] text-white border-2 border-[#DF4601] shadow-lg shadow-orange-950/20"
                    : "bg-white text-[#182848] border-2 border-[#182848] hover:bg-slate-100"
                }`}
              >
                <IconComponent className={`w-4 h-4 shrink-0 ${isSelected ? "text-white" : "text-[#182848]"}`} />
                <span className="whitespace-nowrap">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Card View (Only one card shown at a time) */}
        <div className="w-full max-w-3xl mx-auto text-left">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTab.id}
              id={`panel-${currentTab.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${currentTab.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="w-full bg-[#182848] text-white rounded-2xl border border-slate-700/60 p-6 sm:p-8 md:p-10 shadow-xl relative overflow-hidden"
            >
              {/* Subtle orange accent top bar */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#DF4601]" />

              {/* Card Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-700/60">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-xl bg-[#DF4601] text-white flex items-center justify-center shrink-0 shadow-md">
                    <CurrentIcon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <span className="text-xs font-mono font-bold tracking-wider text-orange-400 uppercase">
                      {currentTab.sublabel}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight leading-snug">
                      {currentTab.title}
                    </h3>
                  </div>
                </div>
                <span className="self-start sm:self-center inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-300 shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#DF4601]" />
                  100% In Your Name
                </span>
              </div>

              {/* Card Body Copy */}
              <div className="mt-6 space-y-6">
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-medium">
                  {currentTab.body}
                </p>

                {/* Key Checklist Points */}
                <div className="space-y-3 pt-2">
                  {currentTab.keyPoints.map((point, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-[#DF4601]/20 border border-[#DF4601]/40 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-[#DF4601]" />
                      </div>
                      <span className="text-xs sm:text-sm text-slate-200 font-medium leading-normal">
                        {point}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
