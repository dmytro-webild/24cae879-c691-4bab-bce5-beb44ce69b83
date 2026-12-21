import { useState, useEffect, useRef } from "react";
import { ArrowRight, Phone } from "lucide-react";

export default function HeroDigiSuite2027() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [useFallback, setUseFallback] = useState(false);

  // Video uploaded by owner
  const videoSrc =
    "https://storage.googleapis.com/webild/users/user_3NcMk3x4cDBM5qR3tZsgDoSC8mG/uploaded-1797878045068-knvk5nc4.mp4";

  // Detect reduced motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      setUseFallback(true);
    }
  }, []);

  // Track scroll position and scrub video playback smoothly
  useEffect(() => {
    if (useFallback) return;

    let animationFrameId: number;

    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const totalScrollable = rect.height - window.innerHeight;
      if (totalScrollable <= 0) return;

      const scrollOffset = -rect.top;
      const progress = Math.max(0, Math.min(1, scrollOffset / totalScrollable));
      setScrollProgress(progress);

      const video = videoRef.current;
      if (video) {
        const duration = video.duration || 8;
        const targetTime = progress * duration;

        if (!animationFrameId) {
          animationFrameId = requestAnimationFrame(() => {
            if (video && !isNaN(duration) && duration > 0) {
              try {
                if (!video.paused) {
                  video.pause();
                }
                if (Math.abs(video.currentTime - targetTime) > 0.02) {
                  video.currentTime = targetTime;
                }
              } catch {
                setUseFallback(true);
              }
            }
            animationFrameId = 0;
          });
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [useFallback]);

  // Timed fallback sequence if scroll scrubbing is unsupported
  useEffect(() => {
    if (!useFallback) return;

    const video = videoRef.current;
    if (video) {
      video.play().catch(() => {});
    }

    const startTime = Date.now();
    const durationMs = 8000;

    const interval = setInterval(() => {
      const elapsed = (Date.now() - startTime) % durationMs;
      setScrollProgress(elapsed / durationMs);
    }, 50);

    return () => clearInterval(interval);
  }, [useFallback]);

  // Calculate opacity for each of the 5 sequential title scenes
  const getSceneOpacity = (index: number, p: number) => {
    switch (index) {
      case 1:
        if (p <= 0.14) return 1;
        if (p >= 0.20) return 0;
        return 1 - (p - 0.14) / 0.06;
      case 2:
        if (p < 0.20 || p > 0.40) return 0;
        if (p <= 0.24) return (p - 0.20) / 0.04;
        if (p <= 0.34) return 1;
        return 1 - (p - 0.34) / 0.06;
      case 3:
        if (p < 0.40 || p > 0.60) return 0;
        if (p <= 0.44) return (p - 0.40) / 0.04;
        if (p <= 0.54) return 1;
        return 1 - (p - 0.54) / 0.06;
      case 4:
        if (p < 0.60 || p > 0.80) return 0;
        if (p <= 0.64) return (p - 0.60) / 0.04;
        if (p <= 0.74) return 1;
        return 1 - (p - 0.74) / 0.06;
      case 5:
        if (p < 0.80) return 0;
        if (p <= 0.84) return (p - 0.80) / 0.04;
        return 1;
      default:
        return 0;
    }
  };

  const op1 = getSceneOpacity(1, scrollProgress);
  const op2 = getSceneOpacity(2, scrollProgress);
  const op3 = getSceneOpacity(3, scrollProgress);
  const op4 = getSceneOpacity(4, scrollProgress);
  const op5 = getSceneOpacity(5, scrollProgress);

  return (
    <section
      id="hero"
      data-webild-section="Hero"
      ref={containerRef}
      className="relative w-full h-[350vh] sm:h-[400vh] bg-[#182848]"
    >
      {/* Sticky full-screen viewport */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden flex items-center justify-center bg-[#182848]">
        {/* Pinned background video */}
        <video
          ref={videoRef}
          src={videoSrc}
          className="absolute inset-0 w-full h-full object-cover scale-[1.02]"
          muted
          playsInline
          preload="auto"
        />

        {/* Navy #182848 contrast overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#182848]/85 via-[#182848]/60 to-[#182848]/90" />
        <div className="absolute inset-0 bg-radial from-transparent via-[#182848]/40 to-[#182848]/95 pointer-events-none" />

        {/* Content Stage */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 w-full text-center flex flex-col items-center justify-center min-h-[80vh]">
          
          {/* SCENE 1: YOUR BUSINESS, EVERYWHERE. */}
          <div
            className="absolute transition-all duration-300 ease-out flex flex-col items-center justify-center w-full max-w-4xl px-4"
            style={{
              opacity: op1,
              transform: `scale(${0.95 + op1 * 0.05})`,
              pointerEvents: op1 > 0.3 ? "auto" : "none",
            }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#182848]/90 border border-white/20 text-xs sm:text-sm text-slate-200 font-medium tracking-wide mb-6 shadow-xl backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#DF4601] animate-pulse" />
              <span>DigiSuite 2027 · Scroll to explore</span>
            </div>
            <h1 className="text-3xl xs:text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.15] text-center drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)]">
              YOUR BUSINESS, <span className="text-[#DF4601]">EVERYWHERE.</span>
            </h1>
          </div>

          {/* SCENE 2: WEBSITES. SOCIAL MEDIA. SEO. */}
          <div
            className="absolute transition-all duration-300 ease-out flex flex-col items-center justify-center w-full max-w-5xl px-4"
            style={{
              opacity: op2,
              transform: `scale(${0.95 + op2 * 0.05})`,
              pointerEvents: op2 > 0.3 ? "auto" : "none",
            }}
          >
            <h2 className="text-3xl xs:text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.15] text-center drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)]">
              WEBSITES. <span className="text-[#DF4601]">SOCIAL MEDIA.</span> SEO.
            </h2>
          </div>

          {/* SCENE 3: COLD CALLING. AI. VIRTUAL PROS. */}
          <div
            className="absolute transition-all duration-300 ease-out flex flex-col items-center justify-center w-full max-w-5xl px-4"
            style={{
              opacity: op3,
              transform: `scale(${0.95 + op3 * 0.05})`,
              pointerEvents: op3 > 0.3 ? "auto" : "none",
            }}
          >
            <h2 className="text-3xl xs:text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.15] text-center drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)]">
              COLD CALLING. <span className="text-[#DF4601]">AI.</span> VIRTUAL PROS.
            </h2>
          </div>

          {/* SCENE 4: YOU OWN IT. */}
          <div
            className="absolute transition-all duration-300 ease-out flex flex-col items-center justify-center w-full max-w-4xl px-4"
            style={{
              opacity: op4,
              transform: `scale(${0.95 + op4 * 0.05})`,
              pointerEvents: op4 > 0.3 ? "auto" : "none",
            }}
          >
            <h2 className="text-3xl xs:text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.15] text-center drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)]">
              YOU <span className="text-[#DF4601]">OWN IT.</span>
            </h2>
          </div>

          {/* SCENE 5: SUITED FOR 2027. + CTA & Phone */}
          <div
            className="absolute transition-all duration-300 ease-out flex flex-col items-center justify-center w-full max-w-4xl px-4 space-y-6"
            style={{
              opacity: op5,
              transform: `scale(${0.95 + op5 * 0.05})`,
              pointerEvents: op5 > 0.3 ? "auto" : "none",
            }}
          >
            <h2 className="text-3xl xs:text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.15] text-center drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)]">
              SUITED FOR <span className="text-[#DF4601]">2027.</span>
            </h2>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
              <a
                href="/black-friday-stack"
                className="btn-primary bg-[#DF4601] hover:bg-[#c33d01] text-white px-8 py-4 rounded-xl font-extrabold text-base sm:text-lg shadow-2xl transition-all inline-flex items-center justify-center gap-2.5 cursor-pointer min-h-[48px] w-full sm:w-auto"
              >
                <span>Start my Stack: $748</span>
                <ArrowRight className="w-5 h-5" />
              </a>

              <a
                href="tel:+18654454065"
                className="px-7 py-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold text-base inline-flex items-center justify-center gap-2 transition-colors min-h-[48px] w-full sm:w-auto backdrop-blur-md"
              >
                <Phone className="w-5 h-5 text-[#DF4601]" />
                <span>(865) 445-4065</span>
              </a>
            </div>

            <p className="text-sm sm:text-base text-slate-200 font-medium text-center max-w-xl leading-relaxed drop-shadow">
              Or start with one service — websites, social media, SEO, cold calling, AI and more.
            </p>
          </div>

        </div>

        {/* Scene progress dot indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20 bg-[#182848]/70 px-4 py-2 rounded-full border border-white/10 backdrop-blur-md">
          {[1, 2, 3, 4, 5].map((step) => {
            const currentStep = Math.min(
              5,
              Math.max(1, Math.floor(scrollProgress * 5) + 1)
            );
            const isActive = currentStep === step;
            return (
              <div
                key={step}
                className={`h-2 rounded-full transition-all duration-300 ${
                  isActive ? "w-7 bg-[#DF4601]" : "w-2 bg-white/30"
                }`}
              />
            );
          })}
        </div>

        {/* Fallback Notice */}
        {useFallback && (
          <div className="absolute top-4 right-4 z-30 text-[11px] text-slate-300 bg-[#182848]/90 border border-white/20 px-3 py-1.5 rounded-lg shadow-lg">
            Timed sequence fallback active
          </div>
        )}

      </div>
    </section>
  );
}
