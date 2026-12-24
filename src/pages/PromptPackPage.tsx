import { ArrowRight, CheckCircle2, ShieldCheck, Gift, Phone, Sparkles, FileText, Check } from "lucide-react";

export default function PromptPackPage() {
  const phone = "(865) 445-4065";
  const phoneHref = "tel:8654454065";
  const checkoutUrl = "https://square.link/u/FMBSxhEk";

  return (
    <div className="bg-white text-slate-900 font-sans">
      {/* HERO SECTION */}
      <section className="relative py-16 sm:py-24 bg-gradient-to-b from-[#0e172a] via-[#182848] to-[#121d33] text-white overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(223,70,1,0.15),transparent_50%)] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DF4601] text-white text-xs font-bold uppercase tracking-wider mb-6 shadow-md">
            <Sparkles className="w-4 h-4 fill-current" /> DigiSuite 2027 Resource
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight mb-6">
            Real-Job AI Prompts for Cleaning &amp; Cleanout Businesses
          </h1>

          <p className="text-xl sm:text-2xl font-semibold text-amber-400 mb-8 max-w-3xl mx-auto leading-snug">
            Quotes, Hoarding, Turnovers &amp; Crew — built from real jobs at a real cleaning company.
          </p>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 backdrop-blur-sm max-w-3xl mx-auto text-left mb-8 shadow-xl">
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-medium">
              You know the stretch after dinner when you are still answering the same quote requests and review replies for the third time this week. This pack was built to end that.
            </p>
          </div>

          {/* TOP CTA BUTTON */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-[#DF4601] hover:bg-[#c33d01] text-white px-8 py-4 rounded-xl font-extrabold text-lg shadow-xl text-center inline-flex items-center justify-center gap-3 transition-all duration-200 transform hover:-translate-y-0.5"
            >
              <span>Get the pack — $27</span>
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* BODY CONTENT & DETAILS SECTION */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-10">
            {/* Paragraph 2 Card */}
            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center gap-3 text-[#182848] font-bold text-lg border-b border-slate-200 pb-3">
                <FileText className="w-6 h-6 text-[#DF4601] shrink-0" />
                <span>57 Engineered Prompts</span>
              </div>
              <p className="text-base text-slate-700 leading-relaxed">
                57 engineered prompts, each one built from a real situation at HCOB Property Services, a working cleaning and cleanout company in Baltimore. Every prompt carries the role, the real context, the details to fill in, the exact job, the output format, tone rules, and a standard for what good looks like. Two setup prompts teach the AI your business and your voice first, so the answers sound like you.
              </p>
            </div>

            {/* Paragraph 3 Card */}
            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center gap-3 text-[#182848] font-bold text-lg border-b border-slate-200 pb-3">
                <CheckCircle2 className="w-6 h-6 text-[#DF4601] shrink-0" />
                <span>What's Inside</span>
              </div>
              <p className="text-base text-slate-700 leading-relaxed">
                Inside: estimates and quotes; deposits, payments and job day; lead follow up; sensitive jobs (hoarding, estates, evictions, emergencies); reviews and reputation; hiring and crew; social posts. Plus 6 Quick Editing Commands that fix AI output in one line.
              </p>
            </div>

            {/* Paragraph 4 Badge/Notice */}
            <div className="p-6 rounded-2xl bg-orange-50/70 border border-orange-200/80 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#DF4601] text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                <Check className="w-6 h-6 stroke-[3]" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#182848] mb-1">
                  Cross-Platform Tested
                </h3>
                <p className="text-base text-slate-700 leading-relaxed">
                  Tested in ChatGPT, Claude and Gemini with real job details before it ever went on sale.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING, BONUS & GUARANTEE CARD SECTION */}
      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-2xl border-4 border-[#DF4601] relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-[#DF4601] text-white text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-bl-xl shadow-sm">
              Limited Time Founding Offer
            </div>

            <div className="mb-8 pt-2">
              <p className="text-xl sm:text-2xl font-black text-[#182848] leading-snug">
                Founding price $27 through Monday January 4, 2027. Then $37.
              </p>
            </div>

            {/* Bonus Box */}
            <div className="p-6 rounded-2xl bg-amber-50 border border-amber-200 mb-6 flex items-start gap-3.5">
              <Gift className="w-6 h-6 text-[#DF4601] shrink-0 mt-0.5" />
              <p className="text-base font-semibold text-slate-800 leading-relaxed">
                Founding buyers also get a free 15 minute Google listing review with Cory, plus free updates.
              </p>
            </div>

            {/* Guarantee Box */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 mb-8 flex items-start gap-3.5">
              <ShieldCheck className="w-6 h-6 text-[#182848] shrink-0 mt-0.5" />
              <p className="text-base font-medium text-slate-700 leading-relaxed">
                If the pack is not for you, email us within 7 days of purchase and we will make it right.
              </p>
            </div>

            {/* BOTTOM CTA BUTTON */}
            <div className="text-center">
              <a
                href={checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#DF4601] hover:bg-[#c33d01] text-white py-4 px-8 rounded-xl font-extrabold text-xl shadow-xl inline-flex items-center justify-center gap-3 transition-all duration-200 transform hover:-translate-y-0.5"
              >
                <span>Get the pack — $27</span>
                <ArrowRight className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* PAGE FOOTER LINE / QUESTIONS CALLOUT */}
      <section className="py-12 bg-[#182848] text-white border-t border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <div className="inline-flex items-center gap-2 text-slate-300 text-sm sm:text-base font-semibold">
            <Phone className="w-4 h-4 text-[#DF4601]" />
            <a href={phoneHref} className="hover:text-[#DF4601] transition-colors">
              Questions: {phone}, Monday to Saturday 8am to 7pm Eastern.
            </a>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 font-medium">
            DigiSuite 2027, Suited for business in 2027.
          </p>
        </div>
      </section>
    </div>
  );
}
