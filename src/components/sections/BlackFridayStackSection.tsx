import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Globe,
  MapPin,
  Megaphone,
  CheckCircle2,
  ArrowRight,
  Phone,
  Sparkles,
  Check,
  Building2,
  Wrench,
} from "lucide-react";

interface CardItem {
  id: string;
  title: string;
  subtext: string;
  icon: React.ElementType;
  tag: string;
}

const STACK_CARDS: CardItem[] = [
  {
    id: "website",
    title: "Website",
    subtext: "built around how your customers call and book",
    icon: Globe,
    tag: "High-Speed 2027 Site",
  },
  {
    id: "gbp",
    title: "Google Business Profile",
    subtext: "set up complete, so you show up right on the map",
    icon: MapPin,
    tag: "Map Pack Setup",
  },
  {
    id: "ads",
    title: "Google Ads",
    subtext: "your ad account built and launched, aimed at your service area",
    icon: Megaphone,
    tag: "Search Campaign Launch",
  },
];

export default function BlackFridayStackSection() {
  const [snapped, setSnapped] = useState<string[]>([]);
  const [pulseButton, setPulseButton] = useState(false);

  // Inputs state for "See your Stack"
  const [businessName, setBusinessName] = useState("Harbor Street Painting");
  const [trade, setTrade] = useState("Painting Contractor");
  const [town, setTown] = useState("Baltimore");

  const isAllSnapped = snapped.length === 3;

  const handleCardClick = (id: string) => {
    setSnapped((prev) => {
      let next: string[];
      if (prev.includes(id)) {
        next = prev.filter((item) => item !== id);
      } else {
        next = [...prev, id];
      }
      if (next.length === 3 && prev.length < 3) {
        setPulseButton(true);
      }
      return next;
    });
  };

  useEffect(() => {
    if (pulseButton) {
      const timer = setTimeout(() => setPulseButton(false), 1500);
      return () => clearTimeout(timer);
    }
  }, [pulseButton]);

  const displayBusiness = businessName.trim() || "Your Business Name";
  const displayTrade = trade.trim() || "Your Trade";
  const displayTown = town.trim() || "Your Town";

  const getTallyText = () => {
    if (snapped.length === 3) {
      return "$748 · $374 today · $374 at launch";
    }
    if (snapped.length === 2) {
      return "$500 tally · 2 of 3 pieces snapped";
    }
    if (snapped.length === 1) {
      return "$250 tally · 1 of 3 pieces snapped";
    }
    return "$0 tally · Click cards to snap your stack";
  };

  return (
    <section
      id="black-friday-stack"
      data-webild-section="BlackFridayStack"
      className="py-16 sm:py-24 bg-[#182848] text-white relative overflow-hidden"
    >
      {/* Background glow effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#DF4601]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#DF4601] text-white text-xs sm:text-sm font-extrabold uppercase tracking-wider shadow-lg">
            <Sparkles className="w-4 h-4 fill-current" /> All-In-One Launch System
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            The Black Friday Stack. Three pieces, launched together.
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
            Click each card below to snap it into your custom growth frame and calculate your launch deal.
          </p>
        </div>

        {/* TOP LAYOUT: Frame on Left, Cards on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          {/* LEFT: Glowing Frame & Price Tally */}
          <div className="lg:col-span-6 flex flex-col justify-between bg-slate-900/80 border-2 border-[#DF4601]/40 rounded-3xl p-6 sm:p-8 shadow-[0_0_30px_rgba(223,70,1,0.25)] relative backdrop-blur-md">
            <div>
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#DF4601] animate-pulse" />
                  Interactive Stack Frame
                </span>
                <span className="text-xs font-semibold text-[#DF4601] bg-[#DF4601]/10 px-2.5 py-1 rounded-full border border-[#DF4601]/30">
                  {snapped.length} / 3 Snapped
                </span>
              </div>

              {/* Inside Frame: Snapped Items Display */}
              <div className="space-y-4 min-h-[220px] flex flex-col justify-center">
                {snapped.length === 0 ? (
                  <div className="text-center py-10 px-4 border-2 border-dashed border-slate-700 rounded-2xl bg-slate-950/40">
                    <p className="text-slate-400 text-sm font-medium">
                      Frame is empty.
                    </p>
                    <p className="text-slate-500 text-xs mt-1">
                      Click cards on the right to snap pieces into your stack.
                    </p>
                  </div>
                ) : (
                  STACK_CARDS.filter((item) => snapped.includes(item.id)).map((item) => {
                    const IconComp = item.icon;
                    return (
                      <div
                        key={item.id}
                        className="p-4 rounded-xl bg-gradient-to-r from-[#182848] to-slate-900 border border-[#DF4601] shadow-[0_0_15px_rgba(223,70,1,0.35)] flex items-center justify-between gap-4 animate-in fade-in zoom-in-95 duration-300"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-[#DF4601] text-white flex items-center justify-center shrink-0 shadow">
                            <IconComp className="w-5 h-5" />
                          </div>
                          <div>
                            <h4 className="text-base font-bold text-white flex items-center gap-2">
                              {item.title}
                              <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded font-mono">
                                {item.tag}
                              </span>
                            </h4>
                            <p className="text-xs text-slate-300">{item.subtext}</p>
                          </div>
                        </div>
                        <Check className="w-5 h-5 text-[#DF4601] shrink-0" />
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Price Tally & Action */}
            <div className="pt-6 border-t border-slate-800 mt-6 space-y-4">
              <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800 text-center">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                  Price Tally
                </span>
                <div
                  className={`text-xl sm:text-2xl font-black transition-all ${
                    isAllSnapped ? "text-[#DF4601] scale-105" : "text-white"
                  }`}
                >
                  {getTallyText()}
                </div>
              </div>

              {isAllSnapped ? (
                <Link
                  to="/contact"
                  className={`w-full btn-primary bg-[#DF4601] hover:bg-[#c33d01] text-white py-4 rounded-2xl font-black text-base shadow-xl text-center flex items-center justify-center gap-2 transition-transform duration-300 ${
                    pulseButton ? "animate-bounce ring-4 ring-orange-500/50" : "hover:scale-[1.02]"
                  }`}
                >
                  <span>Start my Stack</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
              ) : (
                <button
                  onClick={() => setSnapped(["website", "gbp", "ads"])}
                  className="w-full py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-sm border border-slate-700 transition-colors flex items-center justify-center gap-2"
                >
                  <span>Snap All 3 Pieces</span>
                  <ArrowRight className="w-4 h-4 text-[#DF4601]" />
                </button>
              )}
            </div>
          </div>

          {/* RIGHT: Three Glossy Navy Cards */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-4">
            {STACK_CARDS.map((card) => {
              const IconComp = card.icon;
              const isSnapped = snapped.includes(card.id);

              return (
                <div
                  key={card.id}
                  onClick={() => handleCardClick(card.id)}
                  className={`p-6 rounded-2xl cursor-pointer select-none transition-all duration-300 flex items-start gap-4 border ${
                    isSnapped
                      ? "bg-[#182848] border-[#DF4601] shadow-[0_0_20px_rgba(223,70,1,0.4)] ring-2 ring-[#DF4601]/50 translate-x-1"
                      : "bg-slate-900/90 border-slate-700/80 hover:border-[#DF4601]/60 hover:bg-slate-800/90 shadow-lg"
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      isSnapped
                        ? "bg-[#DF4601] text-white shadow-md"
                        : "bg-slate-800 text-slate-300 group-hover:bg-[#DF4601]"
                    }`}
                  >
                    <IconComp className="w-6 h-6" />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-xl font-bold text-white">{card.title}</h3>
                      <span
                        className={`text-xs px-2.5 py-1 rounded-full font-bold transition-colors ${
                          isSnapped
                            ? "bg-[#DF4601] text-white"
                            : "bg-slate-800 text-slate-400"
                        }`}
                      >
                        {isSnapped ? "Snapped In" : "Click to Snap"}
                      </span>
                    </div>
                    <p className="text-sm text-slate-300 mt-1 leading-relaxed">
                      ({card.subtext})
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* MIDDLE LAYOUT: Live Panel 'See your Stack' */}
        <div className="bg-slate-900/90 border border-slate-700/80 rounded-3xl p-6 sm:p-10 shadow-2xl mb-16">
          <div className="max-w-2xl mb-8 space-y-2">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              See your Stack
            </h3>
            <p className="text-slate-400 text-xs sm:text-sm">
              Type your details below to see how your website header and map listing card transform in live navy and orange.
            </p>
          </div>

          {/* Inputs Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">
                Business Name
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="e.g. Harbor Street Painting"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#DF4601] transition-colors"
                />
                <Building2 className="w-4 h-4 text-slate-500 absolute right-3 top-3 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">
                Trade
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={trade}
                  onChange={(e) => setTrade(e.target.value)}
                  placeholder="e.g. Painter"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#DF4601] transition-colors"
                />
                <Wrench className="w-4 h-4 text-slate-500 absolute right-3 top-3 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">
                Town
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={town}
                  onChange={(e) => setTown(e.target.value)}
                  placeholder="e.g. Baltimore"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#DF4601] transition-colors"
                />
                <MapPin className="w-4 h-4 text-slate-500 absolute right-3 top-3 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Live Mock Previews */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-slate-950/60 p-6 rounded-2xl border border-slate-800">
            {/* Mock Website Header Preview */}
            <div className="lg:col-span-7 bg-[#182848] border border-slate-700 rounded-xl p-4 shadow-md space-y-3">
              <div className="flex items-center justify-between border-b border-slate-700/80 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#DF4601]" />
                  <span className="font-extrabold text-white text-sm sm:text-base tracking-tight truncate max-w-[200px] sm:max-w-[260px]">
                    {displayBusiness}
                  </span>
                </div>
                <span className="text-[10px] bg-orange-500/20 text-[#DF4601] font-bold px-2 py-0.5 rounded border border-[#DF4601]/40">
                  {displayTown} {displayTrade}
                </span>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-300 pt-1">
                <div className="flex items-center gap-3 font-medium text-[11px] sm:text-xs">
                  <span className="text-[#DF4601] font-bold">Services</span>
                  <span>About</span>
                  <span>Gallery</span>
                  <span>Reviews</span>
                </div>
                <div className="bg-[#DF4601] text-white px-3 py-1.5 rounded-lg font-bold text-[11px] flex items-center gap-1 shadow">
                  <Phone className="w-3 h-3" />
                  <span>Call Now</span>
                </div>
              </div>

              <div className="bg-slate-900/70 rounded-lg p-3 border border-slate-800 text-slate-300 text-xs flex items-center justify-between">
                <div>
                  <span className="text-white font-bold block">Top-Rated {displayTrade} in {displayTown}</span>
                  <span className="text-[11px] text-slate-400">Fast quotes • Guaranteed craftsmanship</span>
                </div>
                <span className="text-[10px] bg-[#182848] text-[#DF4601] px-2 py-1 rounded font-mono border border-slate-700">
                  2027 Stack
                </span>
              </div>
            </div>

            {/* Mock Map Listing Card Preview */}
            <div className="lg:col-span-5 bg-[#182848] border border-[#DF4601]/50 rounded-xl p-4 shadow-md space-y-2.5">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#DF4601] block">
                    Google Business Profile
                  </span>
                  <h4 className="font-extrabold text-white text-sm truncate max-w-[180px]">
                    {displayBusiness}
                  </h4>
                  <p className="text-xs text-slate-300">
                    {displayTrade} in {displayTown}, MD
                  </p>
                </div>
                <div className="w-8 h-8 rounded-lg bg-[#DF4601] text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
              </div>

              <div className="bg-slate-900/80 rounded-lg p-2.5 border border-slate-800 text-[11px] text-slate-300 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-emerald-400 font-semibold">✓ Map Listing Active</span>
                  <span className="text-slate-400">{displayTown} Service Area</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400 text-[10px]">
                  <span>• Website linked</span>
                  <span>• Direct phone setup</span>
                </div>
              </div>

              <div className="pt-1 flex items-center justify-between">
                <span className="text-[10px] text-slate-400">Google Ads verified</span>
                <span className="text-xs font-bold text-[#DF4601] flex items-center gap-1">
                  <span>Show on Map</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          </div>

          <p className="text-center text-slate-400 text-xs mt-4 italic">
            Preview only. Your real site is designed with you.
          </p>
        </div>

        {/* BOTTOM LAYOUT: Three Promise Lines */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-slate-800 text-slate-200">
          <div className="flex items-start gap-3 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
            <CheckCircle2 className="w-5 h-5 text-[#DF4601] shrink-0 mt-0.5" />
            <span className="text-xs sm:text-sm font-semibold">
              Unlimited revisions before launch, inside the agreed scope.
            </span>
          </div>

          <div className="flex items-start gap-3 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
            <CheckCircle2 className="w-5 h-5 text-[#DF4601] shrink-0 mt-0.5" />
            <span className="text-xs sm:text-sm font-semibold">
              You own the domain, website, profile and ad account.
            </span>
          </div>

          <div className="flex items-start gap-3 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
            <CheckCircle2 className="w-5 h-5 text-[#DF4601] shrink-0 mt-0.5" />
            <span className="text-xs sm:text-sm font-semibold">
              Ad spend is paid by you, straight to Google.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
