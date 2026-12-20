import React, { useState, useRef, useCallback, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Phone,
  Star,
  MapPin,
  ShieldCheck,
  Lock,
  Globe,
  AlertTriangle,
  ArrowRight,
} from "lucide-react";

export default function BeforeAfterComparisonSection() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPosition(percentage);
  }, []);

  const handleTouchMove = useCallback(
    (e: TouchEvent) => {
      if (!isDragging) return;
      handleMove(e.touches[0].clientX);
    },
    [isDragging, handleMove]
  );

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isDragging) return;
      handleMove(e.clientX);
    },
    [isDragging, handleMove]
  );

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchmove", handleTouchMove);
      window.addEventListener("touchend", handleMouseUp);
    }
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [isDragging, handleMouseMove, handleMouseUp, handleTouchMove]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      setSliderPosition((prev) => Math.max(0, prev - 5));
    } else if (e.key === "ArrowRight") {
      setSliderPosition((prev) => Math.min(100, prev + 5));
    }
  };

  return (
    <section
      id="before-after-comparison"
      data-webild-section="BeforeAfterComparison"
      className="py-16 sm:py-24 bg-slate-50 border-y border-slate-200 text-slate-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <span className="text-xs font-extrabold text-[#DF4601] uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-orange-100/80 border border-orange-200 inline-block">
            First Impression Transformation
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#182848] tracking-tight leading-tight">
            Customers decide in seconds whether you look like the real deal.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed pt-2">
            Most small businesses are better at the work than they look online. An old site, a half-filled Google profile, no ads, missed calls. The work is great; the first impression isn't.
          </p>
        </div>

        {/* Wide Slider Container */}
        <div className="max-w-5xl mx-auto">
          <div
            ref={containerRef}
            tabIndex={0}
            role="slider"
            aria-label="Before and after website comparison slider"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(sliderPosition)}
            onKeyDown={handleKeyDown}
            onMouseDown={(e) => {
              setIsDragging(true);
              handleMove(e.clientX);
            }}
            onTouchStart={(e) => {
              setIsDragging(true);
              handleMove(e.touches[0].clientX);
            }}
            className="relative aspect-[16/11] sm:aspect-[16/9] md:aspect-[16/9.5] w-full overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-300 shadow-2xl bg-slate-900 select-none cursor-ew-resize focus:outline-none focus:ring-2 focus:ring-[#DF4601]"
          >
            {/* ------------------------------------------------------------- */}
            {/* RIGHT IMAGE / VIEW (2027 Upgraded - Deep Navy & Orange)       */}
            {/* Standard layer sitting underneath                            */}
            {/* ------------------------------------------------------------- */}
            <div className="absolute inset-0 z-0 flex flex-col bg-[#182848] text-white overflow-hidden">
              {/* Browser chrome header */}
              <div className="h-9 bg-[#0e172a] border-b border-slate-700/80 px-4 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                </div>
                <div className="flex items-center gap-2 px-3 py-1 rounded-md bg-slate-800/80 text-[11px] text-slate-300 font-mono border border-slate-700/60 max-w-[280px] w-full justify-center truncate">
                  <Lock className="w-3 h-3 text-emerald-400 shrink-0" />
                  <span className="truncate">https://harborstreetpainting.com</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400 text-xs">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                </div>
              </div>

              {/* 2027 Upgraded Web Page Content */}
              <div className="flex-1 relative overflow-hidden bg-gradient-to-b from-[#182848] via-[#121f3a] to-[#0f192e] p-4 sm:p-6 md:p-8 flex flex-col justify-between">
                {/* Background decorative grid */}
                <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] opacity-10 pointer-events-none" />
                <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#DF4601]/20 blur-3xl pointer-events-none" />

                {/* Navbar */}
                <div className="relative z-10 flex items-center justify-between border-b border-slate-700/60 pb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-[#DF4601] flex items-center justify-center font-extrabold text-white text-xs">
                      HSP
                    </div>
                    <span className="font-extrabold tracking-tight text-sm sm:text-base text-white">
                      Harbor Street Painting
                    </span>
                  </div>
                  <div className="hidden sm:flex items-center gap-4 text-xs text-slate-300 font-medium">
                    <span>Services</span>
                    <span>Recent Projects</span>
                    <span>Reviews</span>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-500/40">
                      Open Now
                    </span>
                  </div>
                </div>

                {/* Main Hero & Grid Content */}
                <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-4 items-center my-auto py-2">
                  {/* Left Hero Text */}
                  <div className="md:col-span-7 space-y-3 sm:space-y-4">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-orange-500/20 text-[#DF4601] text-[10px] sm:text-xs font-bold border border-orange-500/30">
                      <Star className="w-3 h-3 fill-current" /> Premier Baltimore Painters
                    </div>
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white leading-tight tracking-tight">
                      Flawless Residential &amp; Commercial Painting Services
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 line-clamp-2 sm:line-clamp-3">
                      Transforming homes and offices across Baltimore with premium paints, 5-star craft, and transparent pricing.
                    </p>

                    <div className="pt-1 flex flex-wrap items-center gap-3">
                      <button className="bg-[#DF4601] hover:bg-[#c33d01] text-white px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl font-bold text-xs sm:text-sm shadow-lg flex items-center gap-2 transition-all">
                        <Phone className="w-3.5 h-3.5 fill-current" />
                        Call now
                      </button>
                      <span className="text-xs text-slate-300 font-semibold flex items-center gap-1">
                        <ShieldCheck className="w-4 h-4 text-emerald-400" /> Free On-Site Estimates
                      </span>
                    </div>
                  </div>

                  {/* Right Card: Google Business Profile & Map Listing Card */}
                  <div className="md:col-span-5 bg-white/10 backdrop-blur-md border border-slate-700/80 p-3.5 sm:p-4 rounded-xl shadow-xl space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-[#DF4601]" />
                        <span className="text-xs font-bold text-white">Google Profile Card</span>
                      </div>
                      <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded font-bold">
                        Top Ranked
                      </span>
                    </div>

                    <div>
                      <h4 className="text-xs sm:text-sm font-extrabold text-white">
                        Harbor Street Painting Co.
                      </h4>
                      <div className="flex items-center gap-1 mt-0.5">
                        <div className="flex text-amber-400">
                          {"★".repeat(5)}
                        </div>
                        <span className="text-[11px] text-amber-300 font-bold">5.0</span>
                        <span className="text-[10px] text-slate-400">(142 Google reviews)</span>
                      </div>
                    </div>

                    <p className="text-[11px] text-slate-300">
                      📍 412 Harbor St, Baltimore, MD • Open 8am–7pm
                    </p>

                    <div className="pt-1 border-t border-slate-700/60 flex items-center justify-between text-[11px]">
                      <span className="text-slate-300 font-medium">Licensed &amp; Insured</span>
                      <span className="text-[#DF4601] font-bold flex items-center gap-0.5">
                        Call (865) 445-4065 <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </div>

                {/* Footer Bar */}
                <div className="relative z-10 border-t border-slate-800 pt-2 flex items-center justify-between text-[10px] text-slate-400">
                  <span>© 2027 Harbor Street Painting • Baltimore, MD</span>
                  <span>Direct Hotline: (865) 445-4065</span>
                </div>
              </div>
            </div>

            {/* ------------------------------------------------------------- */}
            {/* LEFT IMAGE / VIEW (2026 Dated, Cluttered Small-Business Page) */}
            {/* Top layer clipped dynamically according to sliderPosition      */}
            {/* ------------------------------------------------------------- */}
            <div
              className="absolute inset-0 z-10 flex flex-col bg-[#e5e7eb] text-slate-800 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              {/* Old Browser chrome header */}
              <div className="h-9 bg-slate-300 border-b border-slate-400 px-4 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-400" />
                </div>
                <div className="flex items-center gap-2 px-3 py-1 rounded bg-slate-200 text-[11px] text-slate-600 font-serif border border-slate-400 max-w-[280px] w-full justify-center truncate">
                  <Globe className="w-3 h-3 text-slate-500 shrink-0" />
                  <span className="truncate">http://www.harborstreetpainting.geocities.com/index.htm</span>
                </div>
                <div className="flex items-center gap-1 text-slate-500 text-[10px]">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-600" /> Not Secure
                </div>
              </div>

              {/* 2026 Dated Web Page Content */}
              <div className="flex-1 relative overflow-hidden bg-[#d4d4d4] p-3 sm:p-5 flex flex-col justify-between font-serif">
                {/* Dated Header banner */}
                <div className="bg-slate-700 text-slate-200 p-2 sm:p-3 border-2 border-slate-500 shadow-inner text-center space-y-1">
                  <h3 className="text-sm sm:text-lg font-bold tracking-widest uppercase text-yellow-300 underline font-mono">
                    *** HARBOR STREET PAINTING COMPANY ***
                  </h3>
                  <p className="text-[10px] text-slate-300 font-sans">
                    Quality Work Since 2004 • Residential &amp; Decks • Call landline between 9am-4pm
                  </p>
                </div>

                {/* Stretched Photo Banner */}
                <div className="my-2 border border-slate-500 bg-slate-400 h-14 sm:h-20 w-full overflow-hidden relative">
                  {/* Stretched photo representation */}
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-700 via-gray-500 to-yellow-600 opacity-70 transform scale-x-150 flex items-center justify-center">
                    <span className="text-white text-xs font-mono font-bold tracking-widest rotate-2">
                      [ STRETCHED PAINT BANNER PHOTO ]
                    </span>
                  </div>
                  <div className="absolute bottom-1 left-2 bg-yellow-200 text-slate-900 text-[9px] px-1 font-sans border border-slate-600">
                    Image_0042_final.JPG
                  </div>
                </div>

                {/* Cluttered Columns */}
                <div className="grid grid-cols-12 gap-2 my-auto">
                  {/* Left Column menu */}
                  <div className="col-span-4 bg-slate-200 p-2 border border-slate-400 text-[10px] space-y-1 font-sans">
                    <div className="font-bold border-b border-slate-400 pb-0.5 text-slate-900">
                      Site Menu:
                    </div>
                    <div className="text-blue-800 underline cursor-pointer">► Home Page</div>
                    <div className="text-blue-800 underline cursor-pointer">► About Us</div>
                    <div className="text-blue-800 underline cursor-pointer">► Services List</div>
                    <div className="text-blue-800 underline cursor-pointer">► Photo Gallery</div>
                    <div className="text-blue-800 underline cursor-pointer">► Contact</div>
                    <div className="text-blue-800 underline cursor-pointer">► Guestbook</div>
                  </div>

                  {/* Right Main Text area */}
                  <div className="col-span-8 bg-slate-100 p-2 sm:p-3 border border-slate-400 text-[10px] sm:text-xs text-slate-700 space-y-1.5 font-sans leading-tight">
                    <p className="font-bold text-slate-900 underline text-xs">
                      Welcome to our official internet website!
                    </p>
                    <p className="text-[10px] text-slate-600">
                      We do painting for local houses, fences, doors, and interior walls. Please leave a voicemail message on our office machine if we are out on a job site.
                    </p>
                    <div className="p-1.5 bg-yellow-100 border border-yellow-400 text-yellow-900 text-[10px] my-1">
                      ⚠️ No online booking available right now. Please call back later or send email.
                    </div>
                    <p className="text-[10px] text-blue-900 font-mono">
                      Email:  (No clear button)
                    </p>
                  </div>
                </div>

                {/* Dated Footer */}
                <div className="border-t border-slate-400 pt-1 text-center text-[9px] text-slate-600 font-sans flex items-center justify-between">
                  <span>Best viewed in 1024x768 resolution</span>
                  <span>Visitor count: 004821</span>
                </div>
              </div>
            </div>

            {/* ------------------------------------------------------------- */}
            {/* FLOATING BADGE LABELS: 2026 & 2027                             */}
            {/* ------------------------------------------------------------- */}
            <div className="absolute top-3 left-3 z-20 pointer-events-none">
              <span className="px-3 py-1 rounded-full bg-slate-800/90 backdrop-blur-md text-slate-200 font-mono text-xs font-bold shadow-lg border border-slate-600 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-slate-400" />
                2026
              </span>
            </div>

            <div className="absolute top-3 right-3 z-20 pointer-events-none">
              <span className="px-3 py-1 rounded-full bg-[#DF4601] backdrop-blur-md text-white font-mono text-xs font-bold shadow-lg border border-orange-400/40 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                2027
              </span>
            </div>

            {/* ------------------------------------------------------------- */}
            {/* ROUND ORANGE DRAG HANDLE                                       */}
            {/* ------------------------------------------------------------- */}
            <div
              className="absolute top-0 bottom-0 z-30 w-1 bg-[#DF4601] -ml-0.5 cursor-ew-resize pointer-events-none shadow-[0_0_12px_rgba(223,70,1,0.8)]"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#DF4601] text-white shadow-2xl flex items-center justify-center border-2 border-white ring-4 ring-[#DF4601]/30 pointer-events-auto transition-transform hover:scale-110 active:scale-95">
                <ChevronLeft className="w-4 h-4 -mr-1 stroke-[3]" />
                <ChevronRight className="w-4 h-4 -ml-1 stroke-[3]" />
              </div>
            </div>
          </div>

          {/* Under Slider Caption */}
          <p className="mt-4 text-center text-xs text-slate-500 font-medium tracking-wide">
            Example business, not a client.
          </p>
        </div>
      </div>
    </section>
  );
}
