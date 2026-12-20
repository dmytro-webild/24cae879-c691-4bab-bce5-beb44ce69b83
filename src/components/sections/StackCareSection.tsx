import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { Check, ShieldCheck, Sparkles } from "lucide-react";

const CHECKLIST_ITEMS = [
  "Website care and small updates",
  "4 Google Business Profile posts a month",
  "Review replies",
  "A monthly ads check-in",
  "A one-page monthly report",
];

export default function StackCareSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.25, once: true });
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      ref={sectionRef}
      id="stack-care"
      data-webild-section="StackCareSection"
      className="relative w-full py-12 sm:py-16 bg-[#182848] text-white overflow-hidden border-t border-b border-slate-800"
    >
      {/* Deep Navy Radial Ambient Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-600/10 via-[#DF4601]/10 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none opacity-5"
        style={{
          backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Title and Note */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-10 pb-6 border-b border-slate-700/60">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-[#DF4601] text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5 text-[#DF4601]" />
              <span>Post-Launch Maintenance</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
              After launch: Stack Care, <span className="text-[#DF4601]">$300/mo.</span>
            </h2>
          </div>

          <div className="flex items-center gap-2.5 bg-slate-800/80 border border-slate-700/80 px-4 py-3 rounded-xl text-slate-200 text-sm font-medium self-start lg:self-center shadow-sm">
            <Sparkles className="w-4 h-4 text-[#DF4601] shrink-0" />
            <span>Optional. Your Stack is yours either way.</span>
          </div>
        </div>

        {/* 5 Checklist items grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {CHECKLIST_ITEMS.map((item, index) => {
            const delay = shouldReduceMotion ? 0 : 0.1 + index * 0.22;

            return (
              <motion.div
                key={index}
                initial={
                  shouldReduceMotion
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 14 }
                }
                animate={
                  isInView || shouldReduceMotion
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 14 }
                }
                transition={{
                  duration: 0.4,
                  delay: delay,
                  ease: "easeOut",
                }}
                className="relative bg-slate-900/60 backdrop-blur border border-slate-800 rounded-xl p-4 flex items-start gap-3.5 group hover:border-slate-700 transition-all shadow-sm"
              >
                {/* Orange Ticking Check Icon */}
                <div className="relative shrink-0 mt-0.5">
                  <motion.div
                    initial={
                      shouldReduceMotion
                        ? { scale: 1, backgroundColor: "#DF4601" }
                        : { scale: 0.8, backgroundColor: "rgb(30 41 59)" }
                    }
                    animate={
                      isInView || shouldReduceMotion
                        ? {
                            scale: [0.8, 1.25, 1],
                            backgroundColor: "#DF4601",
                          }
                        : { scale: 0.8, backgroundColor: "rgb(30 41 59)" }
                    }
                    transition={{
                      duration: 0.35,
                      delay: delay + 0.1,
                      ease: "backOut",
                    }}
                    className="w-6 h-6 rounded-md flex items-center justify-center border border-[#DF4601] shadow-md shadow-[#DF4601]/25"
                  >
                    <motion.div
                      initial={
                        shouldReduceMotion
                          ? { scale: 1, opacity: 1 }
                          : { scale: 0, opacity: 0, rotate: -30 }
                      }
                      animate={
                        isInView || shouldReduceMotion
                          ? { scale: 1, opacity: 1, rotate: 0 }
                          : { scale: 0, opacity: 0, rotate: -30 }
                      }
                      transition={{
                        duration: 0.25,
                        delay: delay + 0.2,
                        ease: "easeOut",
                      }}
                    >
                      <Check className="w-4 h-4 text-white stroke-[3]" />
                    </motion.div>
                  </motion.div>
                </div>

                {/* Item Text */}
                <motion.span
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0.7 }
                  }
                  animate={
                    isInView || shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0.7 }
                  }
                  transition={{
                    duration: 0.3,
                    delay: delay + 0.15,
                  }}
                  className="text-sm font-semibold leading-snug text-white"
                >
                  {item}
                </motion.span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
