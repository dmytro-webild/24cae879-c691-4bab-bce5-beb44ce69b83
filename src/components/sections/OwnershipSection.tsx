import React, { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { Globe, Layout, MapPin, Megaphone, ShieldCheck, Key as KeyIcon } from "lucide-react";

interface KeyData {
  id: string;
  label: string;
  sublabel: string;
  icon: React.ElementType;
  finalAngle: number;
  offsetX: number;
  offsetY: number;
  initialOffset: { x: number; y: number; rotate: number };
}

const KEYS_DATA: KeyData[] = [
  {
    id: "domain",
    label: "Domain",
    sublabel: "DNS & Registrar",
    icon: Globe,
    finalAngle: -28,
    offsetX: -65,
    offsetY: 18,
    initialOffset: { x: -160, y: -140, rotate: -65 },
  },
  {
    id: "website",
    label: "Website",
    sublabel: "Code & Assets",
    icon: Layout,
    finalAngle: -9,
    offsetX: -22,
    offsetY: 42,
    initialOffset: { x: -80, y: -160, rotate: -45 },
  },
  {
    id: "google-profile",
    label: "Google Profile",
    sublabel: "Map Pack & Reviews",
    icon: MapPin,
    finalAngle: 12,
    offsetX: 24,
    offsetY: 40,
    initialOffset: { x: 80, y: -160, rotate: 45 },
  },
  {
    id: "ad-account",
    label: "Ad Account",
    sublabel: "Campaigns & Billing",
    icon: Megaphone,
    finalAngle: 31,
    offsetX: 68,
    offsetY: 16,
    initialOffset: { x: 160, y: -140, rotate: 65 },
  },
];

export default function OwnershipSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.3, once: false });
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      ref={sectionRef}
      id="ownership"
      data-webild-section="OwnershipSection"
      className="relative w-full min-h-[90vh] md:min-h-screen py-12 md:py-16 bg-[#F8F9FA] text-[#182848] border-y border-slate-200 flex flex-col justify-center items-center overflow-hidden select-none"
    >
      {/* Background radial accent */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-orange-50/60 via-transparent to-transparent opacity-80" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center justify-between h-full space-y-8 md:space-y-10 z-10">
        {/* Header Block */}
        <div className="space-y-4 max-w-3xl mx-auto">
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

        {/* Animation Container: Key Ring & Sliding Navy Keys */}
        <div className="relative w-full max-w-2xl h-[280px] sm:h-[320px] md:h-[350px] flex items-center justify-center">
          {/* Central Orange Key Ring */}
          <div className="relative flex items-center justify-center">
            {/* Outer Glow Ring */}
            <motion.div
              animate={{
                boxShadow: isInView
                  ? [
                      "0 0 15px rgba(223,70,1,0.2)",
                      "0 0 35px rgba(223,70,1,0.45)",
                      "0 0 15px rgba(223,70,1,0.2)",
                    ]
                  : "0 0 10px rgba(223,70,1,0.1)",
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-full border-[6px] sm:border-[8px] border-[#DF4601] bg-gradient-to-br from-[#FF5722] via-[#DF4601] to-[#B33200] relative flex items-center justify-center shadow-xl"
            >
              {/* Inner ring hole cut-out */}
              <div className="w-16 h-16 sm:w-22 sm:h-22 md:w-24 md:h-24 rounded-full bg-[#F8F9FA] border-[4px] border-[#B33200]/30 shadow-inner flex items-center justify-center">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-orange-200/60 bg-orange-50/50 flex items-center justify-center">
                  <KeyIcon className="w-4 h-4 sm:w-5 sm:h-5 text-[#DF4601] opacity-40" />
                </div>
              </div>

              {/* Ring Split / Key Gap Notch Accent */}
              <div className="absolute top-1 right-3 sm:top-2 sm:right-4 w-3 h-2 bg-[#F8F9FA] transform rotate-45 rounded-sm shadow-sm" />
              {/* Metallic shine reflection overlay on ring */}
              <div className="absolute inset-0 rounded-full pointer-events-none bg-gradient-to-t from-transparent via-white/25 to-transparent" />
            </motion.div>

            {/* Keys fanned out on ring */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              {KEYS_DATA.map((keyItem, index) => {
                const IconComponent = keyItem.icon;
                const delaySeconds = 0.15 + index * 0.22;

                return (
                  <motion.div
                    key={keyItem.id}
                    initial={
                      shouldReduceMotion
                        ? {
                            x: keyItem.offsetX,
                            y: keyItem.offsetY,
                            rotate: keyItem.finalAngle,
                            opacity: 1,
                            scale: 1,
                          }
                        : {
                            x: keyItem.initialOffset.x,
                            y: keyItem.initialOffset.y,
                            rotate: keyItem.initialOffset.rotate,
                            opacity: 0,
                            scale: 0.85,
                          }
                    }
                    animate={
                      isInView || shouldReduceMotion
                        ? {
                            x: keyItem.offsetX,
                            y: keyItem.offsetY,
                            rotate: keyItem.finalAngle,
                            opacity: 1,
                            scale: 1,
                          }
                        : {
                            x: keyItem.initialOffset.x,
                            y: keyItem.initialOffset.y,
                            rotate: keyItem.initialOffset.rotate,
                            opacity: 0,
                            scale: 0.85,
                          }
                    }
                    transition={{
                      type: "spring",
                      stiffness: 140,
                      damping: 16,
                      delay: shouldReduceMotion ? 0 : delaySeconds,
                    }}
                    whileHover={{
                      scale: 1.1,
                      zIndex: 50,
                      transition: { duration: 0.2 },
                    }}
                    className="absolute pointer-events-auto cursor-pointer origin-top group"
                    style={{
                      zIndex: 10 + index,
                    }}
                  >
                    {/* Glossy Navy Key Visual Structure */}
                    <div className="relative flex flex-col items-center drop-shadow-2xl">
                      {/* Key Head / Loop (Hangs on Ring) */}
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-[#273d69] via-[#182848] to-[#0e1930] border-2 border-[#3b5488]/80 shadow-[inset_0_1px_2px_rgba(255,255,255,0.3),0_8px_16px_rgba(15,25,48,0.4)] flex items-center justify-center relative group-hover:border-[#DF4601] transition-colors">
                        {/* Ring Hole in Key Head */}
                        <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#182848] border border-slate-700/80 shadow-inner flex items-center justify-center">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#F8F9FA]/60" />
                        </div>
                        {/* Metallic gloss sheen arc */}
                        <div className="absolute inset-0 rounded-full pointer-events-none bg-gradient-to-tr from-transparent via-white/15 to-transparent" />
                      </div>

                      {/* Key Blade Base / Connector */}
                      <div className="w-3.5 sm:w-4 h-3 bg-gradient-to-b from-[#182848] to-[#121f38] border-x border-[#3b5488]/60" />

                      {/* Key Blade Container with Label */}
                      <div className="relative bg-gradient-to-b from-[#1d3056] via-[#182848] to-[#0f1b32] border border-[#3b5488]/80 rounded-xl p-2.5 sm:p-3 shadow-xl flex items-center gap-2.5 sm:gap-3 min-w-[130px] sm:min-w-[155px] group-hover:border-[#DF4601] transition-all">
                        {/* Key Teeth Notch Accents on edge */}
                        <div className="absolute -left-1.5 top-2 bottom-2 w-1.5 flex flex-col justify-between py-1">
                          <div className="w-1.5 h-1 bg-[#182848] rounded-l-sm border-l border-y border-[#3b5488]/60" />
                          <div className="w-1 h-1 bg-[#182848] rounded-l-sm border-l border-y border-[#3b5488]/60" />
                          <div className="w-1.5 h-1 bg-[#182848] rounded-l-sm border-l border-y border-[#3b5488]/60" />
                        </div>

                        {/* Icon Circle */}
                        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#DF4601] text-white flex items-center justify-center shrink-0 shadow-md group-hover:scale-110 transition-transform">
                          <IconComponent className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
                        </div>

                        {/* Text Label */}
                        <div className="text-left">
                          <div className="text-xs sm:text-sm font-extrabold text-white tracking-wide leading-tight group-hover:text-orange-200 transition-colors">
                            {keyItem.label}
                          </div>
                          <div className="text-[10px] sm:text-[11px] font-semibold text-slate-300/80 leading-tight">
                            {keyItem.sublabel}
                          </div>
                        </div>

                        {/* Gloss Reflection Overlay */}
                        <div className="absolute inset-0 rounded-xl pointer-events-none bg-gradient-to-tr from-transparent via-white/10 to-transparent" />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Key List Pill Bar / Bottom Summary */}
        <div className="inline-flex flex-wrap items-center justify-center gap-3 sm:gap-6 pt-2 text-xs sm:text-sm font-bold text-slate-700">
          <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full border border-slate-200 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#DF4601]" />
            <span>Domain</span>
          </div>
          <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full border border-slate-200 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#DF4601]" />
            <span>Website</span>
          </div>
          <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full border border-slate-200 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#DF4601]" />
            <span>Google Profile</span>
          </div>
          <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full border border-slate-200 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#DF4601]" />
            <span>Ad Account</span>
          </div>
        </div>
      </div>
    </section>
  );
}
