import React, { useState, useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { Sparkles, Building, CheckCircle, ShieldCheck } from "lucide-react";

export default function BuiltForOurBusinessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.3, once: false });
  const shouldReduceMotion = useReducedMotion();

  // Mouse position for interactive 3D tilt
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || shouldReduceMotion) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const px = mouseX / width;
    const py = mouseY / height;

    // Tilt angle ranges between -18deg and 18deg
    const rY = (px - 0.5) * 28;
    const rX = (0.5 - py) * 28;

    setRotateX(rX);
    setRotateY(rY);
    setGlarePos({ x: px * 100, y: py * 100 });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
    setGlarePos({ x: 50, y: 50 });
  };

  return (
    <section
      ref={sectionRef}
      id="built-for-our-business"
      data-webild-section="BuiltForOurBusinessSection"
      className="relative w-full py-16 sm:py-24 lg:py-28 bg-[#182848] text-white overflow-hidden border-y border-slate-800"
    >
      {/* Deep Navy Radial Ambient Lights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-600/15 via-[#DF4601]/10 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-[#DF4601]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0 left-10 w-80 h-80 bg-slate-700/20 rounded-full blur-3xl pointer-events-none" />

      {/* Grid Pattern Overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          backgroundImage:
            "radial-[#ffffff] 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT COLUMN: Text Copy */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              animate={isInView || shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#DF4601] text-white text-xs sm:text-sm font-extrabold uppercase tracking-wider shadow-lg"
            >
              <Building className="w-4 h-4" />
              <span>Real-World Operations</span>
            </motion.div>

            <motion.h2
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              animate={isInView || shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight"
            >
              We built it for our own business first.
            </motion.h2>

            <motion.div
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              animate={isInView || shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="space-y-4 text-slate-200 text-base sm:text-lg leading-relaxed font-normal"
            >
              <p>
                DigiSuite 2027 is run by Cory Clarke, who also owns HCOB Property Services, a Baltimore cleaning and cleanout company. Everything we sell, we built and run for HCOB first: the website, the Google profile, the ads, the follow-up. This page is the same system, pointed at your business.
              </p>
            </motion.div>

            {/* Feature highlights without ratings or numbers */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              animate={isInView || shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3"
            >
              <div className="flex items-center gap-3 bg-slate-900/60 border border-slate-700/80 rounded-xl p-3.5 backdrop-blur-sm">
                <div className="w-8 h-8 rounded-lg bg-[#DF4601]/20 border border-[#DF4601]/40 flex items-center justify-center shrink-0">
                  <CheckCircle className="w-4 h-4 text-[#DF4601]" />
                </div>
                <span className="text-sm font-semibold text-slate-200">
                  Tested in live daily service operations
                </span>
              </div>

              <div className="flex items-center gap-3 bg-slate-900/60 border border-slate-700/80 rounded-xl p-3.5 backdrop-blur-sm">
                <div className="w-8 h-8 rounded-lg bg-[#DF4601]/20 border border-[#DF4601]/40 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4 text-[#DF4601]" />
                </div>
                <span className="text-sm font-semibold text-slate-200">
                  Zero guesswork or unproven concepts
                </span>
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Tilting 3D Frame with Rising Arrow Steps Mark Logo */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            {/* 3D Perspective Wrapper */}
            <div
              className="w-full max-w-md cursor-pointer select-none"
              style={{ perspective: "1000px" }}
            >
              <motion.div
                ref={cardRef}
                onMouseMove={handleMouseMove}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                animate={
                  isHovered || shouldReduceMotion
                    ? {
                        rotateX: rotateX,
                        rotateY: rotateY,
                        scale: isHovered ? 1.02 : 1,
                      }
                    : {
                        rotateX: [0, 4, 0, -4, 0],
                        rotateY: [0, -6, 0, 6, 0],
                        scale: 1,
                      }
                }
                transition={
                  isHovered
                    ? { type: "spring", stiffness: 300, damping: 25 }
                    : { duration: 8, repeat: Infinity, ease: "easeInOut" }
                }
                style={{ transformStyle: "preserve-3d" }}
                className="relative bg-gradient-to-br from-slate-900/90 via-[#182848] to-slate-950/95 border-2 border-[#DF4601]/50 rounded-3xl p-8 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.6),0_0_30px_rgba(223,70,1,0.25)] backdrop-blur-md overflow-hidden group"
              >
                {/* Edge Light Orange Highlight */}
                <div className="absolute inset-0 rounded-3xl pointer-events-none border border-orange-500/30 group-hover:border-[#DF4601] transition-colors" />

                {/* Dynamic Glare Overlay */}
                <div
                  className="absolute inset-0 pointer-events-none rounded-3xl transition-opacity duration-300"
                  style={{
                    background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255, 255, 255, 0.18) 0%, rgba(255, 255, 255, 0) 60%)`,
                    opacity: isHovered ? 1 : 0.4,
                  }}
                />

                {/* Subtle Inner Corner Tech Marks */}
                <div className="absolute top-4 left-4 w-3 h-3 border-t-2 border-l-2 border-[#DF4601]/60" />
                <div className="absolute top-4 right-4 w-3 h-3 border-t-2 border-r-2 border-[#DF4601]/60" />
                <div className="absolute bottom-4 left-4 w-3 h-3 border-b-2 border-l-2 border-[#DF4601]/60" />
                <div className="absolute bottom-4 right-4 w-3 h-3 border-b-2 border-r-2 border-[#DF4601]/60" />

                {/* 3D Visual Content Stage */}
                <div
                  className="flex flex-col items-center justify-center space-y-6 py-6"
                  style={{ transform: "translateZ(40px)" }}
                >
                  {/* Rising Arrow Steps Mark Logo Graphic */}
                  <div
                    className="relative w-44 h-44 sm:w-52 sm:h-52 flex items-center justify-center"
                    style={{ transform: "translateZ(30px)" }}
                  >
                    {/* Glowing Backdrop Ring */}
                    <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#DF4601]/30 via-orange-500/20 to-blue-500/20 blur-xl animate-pulse" />

                    {/* SVG Rising Arrow Steps Mark Logo */}
                    <svg
                      viewBox="0 0 200 200"
                      className="w-full h-full drop-shadow-[0_10px_20px_rgba(223,70,1,0.4)]"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <defs>
                        {/* Step Gradients */}
                        <linearGradient id="step1Grad" x1="0%" y1="100%" x2="0%" y2="0%">
                          <stop offset="0%" stopColor="#0F172A" />
                          <stop offset="100%" stopColor="#DF4601" />
                        </linearGradient>

                        <linearGradient id="step2Grad" x1="0%" y1="100%" x2="0%" y2="0%">
                          <stop offset="0%" stopColor="#182848" />
                          <stop offset="100%" stopColor="#EA580C" />
                        </linearGradient>

                        <linearGradient id="step3Grad" x1="0%" y1="100%" x2="0%" y2="0%">
                          <stop offset="0%" stopColor="#DF4601" />
                          <stop offset="100%" stopColor="#F97316" />
                        </linearGradient>

                        <linearGradient id="arrowGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#FF7A00" />
                          <stop offset="50%" stopColor="#FFD15C" />
                          <stop offset="100%" stopColor="#FFFFFF" />
                        </linearGradient>

                        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                          <feGaussianBlur stdDeviation="4" result="blur" />
                          <feComposite in="SourceGraphic" in2="blur" operator="over" />
                        </filter>
                      </defs>

                      {/* Step 1: Base Pillar Left */}
                      <rect
                        x="32"
                        y="125"
                        width="24"
                        height="45"
                        rx="5"
                        fill="url(#step1Grad)"
                        stroke="#DF4601"
                        strokeWidth="1.5"
                        opacity="0.9"
                      />

                      {/* Step 2: Middle Pillar */}
                      <rect
                        x="66"
                        y="95"
                        width="24"
                        height="75"
                        rx="5"
                        fill="url(#step2Grad)"
                        stroke="#FF7A00"
                        strokeWidth="1.5"
                        opacity="0.95"
                      />

                      {/* Step 3: Tall Pillar Right */}
                      <rect
                        x="100"
                        y="65"
                        width="24"
                        height="105"
                        rx="5"
                        fill="url(#step3Grad)"
                        stroke="#FFD15C"
                        strokeWidth="1.5"
                      />

                      {/* Step 4: Top Pillar Launch Pad */}
                      <rect
                        x="134"
                        y="35"
                        width="24"
                        height="135"
                        rx="5"
                        fill="url(#arrowGrad)"
                        stroke="#FFFFFF"
                        strokeWidth="2"
                        filter="url(#glow)"
                      />

                      {/* Dynamic Ascending / Rising Arrow Trail */}
                      <path
                        d="M32 145 C 65 130, 95 90, 148 44"
                        stroke="url(#arrowGrad)"
                        strokeWidth="6"
                        strokeLinecap="round"
                        filter="url(#glow)"
                      />

                      {/* Rising Arrow Head (Pointing Up-Right 45 deg) */}
                      <path
                        d="M125 35 L 165 35 L 165 75 L 152 62 L 137 77 L 123 63 L 138 48 Z"
                        fill="url(#arrowGrad)"
                        filter="url(#glow)"
                      />

                      {/* Rising Arrow Sparkle Dots along path */}
                      <circle cx="50" cy="138" r="3" fill="#FFFFFF" opacity="0.8" />
                      <circle cx="85" cy="110" r="3.5" fill="#FFFFFF" opacity="0.9" />
                      <circle cx="120" cy="78" r="4" fill="#FFFFFF" />
                    </svg>
                  </div>

                  {/* Brand Mark Label */}
                  <div
                    className="text-center space-y-1"
                    style={{ transform: "translateZ(20px)" }}
                  >
                    <div className="text-xl font-extrabold tracking-widest text-white uppercase">
                      DigiSuite <span className="text-[#DF4601]">2027</span>
                    </div>
                    <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      HCOB Proven Tech System
                    </div>
                  </div>
                </div>

                {/* 3D Shadow Layer */}
                <div
                  className="absolute inset-0 rounded-3xl bg-black/40 pointer-events-none -z-10"
                  style={{ transform: "translateZ(-20px)" }}
                />
              </motion.div>
            </div>

            {/* Caption below 3D Frame */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
              animate={isInView || shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-6 text-center"
            >
              <div className="inline-flex items-center gap-2 bg-slate-900/90 border border-slate-700/80 px-4 py-2 rounded-full shadow-lg text-xs sm:text-sm font-bold text-slate-200">
                <Sparkles className="w-4 h-4 text-[#DF4601] shrink-0" />
                <span>Built while running a real business. Not theory.</span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
