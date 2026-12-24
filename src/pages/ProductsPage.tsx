import { ArrowRight, Gift, ShieldCheck, Phone, Sparkles, Clock, CheckCircle2, Package } from "lucide-react";

export default function ProductsPage() {
  const phoneHref = "tel:8654454065";
  const checkoutUrl = "https://square.link/u/FMBSxhEk";

  return (
    <div className="bg-white text-slate-900 font-sans">
      {/* HERO HEADER */}
      <section className="relative py-16 sm:py-24 bg-gradient-to-b from-[#0e172a] via-[#182848] to-[#121d33] text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(223,70,1,0.15),transparent_50%)] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DF4601] text-white text-xs font-bold uppercase tracking-wider mb-6 shadow-md">
            <Sparkles className="w-4 h-4 fill-current" /> DigiSuite 2027
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight mb-6">
            The DigiSuite Product Suite
          </h1>

          <p className="text-lg sm:text-xl font-medium text-slate-200 max-w-3xl mx-auto leading-relaxed">
            Tools built from real jobs, for owners who do the work. Made by DigiSuite 2027, the team behind HCOB Property Services.
          </p>
        </div>
      </section>

      {/* LIVE PRODUCT CARD SECTION */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-2xl border-2 border-orange-200 relative overflow-hidden ring-1 ring-orange-100">
            <div className="inline-flex items-center gap-1.5 bg-[#DF4601] text-white text-xs font-black uppercase tracking-widest px-3.5 py-1.5 rounded-full shadow-sm mb-6">
              <CheckCircle2 className="w-3.5 h-3.5" /> Live Product
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#182848] tracking-tight mb-4 leading-snug">
              Real-Job AI Prompts for Cleaning &amp; Cleanout Businesses
            </h2>

            <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-medium mb-6">
              57 engineered prompts in 8 sections, tested in ChatGPT, Claude and Gemini.
            </p>

            <div className="p-6 rounded-2xl bg-amber-50/80 border border-amber-200/80 mb-6 space-y-3">
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-[#DF4601] shrink-0 mt-0.5" />
                <p className="text-base font-bold text-[#182848] leading-snug">
                  Founding price $27 through Monday January 4, 2027, then $37.
                </p>
              </div>

              <div className="flex items-start gap-3 pt-1 border-t border-amber-200/60">
                <Gift className="w-5 h-5 text-[#DF4601] shrink-0 mt-0.5" />
                <p className="text-sm sm:text-base font-medium text-slate-800 leading-relaxed">
                  Founding buyers also get a free 15 minute Google listing review with Cory and free updates.
                </p>
              </div>
            </div>

            {/* BUY BUTTON */}
            <div className="mb-6">
              <a
                href={checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-[#DF4601] hover:bg-[#c33d01] text-white py-4 px-8 rounded-xl font-extrabold text-lg sm:text-xl shadow-xl inline-flex items-center justify-center gap-3 transition-all duration-200 transform hover:-translate-y-0.5"
              >
                <span>Get the Prompt Pack — $27 founding</span>
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>

            {/* REFUND LINE */}
            <div className="flex items-center gap-2 text-sm text-slate-600 font-medium">
              <ShieldCheck className="w-4 h-4 text-[#182848] shrink-0" />
              <span>Email us within 7 days of purchase and we will make it right.</span>
            </div>
          </div>
        </div>
      </section>

      {/* DROPPING NEXT SECTION */}
      <section className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-200 text-[#182848] text-xs font-bold uppercase tracking-wider mb-3">
              <Clock className="w-3.5 h-3.5" /> Coming Soon
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#182848] tracking-tight">
              Dropping next in the suite
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            {/* CARD 1 */}
            <div className="bg-white rounded-2xl p-7 shadow-md border border-slate-200 hover:border-slate-300 transition-shadow flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#DF4601] border border-orange-200 flex items-center justify-center mb-5">
                  <Package className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-[#182848] mb-3 leading-snug">
                  Cleanout Operator Kit: Hoarding &amp; Estate Edition
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed font-normal">
                  149 pages: cleanout pricing with worked math, photo assessment, the 3 step sort system, crew SOPs, worksheets.
                </p>
              </div>
            </div>

            {/* CARD 2 */}
            <div className="bg-white rounded-2xl p-7 shadow-md border border-slate-200 hover:border-slate-300 transition-shadow flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#DF4601] border border-orange-200 flex items-center justify-center mb-5">
                  <Package className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-[#182848] mb-3 leading-snug">
                  Cleaning Business SOP &amp; Pricing Kit
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed font-normal">
                  215 pages: pricing, quote pack, room by room SOPs, hiring, paperwork, worksheets.
                </p>
              </div>
            </div>
          </div>

          <p className="text-center text-sm font-medium text-slate-500 italic">
            New operator products are added to the suite as they are finished and approved.
          </p>
        </div>
      </section>

      {/* QUESTIONS SECTION NEAR BOTTOM */}
      <section className="py-12 bg-[#182848] text-white border-t border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <div className="inline-flex items-center gap-2 text-slate-200 text-base sm:text-lg font-semibold">
            <Phone className="w-5 h-5 text-[#DF4601]" />
            <a href={phoneHref} className="hover:text-[#DF4601] transition-colors">
              Questions? Call (865) 445-4065, Monday to Saturday, 8am to 7pm Eastern.
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
