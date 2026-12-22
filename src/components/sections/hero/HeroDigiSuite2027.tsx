import { useState, useEffect, useRef } from "react";
import { ArrowRight, Phone } from "lucide-react";

interface HeroImage {
  desktop: string;
  mobile?: string;
  alt: string;
}

const HERO_IMAGES: HeroImage[] = [
  {
    desktop:
      "https://storage.googleapis.com/webild/users/user_3NcMk3x4cDBM5qR3tZsgDoSC8mG/uploaded-1797908256915-qrqwjm3r.webp",
    mobile:
      "https://storage.googleapis.com/webild/users/user_3NcMk3x4cDBM5qR3tZsgDoSC8mG/uploaded-1797908845353-s5s223ju.webp",
    alt: "DigiSuite 2027 - Your Business, Everywhere",
  },
  {
    desktop:
      "https://storage.googleapis.com/webild/users/user_3NcMk3x4cDBM5qR3tZsgDoSC8mG/uploaded-1797908256917-wt70i7ct.webp",
    mobile:
      "https://storage.googleapis.com/webild/users/user_3NcMk3x4cDBM5qR3tZsgDoSC8mG/uploaded-1797908845355-mwkee4nj.webp",
    alt: "DigiSuite 2027 - Websites, Social Media, SEO",
  },
  {
    desktop:
      "https://storage.googleapis.com/webild/users/user_3NcMk3x4cDBM5qR3tZsgDoSC8mG/uploaded-1797908256917-h6c2o94k.webp",
    mobile:
      "https://storage.googleapis.com/webild/users/user_3NcMk3x4cDBM5qR3tZsgDoSC8mG/uploaded-1797908845356-wgpy9fvl.webp",
    alt: "DigiSuite 2027 - Cold Calling, AI, Virtual Pros",
  },
  {
    desktop:
      "https://storage.googleapis.com/webild/users/user_3NcMk3x4cDBM5qR3tZsgDoSC8mG/uploaded-1797908256918-np6mkj1c.webp",
    mobile:
      "https://storage.googleapis.com/webild/users/user_3NcMk3x4cDBM5qR3tZsgDoSC8mG/uploaded-1797908845356-u1rjk6eb.webp",
    alt: "DigiSuite 2027 - You Own It",
  },
  {
    desktop:
      "https://storage.googleapis.com/webild/users/user_3NcMk3x4cDBM5qR3tZsgDoSC8mG/uploaded-1797908256919-2cqyozds.webp",
    mobile:
      "https://storage.googleapis.com/webild/users/user_3NcMk3x4cDBM5qR3tZsgDoSC8mG/uploaded-1797908845356-u4y3vlbg.webp",
    alt: "DigiSuite 2027 - Suited for 2027",
  },
];

export default function HeroDigiSuite2027() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile viewport (768px and under)
  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 768px)");
    setIsMobile(mediaQuery.matches);
    const listener = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mediaQuery.addEventListener("change", listener);
    return () => mediaQuery.removeEventListener("change", listener);
  }, []);

  // Detect reduced motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setIsReducedMotion(mediaQuery.matches);
    const listener = (e: MediaQueryListEvent) => setIsReducedMotion(e.matches);
    mediaQuery.addEventListener("change", listener);
    return () => mediaQuery.removeEventListener("change", listener);
  }, []);

  // Track scroll position across 500vh container
  useEffect(() => {
    if (isReducedMotion) return;

    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const totalScrollable = rect.height - window.innerHeight;
      if (totalScrollable <= 0) return;

      const scrollOffset = -rect.top;
      const progress = Math.max(0, Math.min(1, scrollOffset / totalScrollable));
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [isReducedMotion]);

  // Image Opacity with smooth 0.08 crossfade overlap around segment boundaries (0.20, 0.40, 0.60, 0.80)
  const getImageOpacity = (index: number, p: number) => {
    if (index === 0) {
      if (p <= 0.16) return 1;
      if (p >= 0.24) return 0;
      return (0.24 - p) / 0.08;
    }
    if (index === 1) {
      if (p <= 0.16 || p >= 0.44) return 0;
      if (p <= 0.24) return (p - 0.16) / 0.08;
      if (p <= 0.36) return 1;
      return (0.44 - p) / 0.08;
    }
    if (index === 2) {
      if (p <= 0.36 || p >= 0.64) return 0;
      if (p <= 0.44) return (p - 0.36) / 0.08;
      if (p <= 0.56) return 1;
      return (0.64 - p) / 0.08;
    }
    if (index === 3) {
      if (p <= 0.56 || p >= 0.84) return 0;
      if (p <= 0.64) return (p - 0.56) / 0.08;
      if (p <= 0.76) return 1;
      return (0.84 - p) / 0.08;
    }
    if (index === 4) {
      if (p <= 0.76) return 0;
      if (p <= 0.84) return (p - 0.76) / 0.08;
      return 1;
    }
    return 0;
  };

  // Continuous Camera Glide (Slow Zoom 100% -> 112% and Sideways Drift alternating per image)
  const getImageTransform = (index: number, p: number) => {
    const segStart = index * 0.20;
    const sp = Math.max(0, Math.min(1, (p - segStart) / 0.20));
    const scale = 1.0 + 0.12 * sp;
    const dir = index % 2 === 0 ? 1 : -1;
    const drift = dir * (-2.5 + 5 * sp);
    return `scale(${scale.toFixed(4)}) translateX(${drift.toFixed(2)}%)`;
  };

  // Title Opacity & Rise Transform
  // Title 1 starts fully visible at scroll progress 0 and fades out over last 30% (0.06 span).
  // Titles 2 to 5 keep their fade-in (first 30% / 0.06 span) and fade-out (last 30% / 0.06 span) timing.
  const getTitleState = (index: number, p: number) => {
    const segStart = (index - 1) * 0.20;
    const segEnd = index * 0.20;
    const fadeInEnd = segStart + 0.06;
    const fadeOutStart = segEnd - 0.06;

    if (index === 1) {
      if (p <= fadeOutStart) {
        return { opacity: 1, translateY: 0, visible: true };
      }
      if (p <= segEnd) {
        const progressInFadeOut = (p - fadeOutStart) / 0.06;
        const opacity = 1 - progressInFadeOut;
        const translateY = -progressInFadeOut * 16;
        return { opacity, translateY, visible: opacity > 0 };
      }
      return { opacity: 0, translateY: -16, visible: false };
    }

    if (p < segStart) {
      return { opacity: 0, translateY: 16, visible: false };
    }

    if (p < fadeInEnd) {
      const opacity = (p - segStart) / 0.06;
      const translateY = (1 - opacity) * 16;
      return { opacity, translateY, visible: opacity > 0 };
    }

    if (index === 5) {
      // Final segment title holds visible through the end of hero
      return { opacity: 1, translateY: 0, visible: true };
    }

    if (p <= fadeOutStart) {
      return { opacity: 1, translateY: 0, visible: true };
    }

    if (p <= segEnd) {
      const progressInFadeOut = (p - fadeOutStart) / 0.06;
      const opacity = 1 - progressInFadeOut;
      const translateY = -progressInFadeOut * 16;
      return { opacity, translateY, visible: opacity > 0 };
    }

    return { opacity: 0, translateY: -16, visible: false };
  };

  const t1 = getTitleState(1, scrollProgress);
  const t2 = getTitleState(2, scrollProgress);
  const t3 = getTitleState(3, scrollProgress);
  const t4 = getTitleState(4, scrollProgress);
  const t5 = getTitleState(5, scrollProgress);

  // Fallback view for reduced motion
  if (isReducedMotion) {
    const fallbackSrc = isMobile && HERO_IMAGES[0].mobile ? HERO_IMAGES[0].mobile : HERO_IMAGES[0].desktop;
    return (
      <section
        id="hero"
        data-webild-section="Hero"
        className="relative w-full min-h-screen bg-[#182848] text-white py-20 px-4 sm:px-6 flex flex-col items-center justify-center overflow-hidden"
      >
        <picture className="absolute inset-0 w-full h-full overflow-hidden opacity-30 pointer-events-none">
          {HERO_IMAGES[0].mobile && (
            <source media="(max-width: 768px)" srcSet={HERO_IMAGES[0].mobile} />
          )}
          <img
            src={fallbackSrc}
            alt={HERO_IMAGES[0].alt}
            className="w-full h-full object-cover"
          />
        </picture>
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#182848] to-transparent pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#182848]/90 border border-white/20 text-xs sm:text-sm text-slate-200 font-medium tracking-wide shadow-xl backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#DF4601]" />
            <span>DigiSuite 2027</span>
          </div>

          <div className="space-y-6">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
              YOUR BUSINESS, <span className="text-[#DF4601]">EVERYWHERE.</span>
            </h1>
            <p className="text-xl sm:text-2xl font-bold text-slate-200">
              WEBSITES. <span className="text-[#DF4601]">SOCIAL MEDIA.</span> SEO.
            </p>
            <p className="text-xl sm:text-2xl font-bold text-slate-200">
              COLD CALLING. <span className="text-[#DF4601]">AI.</span> VIRTUAL PROS.
            </p>
            <p className="text-xl sm:text-2xl font-bold text-slate-200">
              YOU <span className="text-[#DF4601]">OWN IT.</span>
            </p>
            <p className="text-2xl sm:text-4xl font-extrabold text-white">
              SUITED FOR <span className="text-[#DF4601]">2027.</span>
            </p>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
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

          <p className="text-sm sm:text-base text-slate-200 font-medium text-center max-w-xl leading-relaxed">
            Or start with one service — websites, social media, SEO, cold calling, AI and more.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      id="hero"
      data-webild-section="Hero"
      ref={containerRef}
      className="relative w-full h-[500vh] bg-[#182848]"
    >
      {/* Sticky full-screen stage */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden flex items-center justify-center bg-[#182848]">
        {/* Full-bleed Stills with Crossfade and Camera Glide */}
        {HERO_IMAGES.map((img, idx) => {
          const opacity = getImageOpacity(idx, scrollProgress);
          const transform = getImageTransform(idx, scrollProgress);
          const activeSrc = isMobile && img.mobile ? img.mobile : img.desktop;

          return (
            <picture
              key={idx}
              className="absolute inset-0 w-full h-full overflow-hidden transition-opacity duration-75 ease-out"
              style={{
                opacity,
                visibility: opacity === 0 ? "hidden" : "visible",
                pointerEvents: "none",
              }}
            >
              {img.mobile && (
                <source media="(max-width: 768px)" srcSet={img.mobile} />
              )}
              <img
                src={activeSrc}
                alt={img.alt}
                className="w-full h-full object-cover origin-center"
                style={{
                  transform,
                  willChange: opacity > 0 ? "transform, opacity" : "auto",
                }}
              />
            </picture>
          );
        })}

        {/* Light gradient overlay ONLY at the very bottom for text legibility */}
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#182848]/95 via-[#182848]/40 to-transparent pointer-events-none z-10" />

        {/* Content Stage */}
        <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 w-full text-center flex flex-col items-center justify-center min-h-[80vh]">
          {/* TITLE 1: YOUR BUSINESS, EVERYWHERE. */}
          <div
            className="absolute flex flex-col items-center justify-center w-full max-w-4xl px-4"
            style={{
              opacity: t1.opacity,
              visibility: t1.visible ? "visible" : "hidden",
              transform: `translateY(${t1.translateY.toFixed(1)}px)`,
              pointerEvents: t1.opacity > 0.5 ? "auto" : "none",
            }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#182848]/90 border border-white/20 text-xs sm:text-sm text-slate-200 font-medium tracking-wide mb-6 shadow-xl backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#DF4601] animate-pulse" />
              <span>DigiSuite 2027 · Scroll to explore</span>
            </div>
            <h1 className="text-3xl xs:text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.15] text-center drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
              YOUR BUSINESS, <span className="text-[#DF4601]">EVERYWHERE.</span>
            </h1>
          </div>

          {/* TITLE 2: WEBSITES. SOCIAL MEDIA. SEO. */}
          <div
            className="absolute flex flex-col items-center justify-center w-full max-w-5xl px-4"
            style={{
              opacity: t2.opacity,
              visibility: t2.visible ? "visible" : "hidden",
              transform: `translateY(${t2.translateY.toFixed(1)}px)`,
              pointerEvents: t2.opacity > 0.5 ? "auto" : "none",
            }}
          >
            <h2 className="text-3xl xs:text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.15] text-center drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
              WEBSITES. <span className="text-[#DF4601]">SOCIAL MEDIA.</span> SEO.
            </h2>
          </div>

          {/* TITLE 3: COLD CALLING. AI. VIRTUAL PROS. */}
          <div
            className="absolute flex flex-col items-center justify-center w-full max-w-5xl px-4"
            style={{
              opacity: t3.opacity,
              visibility: t3.visible ? "visible" : "hidden",
              transform: `translateY(${t3.translateY.toFixed(1)}px)`,
              pointerEvents: t3.opacity > 0.5 ? "auto" : "none",
            }}
          >
            <h2 className="text-3xl xs:text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.15] text-center drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
              COLD CALLING. <span className="text-[#DF4601]">AI.</span> VIRTUAL PROS.
            </h2>
          </div>

          {/* TITLE 4: YOU OWN IT. */}
          <div
            className="absolute flex flex-col items-center justify-center w-full max-w-4xl px-4"
            style={{
              opacity: t4.opacity,
              visibility: t4.visible ? "visible" : "hidden",
              transform: `translateY(${t4.translateY.toFixed(1)}px)`,
              pointerEvents: t4.opacity > 0.5 ? "auto" : "none",
            }}
          >
            <h2 className="text-3xl xs:text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.15] text-center drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
              YOU <span className="text-[#DF4601]">OWN IT.</span>
            </h2>
          </div>

          {/* TITLE 5: SUITED FOR 2027. + CTA & Call button */}
          <div
            className="absolute flex flex-col items-center justify-center w-full max-w-4xl px-4 space-y-6"
            style={{
              opacity: t5.opacity,
              visibility: t5.visible ? "visible" : "hidden",
              transform: `translateY(${t5.translateY.toFixed(1)}px)`,
              pointerEvents: t5.opacity > 0.5 ? "auto" : "none",
            }}
          >
            <h2 className="text-3xl xs:text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.15] text-center drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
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

        {/* 5-dot progress indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-30 bg-[#182848]/70 px-4 py-2 rounded-full border border-white/10 backdrop-blur-md">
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
      </div>
    </section>
  );
}
