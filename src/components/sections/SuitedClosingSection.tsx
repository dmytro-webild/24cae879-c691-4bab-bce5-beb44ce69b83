import React, { useState, useEffect, useRef } from "react";
import { ArrowRight, Phone, MapPin, Globe, Star, Search, Sparkles } from "lucide-react";

export default function SuitedClosingSection() {
  const [inView, setInView] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [activePinIndex, setActivePinIndex] = useState(0);

  const sectionRef = useRef<HTMLDivElement>(null);
  const stackContainerRef = useRef<HTMLDivElement>(null);

  // Pre-defined city street grid map pin coordinates (percent values)
  const gridPins = [
    { x: 15, y: 30 },
    { x: 75, y: 22 },
    { x: 30, y: 75 },
    { x: 85, y: 68 },
    { x: 20, y: 82 },
    { x: 62, y: 35 },
  ];

  // 1. Detect IntersectionObserver for scroll reassembly trigger
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    if (mediaQuery.matches) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.25 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // 2. Map pin accent pulse interval
  useEffect(() => {
    const pinInterval = setInterval(() => {
      setActivePinIndex((prev) => (prev + 1) % gridPins.length);
    }, 2500);
    return () => clearInterval(pinInterval);
  }, [gridPins.length]);

  // 3. Track mouse position for gentle 3D tilt
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !stackContainerRef.current) return;
    const rect = stackContainerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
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

  const handleStartStackClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById("featured-package");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = "/black-friday-stack";
    }
  };

  const rotateY = mousePos.x * 16;
  const rotateX = -mousePos.y * 16;

  return (
    <section
      ref={sectionRef}
      id="suited-2027-closing"
      data-webild-section="ClosingSection"
      className="relative w-full min-h-screen bg-[#182848] text-white flex flex-col justify-center items-center overflow-hidden py-20 lg:py-28 border-t border-b border-white/10"
    >
      {/* BACKGROUND: Navy city street grid with glowing orange map pins */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <svg
          className="w-full h-full opacity-20"
          xmlns="http://www.w3.org/2000/svg"
          width="100%"
          height="100%"
        >
          <defs>
            <pattern
              id="closing-city-grid"
              width="80"
              height="80"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 80 0 L 0 0 0 80"
                fill="none"
                stroke="#3b5998"
                strokeWidth="1.5"
              />
              <path
                d="M 40 0 L 40 80 M 0 40 L 80 40"
                fill="none"
                stroke="#2a3e68"
                strokeWidth="0.75"
                strokeDasharray="4 4"
              />
              <path
                d="M 0 0 L 80 80"
                fill="none"
                stroke="#1e2e4f"
                strokeWidth="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#closing-city-grid)" />
        </svg>

        {/* Soft radial overlay */}
        <div className="absolute inset-0 bg-radial from-transparent via-[#182848]/70 to-[#182848]" />

        {/* Glowing Map Pins */}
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 flex flex-col items-center">
        
        {/* Top Eyebrow Tag */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs sm:text-sm text-slate-200 font-medium tracking-wide mb-6 backdrop-blur-sm">
          <Sparkles className="w-3.5 h-3.5 text-[#DF4601]" />
          <span>DigiSuite 2027 · Baltimore, MD · Serving small businesses nationwide</span>
        </div>

        {/* Main Headline */}
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white text-center tracking-tight leading-[1.1] max-w-4xl mx-auto mb-4">
          Get your business suited for 2027.
        </h2>

        {/* Subhead */}
        <p className="text-base sm:text-lg text-slate-300 text-center max-w-2xl mx-auto mb-12 leading-relaxed">
          Lock in your complete website, Google profile, and Google search ad setup. Designed, launched, and handed over in your name.
        </p>

        {/* 3D STACK REASSEMBLY STAGE */}
        <div
          ref={stackContainerRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative w-full max-w-lg aspect-[4/3] flex items-center justify-center mb-12 select-none"
        >
          {/* Background Year Stamp */}
          <div className="absolute top-0 right-2 sm:right-6 z-0 pointer-events-none">
            <div className="text-6xl sm:text-7xl lg:text-8xl font-extralight tracking-widest text-white/15 font-mono">
              2027
            </div>
          </div>

          {/* Perspective Container */}
          <div
            className="relative w-full h-full flex items-center justify-center"
            style={{ perspective: "1200px" }}
          >
            {/* Interactive 3D Stack */}
            <div
              className="relative w-full h-full flex items-center justify-center transition-transform duration-300 ease-out"
              style={{
                transformStyle: "preserve-3d",
                transform: prefersReducedMotion
                  ? "rotateX(12deg) rotateY(-10deg)"
                  : `rotateX(${12 + rotateX}deg) rotateY(${-10 + rotateY}deg)`,
              }}
            >
              {/* PANEL 1: Website Browser Window (Back / Top) */}
              <div
                className="absolute w-[280px] sm:w-[320px] rounded-xl bg-[#0c1628]/95 border border-[#DF4601] shadow-[0_0_30px_rgba(223,70,1,0.35)] text-white backdrop-blur-md transition-all duration-1000 ease-out"
                style={{
                  transform: inView
                    ? `translate3d(${-20 + mousePos.x * -12}px, ${-45 + mousePos.y * -12}px, 10px)`
                    : `translate3d(-60px, -90px, -40px)`,
                  opacity: inView ? 1 : 0.4,
                  transformStyle: "preserve-3d",
                }}
              >
                {/* Edge tracing glow effect */}
                <div className="absolute inset-0 rounded-xl pointer-events-none border border-[#DF4601] opacity-90 shadow-[inset_0_0_12px_rgba(223,70,1,0.4)]" />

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

                {/* Content */}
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

                {/* Label */}
                <div className="absolute -top-3 -right-12 sm:-right-16 bg-[#DF4601] text-white text-[11px] font-bold px-2.5 py-1 rounded-md shadow-lg border border-white/20">
                  Website
                </div>
              </div>

              {/* PANEL 2: Local Map Listing Card (Middle) */}
              <div
                className="absolute w-[270px] sm:w-[310px] rounded-xl bg-[#0e1a30]/95 border border-[#DF4601] shadow-[0_0_35px_rgba(223,70,1,0.4)] text-white backdrop-blur-md transition-all duration-1000 ease-out"
                style={{
                  transform: inView
                    ? `translate3d(${mousePos.x * 0}px, ${mousePos.y * 0}px, 35px)`
                    : `translate3d(0px, 0px, 0px)`,
                  opacity: inView ? 1 : 0.6,
                  transformStyle: "preserve-3d",
                }}
              >
                {/* Edge tracing glow effect */}
                <div className="absolute inset-0 rounded-xl pointer-events-none border border-[#DF4601] opacity-95 shadow-[inset_0_0_12px_rgba(223,70,1,0.45)]" />

                <div className="p-4 space-y-3">
                  <div className="relative h-16 rounded-lg bg-slate-800/80 overflow-hidden border border-white/10 flex items-center justify-center">
                    <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#3b5998_1px,transparent_1px)] [background-size:8px_8px]" />
                    <div className="relative flex items-center gap-2 bg-[#182848]/90 px-3 py-1.5 rounded-full border border-[#DF4601]/40 shadow-md">
                      <MapPin className="w-4 h-4 text-[#DF4601]" />
                      <span className="text-xs font-bold text-white">Your Local Business</span>
                    </div>
                  </div>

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

                {/* Label */}
                <div className="absolute top-1/2 -left-28 sm:-left-36 -translate-y-1/2 bg-[#DF4601] text-white text-[11px] font-bold px-2.5 py-1 rounded-md shadow-lg border border-white/20">
                  Google Business Profile
                </div>
              </div>

              {/* PANEL 3: Search Ad Card (Front / Bottom) */}
              <div
                className="absolute w-[280px] sm:w-[320px] rounded-xl bg-[#0c1628]/95 border border-[#DF4601] shadow-[0_0_40px_rgba(223,70,1,0.45)] text-white backdrop-blur-md transition-all duration-1000 ease-out"
                style={{
                  transform: inView
                    ? `translate3d(${20 + mousePos.x * 12}px, ${45 + mousePos.y * 12}px, 60px)`
                    : `translate3d(60px, 90px, 40px)`,
                  opacity: inView ? 1 : 0.4,
                  transformStyle: "preserve-3d",
                }}
              >
                {/* Edge tracing glow effect */}
                <div className="absolute inset-0 rounded-xl pointer-events-none border border-[#DF4601] opacity-100 shadow-[inset_0_0_14px_rgba(223,70,1,0.5)]" />

                <div className="p-4 space-y-2.5">
                  <div className="flex items-center gap-2">
                    <span className="bg-[#DF4601] text-white text-[10px] font-black px-1.5 py-0.5 rounded uppercase tracking-wider">
                      Ad
                    </span>
                    <span className="text-[11px] text-slate-300 font-mono">www.yourbusiness.com/official</span>
                  </div>

                  <div className="text-xs sm:text-sm font-bold text-white flex items-center gap-1.5">
                    <Search className="w-3.5 h-3.5 text-[#DF4601] shrink-0" />
                    <span>Your Business — 2027 Official Site</span>
                  </div>

                  <p className="text-[11px] text-slate-300 leading-tight">
                    Modern website, Google profile &amp; search ads setup for your business.
                  </p>
                </div>

                {/* Label */}
                <div className="absolute -bottom-3 -right-12 sm:-right-16 bg-[#DF4601] text-white text-[11px] font-bold px-2.5 py-1 rounded-md shadow-lg border border-white/20">
                  Google Ads
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* TWO BUTTONS */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 w-full max-w-md mx-auto pt-2">
          {/* Orange Button */}
          <a
            href="#featured-package"
            onClick={handleStartStackClick}
            className="btn-primary bg-[#DF4601] hover:bg-[#c33d01] text-white px-8 py-4 rounded-xl font-extrabold text-base sm:text-lg shadow-xl transition-all duration-200 inline-flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.02]"
          >
            <span>Start my Stack: $748</span>
            <ArrowRight className="w-5 h-5" />
          </a>

          {/* White Outline Button */}
          <a
            href="tel:+18654454065"
            className="px-8 py-4 rounded-xl bg-transparent border-2 border-white/80 hover:border-white hover:bg-white/10 text-white font-bold text-base sm:text-lg inline-flex items-center justify-center gap-2 transition-all duration-200 hover:scale-[1.02]"
          >
            <Phone className="w-5 h-5 text-[#DF4601]" />
            <span>Call (865) 445-4065</span>
          </a>
        </div>

        {/* Subtext */}
        <p className="text-xs text-slate-300 font-medium text-center pt-4">
          $374 to start, $374 at launch. You own everything we build.
        </p>

      </div>
    </section>
  );
}
