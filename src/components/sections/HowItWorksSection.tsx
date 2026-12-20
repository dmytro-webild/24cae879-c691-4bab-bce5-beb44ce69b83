import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  MotionValue,
} from "motion/react";
import { PhoneCall, FileText, Layers, CheckCircle2, ArrowRight } from "lucide-react";

interface StepItem {
  number: number;
  title: string;
  description: string;
  tag: string;
  icon: React.ElementType;
}

const STEPS: StepItem[] = [
  {
    number: 1,
    title: "15-minute call with Cory.",
    description: "We look at your Google listing together and show you three fixes, free.",
    tag: "Free 15-Min Audit",
    icon: PhoneCall,
  },
  {
    number: 2,
    title: "Start for $374.",
    description: "We agree on your pages, copy, photos and ads in a one-page scope.",
    tag: "Clear Scope",
    icon: FileText,
  },
  {
    number: 3,
    title: "We build. You revise.",
    description: "Unlimited revisions inside that scope until you're happy.",
    tag: "Unlimited Revisions",
    icon: Layers,
  },
  {
    number: 4,
    title: "Launch and own it.",
    description: "The second $374 is due at launch, and everything is handed over in your name.",
    tag: "100% Client Ownership",
    icon: CheckCircle2,
  },
];

function AnimatedStepCircle({
  number,
  progress,
  startThreshold,
  endThreshold,
  shouldReduceMotion,
}: {
  number: number;
  progress: MotionValue<number>;
  startThreshold: number;
  endThreshold: number;
  shouldReduceMotion: boolean | null;
}) {
  const bg = useTransform(
    progress,
    [startThreshold, endThreshold],
    ["#ffffff", "#DF4601"]
  );
  const textColor = useTransform(
    progress,
    [startThreshold, endThreshold],
    ["#475569", "#ffffff"]
  );
  const borderColor = useTransform(
    progress,
    [startThreshold, endThreshold],
    ["#cbd5e1", "#DF4601"]
  );
  const scale = useTransform(
    progress,
    [startThreshold, (startThreshold + endThreshold) / 2, endThreshold + 0.1],
    [1, 1.18, 1]
  );
  const boxShadow = useTransform(
    progress,
    [startThreshold, endThreshold],
    ["0 2px 4px rgba(0,0,0,0.05)", "0 8px 20px rgba(223,46,1,0.35)"]
  );

  if (shouldReduceMotion) {
    return (
      <div className="w-12 h-12 rounded-full border-2 border-[#DF4601] bg-[#DF4601] text-white flex items-center justify-center font-extrabold text-lg shadow-md z-10 shrink-0">
        {number}
      </div>
    );
  }

  return (
    <motion.div
      style={{
        backgroundColor: bg,
        color: textColor,
        borderColor: borderColor,
        scale: scale,
        boxShadow: boxShadow,
      }}
      className="w-12 h-12 rounded-full border-2 flex items-center justify-center font-extrabold text-lg transition-colors z-10 shrink-0 select-none"
    >
      {number}
    </motion.div>
  );
}

function AnimatedStepCard({
  step,
  progress,
  startThreshold,
  endThreshold,
  shouldReduceMotion,
}: {
  step: StepItem;
  progress: MotionValue<number>;
  startThreshold: number;
  endThreshold: number;
  shouldReduceMotion: boolean | null;
}) {
  const cardBorder = useTransform(
    progress,
    [startThreshold, endThreshold],
    ["#e2e8f0", "#fdba74"]
  );
  const cardBg = useTransform(
    progress,
    [startThreshold, endThreshold],
    ["#ffffff", "#fffaf8"]
  );
  const IconComp = step.icon;

  if (shouldReduceMotion) {
    return (
      <div className="p-6 sm:p-7 rounded-2xl border border-orange-200 bg-white shadow-sm relative space-y-4 flex flex-col justify-between h-full">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 text-[#DF4601] text-xs font-bold border border-orange-100">
              <IconComp className="w-3.5 h-3.5" />
              {step.tag}
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-[#182848] leading-tight">
            {step.title}
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            {step.description}
          </p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      style={{
        borderColor: cardBorder,
        backgroundColor: cardBg,
      }}
      className="p-6 sm:p-7 rounded-2xl border shadow-sm relative space-y-4 flex flex-col justify-between h-full transition-shadow duration-300 hover:shadow-md"
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold border border-slate-200">
            <IconComp className="w-3.5 h-3.5 text-[#DF4601]" />
            {step.tag}
          </span>
        </div>
        <h3 className="text-lg sm:text-xl font-bold text-[#182848] leading-tight">
          {step.title}
        </h3>
        <p className="text-sm text-slate-600 leading-relaxed">
          {step.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function HowItWorksSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 70%", "end 40%"],
  });

  // Thresholds for the 4 steps along scroll progress
  // Step 1: 0 -> 0.05
  // Step 2: 0.28 -> 0.36
  // Step 3: 0.60 -> 0.68
  // Step 4: 0.90 -> 0.98
  const stepThresholds = [
    { start: 0, end: 0.05 },
    { start: 0.28, end: 0.36 },
    { start: 0.60, end: 0.68 },
    { start: 0.90, end: 0.98 },
  ];

  // Desktop horizontal line width from 0% to 100% of the line container (spanning step 1 to step 4 center)
  const desktopLineWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  // Mobile vertical line height from 0% to 100%
  const mobileLineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="how-it-works"
      data-webild-section="HowItWorks"
      className="py-20 lg:py-28 bg-[#f8fafc] border-t border-b border-slate-200 overflow-hidden relative"
      ref={containerRef}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20 space-y-4">
          <span className="text-xs font-extrabold text-[#DF4601] uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-orange-100/80 border border-orange-200 inline-block">
            Simple 4-Step Process
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#182848] tracking-tight">
            How it works
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
            From our first 15-minute call to final launch, everything is transparent, agreed upon upfront, and delivered in your name.
          </p>
        </div>

        {/* DESKTOP HORIZONTAL TIMELINE (md:block) */}
        <div className="hidden md:block relative mb-8">
          {/* Timeline connecting line behind circles */}
          <div className="absolute top-6 left-[12.5%] right-[12.5%] h-1 bg-slate-200 rounded-full z-0" />
          
          {/* Animated orange drawing line */}
          {!shouldReduceMotion ? (
            <motion.div
              style={{ width: desktopLineWidth }}
              className="absolute top-6 left-[12.5%] max-w-[75%] h-1 bg-[#DF4601] rounded-full z-0 origin-left shadow-[0_0_8px_rgba(223,46,1,0.6)]"
            />
          ) : (
            <div className="absolute top-6 left-[12.5%] right-[12.5%] h-1 bg-[#DF4601] rounded-full z-0" />
          )}

          {/* Numbered Circles Row */}
          <div className="grid grid-cols-4 gap-6 lg:gap-8 relative z-10 mb-8">
            {STEPS.map((step, idx) => (
              <div key={step.number} className="flex flex-col items-center">
                <AnimatedStepCircle
                  number={step.number}
                  progress={scrollYProgress}
                  startThreshold={stepThresholds[idx].start}
                  endThreshold={stepThresholds[idx].end}
                  shouldReduceMotion={shouldReduceMotion}
                />
              </div>
            ))}
          </div>

          {/* Cards Row */}
          <div className="grid grid-cols-4 gap-6 lg:gap-8">
            {STEPS.map((step, idx) => (
              <AnimatedStepCard
                key={step.number}
                step={step}
                progress={scrollYProgress}
                startThreshold={stepThresholds[idx].start}
                endThreshold={stepThresholds[idx].end}
                shouldReduceMotion={shouldReduceMotion}
              />
            ))}
          </div>
        </div>

        {/* MOBILE VERTICAL TIMELINE (md:hidden) */}
        <div className="block md:hidden relative pl-14 space-y-8">
          {/* Vertical gray line track */}
          <div className="absolute left-6 top-6 bottom-6 w-1 bg-slate-200 rounded-full z-0 -translate-x-1/2" />

          {/* Vertical animated orange drawing line */}
          {!shouldReduceMotion ? (
            <motion.div
              style={{ height: mobileLineHeight }}
              className="absolute left-6 top-6 max-h-[calc(100%-3rem)] w-1 bg-[#DF4601] rounded-full z-0 -translate-x-1/2 origin-top shadow-[0_0_8px_rgba(223,46,1,0.6)]"
            />
          ) : (
            <div className="absolute left-6 top-6 bottom-6 w-1 bg-[#DF4601] rounded-full z-0 -translate-x-1/2" />
          )}

          {STEPS.map((step, idx) => (
            <div key={step.number} className="relative space-y-3">
              {/* Step circle fixed on the left vertical line */}
              <div className="absolute -left-14 top-0 -translate-x-0 z-10">
                <AnimatedStepCircle
                  number={step.number}
                  progress={scrollYProgress}
                  startThreshold={stepThresholds[idx].start}
                  endThreshold={stepThresholds[idx].end}
                  shouldReduceMotion={shouldReduceMotion}
                />
              </div>

              {/* Step Card */}
              <AnimatedStepCard
                step={step}
                progress={scrollYProgress}
                startThreshold={stepThresholds[idx].start}
                endThreshold={stepThresholds[idx].end}
                shouldReduceMotion={shouldReduceMotion}
              />
            </div>
          ))}
        </div>

        {/* CALL TO ACTION BOTTOM STRIP */}
        <div className="mt-16 text-center">
          <a
            href="tel:8654454065"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#DF4601] hover:bg-[#c63e01] text-white font-bold text-base shadow-lg shadow-orange-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <PhoneCall className="w-5 h-5" />
            <span>Book Your Free 15-Minute Call — (865) 445-4065</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
