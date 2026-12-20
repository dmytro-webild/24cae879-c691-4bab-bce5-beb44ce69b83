import React, { useState, useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import {
  Wrench,
  Sparkles,
  Home,
  Building,
  Car,
  CheckCircle2,
  Zap,
} from "lucide-react";

interface IndustryTab {
  id: string;
  name: string;
  icon: React.ElementType;
  line: string;
  litChips: string[];
}

const ALL_SERVICE_CHIPS = [
  "Stack",
  "AI Answering",
  "Google Ads",
  "Review Management",
  "Booking and CRM",
  "Website",
  "Social Media",
  "Video Content",
  "Virtual Professionals",
  "Follow Up Systems",
  "Cold Calling",
  "Text Message Marketing",
];

const TABS: IndustryTab[] = [
  {
    id: "contractors",
    name: "Contractors",
    icon: Wrench,
    line: "Show up when the furnace quits at 9pm.",
    litChips: ["Stack", "AI Answering", "Google Ads"],
  },
  {
    id: "cleaning",
    name: "Cleaning companies",
    icon: Sparkles,
    line: "Look as sharp online as your work.",
    litChips: ["Stack", "Review Management", "Booking and CRM"],
  },
  {
    id: "realtors",
    name: "Realtors",
    icon: Home,
    line: "Your name is the brand.",
    litChips: ["Website", "Social Media", "Video Content"],
  },
  {
    id: "property-managers",
    name: "Property managers",
    icon: Building,
    line: "Owners, tenants and vendors, kept on track.",
    litChips: ["Virtual Professionals", "Follow Up Systems", "Booking and CRM"],
  },
  {
    id: "car-dealers",
    name: "Car dealers",
    icon: Car,
    line: "Every lead gets a callback.",
    litChips: ["Cold Calling", "AI Answering", "Text Message Marketing"],
  },
];

export default function BuiltForBusinessesSection() {
  const [activeTabId, setActiveTabId] = useState<string>("contractors");
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.2, once: false });
  const shouldReduceMotion = useReducedMotion();

  const activeTab = TABS.find((t) => t.id === activeTabId) || TABS[0];

  return (
    <section
      ref={sectionRef}
      id="built-for-businesses"
      data-webild-section="BuiltForBusinessesSection"
      className="relative w-full py-16 sm:py-24 lg:py-28 bg-[#182848] text-white overflow-hidden border-t border-slate-800"
    >
      {/* Deep Navy Radial Ambient Glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-600/15 via-[#DF4601]/10 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-[#DF4601]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-10 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Background Dot Grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(#ffffff 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            animate={isInView || shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#DF4601]/20 border border-[#DF4601]/40 text-[#DF4601] text-xs sm:text-sm font-extrabold uppercase tracking-wider"
          >
            <Zap className="w-4 h-4" />
            <span>Tailored Solutions</span>
          </motion.div>

          <motion.h2
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            animate={isInView || shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight"
          >
            Built for businesses like yours.
          </motion.h2>
        </div>

        {/* Tab Selection Navigation */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          animate={isInView || shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 max-w-5xl mx-auto"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTabId(tab.id)}
                className={`relative flex items-center gap-2 px-4 py-3 sm:px-6 sm:py-3.5 rounded-2xl text-sm sm:text-base font-bold transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-[#DF4601] text-white shadow-lg shadow-[#DF4601]/30 scale-105"
                    : "bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 hover:text-white border border-slate-700/60"
                }`}
              >
                <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${isActive ? "text-white" : "text-slate-400"}`} />
                <span>{tab.name}</span>
              </button>
            );
          })}
        </motion.div>

        {/* Active Tab Content Card */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          animate={isInView || shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="max-w-4xl mx-auto bg-slate-900/80 border border-slate-700/60 rounded-3xl p-6 sm:p-10 shadow-2xl backdrop-blur-sm space-y-8"
        >
          {/* Active Tab Line / Tagline */}
          <div className="text-center py-6 px-4 sm:px-8 rounded-2xl bg-slate-800/60 border border-slate-700/50 shadow-inner">
            <p className="text-slate-400 text-xs sm:text-sm font-mono uppercase tracking-widest mb-2">
              Core Objective
            </p>
            <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-white leading-relaxed italic">
              "{activeTab.line}"
            </p>
          </div>

          {/* Service Chips Grid */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm sm:text-base font-bold text-slate-300 uppercase tracking-wider">
                Services Engine &amp; Active Chips
              </h3>
              <span className="text-xs text-slate-400">
                3 lit for {activeTab.name}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {ALL_SERVICE_CHIPS.map((chip) => {
                const isLit = activeTab.litChips.includes(chip);
                return (
                  <motion.div
                    key={chip}
                    layout
                    transition={{ duration: 0.3 }}
                    className={`flex items-center gap-2 px-3.5 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 ${
                      isLit
                        ? "bg-[#DF4601] text-white border-2 border-[#DF4601] shadow-lg shadow-[#DF4601]/30 scale-105 font-bold"
                        : "bg-slate-800/40 text-slate-500 border border-slate-800 opacity-50"
                    }`}
                  >
                    {isLit ? (
                      <CheckCircle2 className="w-4 h-4 text-white shrink-0" />
                    ) : (
                      <div className="w-2 h-2 rounded-full bg-slate-600 shrink-0" />
                    )}
                    <span className="truncate">{chip}</span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
