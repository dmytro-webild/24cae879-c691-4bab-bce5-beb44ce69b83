import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Globe,
  MapPin,
  Megaphone,
  Bot,
  Star,
  Phone,
  ArrowRight,
  Check,
  X,
  Sparkles,
} from "lucide-react";

interface QuestionItem {
  id: number;
  text: string;
  label: string;
  icon: React.ElementType;
}

const QUESTIONS: QuestionItem[] = [
  {
    id: 1,
    text: "When someone searches your business, does a website you're proud of come up?",
    label: "Website",
    icon: Globe,
  },
  {
    id: 2,
    text: "Is your Google Business Profile complete, with hours, photos and services?",
    label: "Google Business Profile",
    icon: MapPin,
  },
  {
    id: 3,
    text: "Do your ads send people to a page built for that ad?",
    label: "Google Ads",
    icon: Megaphone,
  },
  {
    id: 4,
    text: "Does every call get answered, even after hours?",
    label: "AI Answering",
    icon: Bot,
  },
  {
    id: 5,
    text: "Does every customer get a follow-up and a review request?",
    label: "Follow-up and Reviews",
    icon: Star,
  },
];

export default function SuitedFor2027Section() {
  const [answers, setAnswers] = useState<Record<number, "yes" | "no">>({
    1: "no",
    2: "no",
    3: "no",
    4: "no",
    5: "no",
  });

  const handleToggle = (id: number, val: "yes" | "no") => {
    setAnswers((prev) => ({ ...prev, [id]: val }));
  };

  // Check if any of the first three answers is 'No'
  const isFirstThreeNo =
    answers[1] === "no" || answers[2] === "no" || answers[3] === "no";

  return (
    <section
      id="suited-for-2027"
      data-webild-section="SuitedFor2027Section"
      className="py-16 sm:py-24 bg-slate-50 border-t border-b border-slate-200 text-slate-900 overflow-hidden relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 text-[#182848] text-xs font-bold uppercase tracking-wider border border-slate-200">
            <Sparkles className="w-3.5 h-3.5 text-[#DF4601]" />
            2027 Readiness Diagnostic
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#182848] tracking-tight">
            Is your business suited for 2027?
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Toggle your answers to test your local presence and lead capture infrastructure.
          </p>
        </div>

        {/* Main Grid: Left Questions, Right Outlined/Lit Icons */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: 5 Questions */}
          <div className="lg:col-span-7 space-y-4">
            {QUESTIONS.map((q) => {
              const isNo = answers[q.id] === "no";
              const isYes = answers[q.id] === "yes";

              return (
                <div
                  key={q.id}
                  className={`p-5 sm:p-6 rounded-2xl border transition-all duration-300 bg-white shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                    isNo
                      ? "border-orange-200 ring-1 ring-orange-200/60"
                      : "border-slate-200"
                  }`}
                >
                  <div className="flex items-start gap-3.5 pr-2">
                    <span className="w-7 h-7 rounded-lg bg-slate-100 text-[#182848] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {q.id}
                    </span>
                    <p className="text-sm sm:text-base font-semibold text-[#182848] leading-snug">
                      {q.text}
                    </p>
                  </div>

                  {/* Yes / No Toggle Controls */}
                  <div className="flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-xl shrink-0 self-end sm:self-center">
                    <button
                      type="button"
                      onClick={() => handleToggle(q.id, "yes")}
                      className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                        isYes
                          ? "bg-[#182848] text-white shadow-sm"
                          : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/70"
                      }`}
                    >
                      <Check className={`w-3.5 h-3.5 ${isYes ? "text-emerald-400" : ""}`} />
                      Yes
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToggle(q.id, "no")}
                      className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                        isNo
                          ? "bg-[#DF4601] text-white shadow-md shadow-orange-500/20"
                          : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/70"
                      }`}
                    >
                      <X className={`w-3.5 h-3.5 ${isNo ? "text-white" : ""}`} />
                      No
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: 5 Outlined Navy Icons labeled (lights orange on 'No') */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-base font-bold text-[#182848] border-b border-slate-100 pb-3 flex items-center justify-between">
                <span>Core System Status</span>
                <span className="text-xs text-slate-400 font-normal">Live Indicator</span>
              </h3>

              <div className="space-y-3.5">
                {QUESTIONS.map((q) => {
                  const IconComp = q.icon;
                  const isLitOrange = answers[q.id] === "no";

                  return (
                    <motion.div
                      key={q.id}
                      layout
                      transition={{ duration: 0.25 }}
                      className={`p-4 rounded-2xl border-2 transition-all duration-300 flex items-center justify-between ${
                        isLitOrange
                          ? "bg-[#DF4601] border-[#DF4601] text-white shadow-lg shadow-orange-500/25 ring-2 ring-orange-400/40"
                          : "bg-white border-[#182848] text-[#182848] shadow-sm hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors ${
                            isLitOrange
                              ? "bg-white/20 text-white"
                              : "bg-[#182848] text-white"
                          }`}
                        >
                          <IconComp className="w-5 h-5" />
                        </div>
                        <span className="font-bold text-sm sm:text-base">
                          {q.label}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        {isLitOrange ? (
                          <span className="inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider bg-white/20 text-white px-2.5 py-1 rounded-full backdrop-blur-sm">
                            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                            Needs Setup
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            Active
                          </span>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic CTAs Container */}
        <div className="mt-12 pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-6 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm">
          {isFirstThreeNo ? (
            <AnimatePresence mode="wait">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
              >
                <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 text-[#DF4601] text-xs sm:text-sm font-extrabold uppercase tracking-wider border border-orange-200">
                  <Sparkles className="w-4 h-4 text-[#DF4601]" />
                  The Stack covers this
                </div>

                <a
                  href="#black-friday-stack"
                  className="btn-primary bg-[#DF4601] hover:bg-orange-600 text-white font-extrabold text-sm sm:text-base px-6 py-3 rounded-xl shadow-lg shadow-orange-500/20 transition-all flex items-center gap-2 w-full sm:w-auto justify-center"
                >
                  <span>Start my Stack: $748</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </motion.div>
            </AnimatePresence>
          ) : (
            <div className="text-slate-600 text-sm font-semibold text-center sm:text-left">
              All 3 core stack elements ready for 2027!
            </div>
          )}

          {/* Always show Call (865) 445-4065 button */}
          <a
            href="tel:8654454065"
            className="btn-secondary text-[#182848] border-[#182848] hover:bg-[#182848] hover:text-white font-bold text-sm sm:text-base px-6 py-3 rounded-xl transition-all flex items-center gap-2 w-full sm:w-auto justify-center shrink-0"
          >
            <Phone className="w-4 h-4 text-[#DF4601]" />
            <span>Call (865) 445-4065</span>
          </a>
        </div>
      </div>
    </section>
  );
}
