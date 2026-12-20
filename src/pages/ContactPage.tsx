import ContactSection from "@/components/ContactSection";
import { Sparkles, CheckCircle2, ShieldCheck } from "lucide-react";

export default function ContactPage() {
  const phone = "(865) 445-4065";
  const phoneHref = "tel:8654454065";

  return (
    <div className="bg-white text-slate-900 font-sans">
      {/* Contact Hero */}
      <section className="py-16 bg-gradient-to-b from-slate-50 to-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 border border-orange-200 text-[#DF4601] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Baltimore Headquarters — Serving Small Businesses Nationwide
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#182848] tracking-tight">
            Contact DigiSuite 2027
          </h1>

          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Ready to upgrade your business with 2027 technology? Send us a message or call direct at <a href={phoneHref} className="text-[#DF4601] font-bold underline">{phone}</a>.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-slate-500 font-semibold">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#DF4601]" /> No Pushy Sales Pitches
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#DF4601]" /> Direct Baltimore Support Team
            </span>
          </div>
        </div>
      </section>

      {/* Main Form Section */}
      <ContactSection
        title="Message Us to Start"
        subtitle="Tell us about your business goals and what you need most. We reply fast and provide clear, plain-spoken answers."
      />
    </div>
  );
}
