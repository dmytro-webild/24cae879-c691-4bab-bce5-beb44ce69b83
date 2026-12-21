import React, { useState, useEffect, useRef } from "react";
import { ArrowRight, Phone, MapPin, Globe, Star, Search } from "lucide-react";

export default function HeroDigiSuite2027() {
  // Eastern business hours status badge state
  const [isCoryLineOpen, setIsCoryLineOpen] = useState(false);

  // Animation states for 3D assembly
  const [stage, setStage] = useState<"initial" | "assembled">("initial");
  const [year, setYear] = useState("2026");
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Mouse tilt offsets (desktop)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Scroll offset for first 300px drift & label fade-in
  const [scrollProgress, setScrollProgress] = useState(0);

  // Active city grid map pin accent index
  const [activePinIndex, setActivePinIndex] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);

  // Pre-defined city street grid map pin coordinates (percent values - right side & background edges to avoid text overlap)
  const gridPins = [
    { x: 68, y: 18 },
    { x: 84, y: 22 },
    { x: 76, y: 68 },
    { x: 92, y: 62 },
    { x: 64, y: 82 },
    { x: 88, y: 38 },
    { x: 94, y: 85 },
    { x: 72, y: 45 },
  ];

  // 1. Check Eastern Business Hours (Mon-Sat 8am - 7pm ET)
  useEffect(() => {
    const checkHours = () => {
      try {
        const now = new Date();
        const formatter = new Intl.DateTimeFormat("en-US", {
          timeZone: "America/New_York",
          weekday: "short",
          hour: "numeric",
          minute: "numeric",
          hour12: false,
        });
        const parts = formatter.formatToParts(now);
        let weekday = "";
        let hour = 0;
        let minute = 0;
        for (const p of parts) {
          if (p.type === "weekday") weekday = p.value;
          if (p.type === "hour") hour = parseInt(p.value, 10);
          if (p.type === "minute") minute = parseInt(p.value, 10);
        }
        const isMonToSat = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].includes(weekday);
        const isOpenWindow =
          (hour > 8 || (hour === 8 && minute >= 0)) &&
          (hour < 19 || (hour === 19 && minute === 0));
        setIsCoryLineOpen(isMonToSat && isOpenWindow);
      } catch {
        const d = new Date();
        const day = d.getDay();
        const h = d.getHours();
        setIsCoryLineOpen(day >= 1 && day <= 6 && h >= 8 && h < 19);
      }
    };

    checkHours();
    const interval = setInterval(checkHours, 60000);
    return () => clearInterval(interval);
  }, []);

  // 2. Map pin accent interval (lights up every few seconds)
  useEffect(() => {
    const pinInterval = setInterval(() => {
      setActivePinIndex((prev) => (prev + 1) % gridPins.length);
    }, 2800);
    return () => clearInterval(pinInterval);
  }, [gridPins.length]);

  // 3. Detect reduced motion and orchestrate load assembly sequence
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    if (mediaQuery.matches) {
      setStage("assembled");
      setYear("2027");
      return;
    }

    // Split after 0.5s
    const splitTimer = setTimeout(() => {
      setStage("assembled");
    }, 500);

    // Roll year 2026 -> 2027 as last panel locks in around 2.8s
    const yearTimer = setTimeout(() => {
      setYear("2027");
    }, 2800);

    return () => {
      clearTimeout(splitTimer);
      clearTimeout(yearTimer);
    };
  }, []);

  // 4. Track mouse position for desktop gentle tilt (max 8 degrees)
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    // Normalized -0.5 to 0.5
    const normX = (e.clientX - centerX) / rect.width;
    const normY = (e.clientY - centerY) / rect.height;
    setMousePos({
      x: Math.max(-0.5, Math.min(0.5, normX)),
      y: Math.max(-0.5, Math.min(0.5, normY)),
    });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  // 5. Track window scroll for first 300px drift & label fade-in
  useEffect(() => {
    if (prefersReducedMotion) return;
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      const progress = Math.min(1, Math.max(0, currentScroll / 300));
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [prefersReducedMotion]);

  // Scroll to Stack section helper
  const handleStartStackClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById("featured-package");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = "/black-friday-stack";
    }
  };

  // Tilt degrees (max 8 deg)
  const rotateY = mousePos.x * 16; // -8 to +8
  const rotateX = -mousePos.y * 16; // -8 to +8

  return (
    <section
      id="hero"
      data-webild-section="Hero"
      className="relative w-full min-h-[90vh] bg-[#182848] text-white flex items-center overflow-hidden py-16 lg:py-24 border-b border-white/10"
    >
      {/* BACKGROUND: Navy city street grid with intermittent glowing orange map pins */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* SVG Street Grid Pattern */}
        <svg
          className="w-full h-full opacity-20"
          xmlns="http://www.w3.org/2000/svg"
          width="100%"
          height="100%"
        >
          <defs>
            <pattern
              id="city-grid"
              width="80"
              height="80"
              patternUnits="userSpaceOnUse"
            >
              {/* Main street lines */}
              <path
                d="M 80 0 L 0 0 0 80"
                fill="none"
                stroke="#3b5998"
                strokeWidth="1.5"
              />
              {/* Secondary block lines */}
              <path
                d="M 40 0 L 40 80 M 0 40 L 80 40"
                fill="none"
                stroke="#2a3e68"
                strokeWidth="0.75"
                strokeDasharray="4 4"
              />
              {/* Diagonal avenue accents */}
              <path
                d="M 0 0 L 80 80"
                fill="none"
                stroke="#1e2e4f"
                strokeWidth="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#city-grid)" />
        </svg>

        {/* Soft radial overlay for center focus */}
        <div className="absolute inset-0 bg-radial from-transparent via-[#182848]/60 to-[#182848]" />

        {/* Glowing Orange Map Pins popping up softly on the grid */}
        {gridPins.map((pin, idx) => {
          const isActive = idx === activePinIndex;
          return (
            <div
              key={idx}
              className="absolute transition-all duration-1000 transform -translate-x-1/2 -translate-y-1/2"
              style={{
                left: `${pin.x}%`,
                top: `${pin.y}%`,
                opacity: isActive ? 0.85 : 0.08,
                scale: isActive ? 1.2 : 0.8,
              }}
            >
              <div className="relative flex items-center justify-center">
                {isActive && (
                  <span className="absolute w-8 h-8 rounded-full bg-[#DF4601]/40 animate-ping" />
                )}
                <div className="w-3.5 h-3.5 rounded-full bg-[#DF4601] shadow-[0_0_12px_#DF4601] flex items-center justify-center">
                  <MapPin className="w-2.5 h-2.5 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* LEFT COLUMN: Text Content */}
          <div className="lg:col-span-6 space-y-7 text-left">
            
            {/* Small Eyebrow Line */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs sm:text-sm text-slate-200 font-medium tracking-wide">
              <span>DigiSuite 2027 · Baltimore, MD · Serving small businesses nationwide</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1]">
              Your business is better than it looks online.
            </h1>

            {/* Subhead */}
            <p className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed">
              We build the website, Google profile and ads that make a small business look and work like the pro it already is. Suited for business in 2027.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <a
                href="#featured-package"
                onClick={handleStartStackClick}
                className="btn-primary bg-[#DF4601] hover:bg-[#c33d01] text-white px-7 py-4 rounded-xl font-extrabold text-base shadow-xl transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Start my Stack: $748</span>
                <ArrowRight className="w-5 h-5" />
              </a>

              <a
                href="tel:+18654454065"
                className="px-7 py-4 rounded-xl bg-transparent border-2 border-white/80 hover:border-white text-white font-bold text-base inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-5 h-5 text-[#DF4601]" />
                <span>Call (865) 445-4065</span>
              </a>
            </div>

            {/* Payment terms line */}
            <p className="text-xs text-slate-300 font-medium">
              $374 to start, $374 at launch. You own everything we build.
            </p>

            {/* Dynamic Status Badge (Eastern Time) */}
            <div className="pt-1">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs text-slate-200 font-medium shadow-sm">
                <span
                  className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                    isCoryLineOpen
                      ? "bg-[#DF4601] shadow-[0_0_8px_#DF4601] animate-pulse"
                      : "bg-slate-400"
                  }`}
                />
                <span>
                  {isCoryLineOpen
                    ? "Cory's line is open now"
                    : "Lines open Mon–Sat, 8am–7pm ET"}
                </span>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: 3D Animated Assembly */}
          <div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="lg:col-span-6 relative flex items-center justify-center min-h-[440px] sm:min-h-[500px]"
          >
            {/* Rolling Year Counter in Top Corner of 3D Area */}
            <div className="absolute top-0 right-2 sm:right-6 z-30 select-none">
              <div className="text-5xl sm:text-6xl lg:text-7xl font-extralight tracking-widest text-white/30 font-mono transition-all duration-700">
                {year}
              </div>
            </div>

            {/* 3D Perspective Stage */}
            <div
              className="relative w-full max-w-lg aspect-[4/3] flex items-center justify-center"
              style={{
                perspective: "1200px",
              }}
            >
              {/* Interactive 3D Stack Container */}
              <div
                className="relative w-full h-full flex items-center justify-center transition-transform duration-300 ease-out"
                style={{
                  transformStyle: "preserve-3d",
                  transform: prefersReducedMotion
                    ? "rotateX(12deg) rotateY(-10deg)"
                    : `rotateX(${12 + rotateX}deg) rotateY(${-10 + rotateY}deg)`,
                }}
              >
                {/* -------------------------------------------------------------
                    PHASE 0: Flat gray business card floating (Page load 0s..0.5s)
                   ------------------------------------------------------------- */}
                {stage === "initial" && !prefersReducedMotion && (
                  <div
                    className="absolute w-72 h-44 rounded-xl bg-gradient-to-br from-slate-400 via-slate-500 to-slate-600 border border-white/30 shadow-2xl p-5 flex flex-col justify-between transition-all duration-500"
                    style={{
                      transform: "translateZ(0px)",
                    }}
                  >
                    <div className="w-10 h-10 rounded-lg bg-slate-300/40" />
                    <div className="space-y-2">
                      <div className="w-32 h-3.5 bg-slate-200/50 rounded" />
                      <div className="w-20 h-2 bg-slate-300/40 rounded" />
                    </div>
                  </div>
                )}

                {/* -------------------------------------------------------------
                    PHASE 1: 3 Separate Glossy Deep Navy Panels (>0.5s)
                   ------------------------------------------------------------- */}
                {(stage === "assembled" || prefersReducedMotion) && (
                  <div
                    className="relative w-full h-full flex items-center justify-center"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    
                    {/* PANEL 1: Website Browser Window (Back / Top) */}
                    <div
                      className="absolute w-[280px] sm:w-[320px] rounded-xl bg-[#0c1628]/95 border border-[#DF4601]/50 shadow-[0_0_25px_rgba(223,70,1,0.25)] text-white backdrop-blur-md transition-all duration-1000 ease-out"
                      style={{
                        transform: prefersReducedMotion
                          ? "translate3d(-25px, -50px, 0px)"
                          : `translate3d(${-20 + mousePos.x * -12}px, ${
                              -45 - scrollProgress * 30 + mousePos.y * -12
                            }px, ${10 - scrollProgress * 20}px)`,
                        transformStyle: "preserve-3d",
                      }}
                    >
                      {/* Edge tracing glow effect */}
                      <div className="absolute inset-0 rounded-xl pointer-events-none border border-[#DF4601] opacity-75 shadow-[inset_0_0_10px_rgba(223,70,1,0.3)]" />
                      
                      {/* Browser Bar */}
                      <div className="px-3.5 py-2.5 bg-white/5 border-b border-white/10 flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-slate-500" />
                          <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                          <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                        </div>
                        <div className="bg-white/10 text-[10px] text-slate-300 px-3 py-0.5 rounded-md font-mono flex items-center gap-1">
                          <Globe className="w-3 h-3 text-[#DF4601]" />
                          <span>yourbusiness.com</span>
                        </div>
                      </div>

                      {/* Mock Website Page Content */}
                      <div className="p-4 space-y-3">
                        <div className="flex items-center justify-between border-b border-white/10 pb-2">
                          <div className="h-3 w-20 bg-white/30 rounded" />
                          <div className="h-2 w-12 bg-white/20 rounded" />
                        </div>
                        <div className="space-y-1.5 pt-1">
                          <div className="h-3 w-40 bg-[#DF4601] rounded" />
                          <div className="h-2 w-32 bg-white/40 rounded" />
                        </div>
                        <div className="pt-2 flex items-center gap-2">
                          <div className="h-6 w-20 bg-[#DF4601] rounded text-[10px] font-bold text-white flex items-center justify-center">
                            Start Stack
                          </div>
                          <div className="h-6 w-16 bg-white/10 rounded" />
                        </div>
                      </div>

                      {/* Drift Label for Panel 1 */}
                      <div
                        className="absolute -top-3 -right-16 sm:-right-20 bg-[#DF4601] text-white text-[11px] font-bold px-2.5 py-1 rounded-md shadow-lg transition-opacity duration-300"
                        style={{
                          opacity: prefersReducedMotion ? 1 : Math.max(0, (scrollProgress - 0.1) * 1.25),
                        }}
                      >
                        Website
                      </div>
                    </div>

                    {/* PANEL 2: Local Map Listing Card (Middle) */}
                    <div
                      className="absolute w-[270px] sm:w-[310px] rounded-xl bg-[#0e1a30]/95 border border-[#DF4601]/50 shadow-[0_0_25px_rgba(223,70,1,0.3)] text-white backdrop-blur-md transition-all duration-1000 ease-out"
                      style={{
                        transform: prefersReducedMotion
                          ? "translate3d(0px, 0px, 40px)"
                          : `translate3d(${mousePos.x * 0}px, ${
                              mousePos.y * 0
                            }px, 35px)`,
                        transformStyle: "preserve-3d",
                      }}
                    >
                      {/* Edge tracing glow effect */}
                      <div className="absolute inset-0 rounded-xl pointer-events-none border border-[#DF4601] opacity-85 shadow-[inset_0_0_10px_rgba(223,70,1,0.35)]" />

                      <div className="p-4 space-y-3">
                        {/* Map Snippet Header */}
                        <div className="relative h-16 rounded-lg bg-slate-800/80 overflow-hidden border border-white/10 flex items-center justify-center">
                          {/* Map road lines background */}
                          <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#3b5998_1px,transparent_1px)] [background-size:8px_8px]" />
                          <div className="relative flex items-center gap-2 bg-[#182848]/90 px-3 py-1.5 rounded-full border border-[#DF4601]/40 shadow-md">
                            <MapPin className="w-4 h-4 text-[#DF4601]" />
                            <span className="text-xs font-bold text-white">Your Local Business</span>
                          </div>
                        </div>

                        {/* Stars & Details */}
                        <div className="flex items-center justify-between pt-1">
                          <div className="space-y-1">
                            <div className="flex items-center gap-1 text-amber-400">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                              ))}
                            </div>
                            <div className="text-[11px] text-slate-300 font-medium">Google Business Profile</div>
                          </div>
                          <div className="bg-[#DF4601] text-white text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 shadow">
                            <Phone className="w-3 h-3" />
                            <span>Call</span>
                          </div>
                        </div>
                      </div>

                      {/* Drift Label for Panel 2 */}
                      <div
                        className="absolute top-1/2 -left-28 sm:-left-36 -translate-y-1/2 bg-[#DF4601] text-white text-[11px] font-bold px-2.5 py-1 rounded-md shadow-lg transition-opacity duration-300"
                        style={{
                          opacity: prefersReducedMotion ? 1 : Math.max(0, (scrollProgress - 0.1) * 1.25),
                        }}
                      >
                        Google Business Profile
                      </div>
                    </div>

                    {/* PANEL 3: Search Ad Card (Front / Bottom) */}
                    <div
                      className="absolute w-[280px] sm:w-[320px] rounded-xl bg-[#0c1628]/95 border border-[#DF4601]/60 shadow-[0_0_30px_rgba(223,70,1,0.35)] text-white backdrop-blur-md transition-all duration-1000 ease-out"
                      style={{
                        transform: prefersReducedMotion
                          ? "translate3d(25px, 50px, 80px)"
                          : `translate3d(${20 + mousePos.x * 12}px, ${
                              45 + scrollProgress * 30 + mousePos.y * 12
                            }px, ${60 + scrollProgress * 20}px)`,
                        transformStyle: "preserve-3d",
                      }}
                    >
                      {/* Edge tracing glow effect */}
                      <div className="absolute inset-0 rounded-xl pointer-events-none border border-[#DF4601] opacity-90 shadow-[inset_0_0_12px_rgba(223,70,1,0.4)]" />

                      <div className="p-4 space-y-2.5">
                        {/* Header with Ad Label */}
                        <div className="flex items-center gap-2">
                          <span className="bg-[#DF4601] text-white text-[10px] font-black px-1.5 py-0.5 rounded uppercase tracking-wider">
                            Ad
                          </span>
                          <span className="text-[11px] text-slate-300 font-mono">www.yourbusiness.com/official</span>
                        </div>

                        {/* Search Ad Headline */}
                        <div className="text-xs sm:text-sm font-bold text-white flex items-center gap-1.5">
                          <Search className="w-3.5 h-3.5 text-[#DF4601] shrink-0" />
                          <span>Your Business — 2027 Official Site</span>
                        </div>

                        {/* Ad Snippet Text */}
                        <p className="text-[11px] text-slate-300 leading-tight">
                          Modern website, Google profile &amp; search ads setup for your business.
                        </p>
                      </div>

                      {/* Drift Label for Panel 3 */}
                      <div
                        className="absolute -bottom-3 -right-16 sm:-right-20 bg-[#DF4601] text-white text-[11px] font-bold px-2.5 py-1 rounded-md shadow-lg transition-opacity duration-300"
                        style={{
                          opacity: prefersReducedMotion ? 1 : Math.max(0, (scrollProgress - 0.1) * 1.25),
                        }}
                      >
                        Google Ads
                      </div>
                    </div>

                  </div>
                )}

              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
