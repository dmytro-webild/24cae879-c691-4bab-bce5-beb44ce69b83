import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Zap, Phone, HelpCircle, Lock, Award } from "lucide-react";
import ContactSection from "@/components/ContactSection";
import BlackFridayStackSection from "@/components/sections/BlackFridayStackSection";

export default function BlackFridayStackPage() {
  const phone = "(865) 445-4065";
  const phoneHref = "tel:8654454065";

  const stackFeatures = [
    {
      title: "Custom 2027 Website Design & Development",
      desc: "Fast, mobile-optimized custom business website built to capture leads and convert visitors into paying clients instantly.",
    },
    {
      title: "Google Business Profile Management & Optimization",
      desc: "Complete setup, category optimization, and local map pack rank building so local customers find you first when searching.",
    },
    {
      title: "Google Ads Campaign Launch",
      desc: "Targeted Search ad campaign built and launched to capture active, high-intent local buyers actively seeking your services.",
    },
  ];

  const ownershipTerms = [
    "You own your domain name 100%",
    "You own your full website code and assets",
    "You own your Google Business Profile account",
    "You own your Google Ads manager and campaign account",
    "No hostage fees or proprietary platform lock-in",
    "Full admin access transferred upon launch",
  ];

  const faqs = [
    {
      q: "What is the payment structure for The Black Friday Stack?",
      a: "The Black Friday Stack is $748 total — split $374 to start and $374 at launch. You review your complete setup before paying the launch balance.",
    },
    {
      q: "How many revisions do I get before launch?",
      a: "You get unlimited revisions before launch! We work directly with you until your website and ad campaign meet your exact specifications.",
    },
    {
      q: "Are Stack Care or assistant hours mandatory?",
      a: "No. Optional Stack Care is available for $300/month for upkeep only: website care and small updates, four Google Business Profile posts a month, review replies, a monthly ads check-in, and a one-page monthly report. Additional assistant hours are available at $15/hour, sold in 20-hour blocks. You can also handle upkeep yourself with 100% full account ownership.",
    },
  ];

  return (
    <div className="bg-white text-slate-900 font-sans">
      {/* HERO SECTION */}
      <section className="relative py-16 sm:py-24 bg-gradient-to-b from-slate-900 via-[#182848] to-[#0f192e] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DF4601] text-white text-xs font-bold uppercase tracking-wider">
                <Zap className="w-4 h-4 fill-current" /> All-In-One Growth Stack
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                The Black Friday Stack
              </h1>

              <p className="text-xl font-medium text-slate-200">
                Website Design + Google Business Profile + Google Ads launched together.
              </p>

              <p className="text-base text-slate-300 leading-relaxed max-w-xl">
                Get your complete digital customer acquisition system built, launched, and driving calls. Built specifically for small businesses looking for immediate growth without complex retains.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <Link
                  to="/contact"
                  className="btn-primary bg-[#DF4601] hover:bg-[#c33d01] text-white px-8 py-4 rounded-xl font-extrabold text-base shadow-xl text-center flex items-center justify-center gap-2"
                >
                  <span>Message Us to Start</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>

                <a
                  href={phoneHref}
                  className="px-6 py-4 rounded-xl bg-white/10 hover:bg-white/20 border border-slate-700 text-white font-bold text-base text-center flex items-center justify-center gap-2"
                >
                  <Phone className="w-5 h-5 text-[#DF4601]" />
                  <span>Call {phone}</span>
                </a>
              </div>
            </div>

            {/* PRICING CARD */}
            <div className="lg:col-span-5 bg-white text-slate-900 rounded-3xl p-8 shadow-2xl border-4 border-[#DF4601] relative">
              <div className="absolute -top-4 right-6 bg-[#DF4601] text-white text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full shadow">
                Split Payment Deal
              </div>

              <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider block">
                Total Price
              </span>

              <div className="text-5xl font-black text-[#182848] my-2">
                $748 <span className="text-base font-semibold text-[#DF4601]">total</span>
              </div>

              <p className="text-xs text-slate-600 mb-6 pb-6 border-b border-slate-200">
                Split payment model: $374 due to start and $374 due at launch. Work begins immediately; final balance is due only when your stack is launched to the public.
              </p>

              <div className="space-y-3 mb-6 text-sm font-semibold text-slate-700">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#DF4601] shrink-0" />
                  <span>Unlimited revisions before launch</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#DF4601] shrink-0" />
                  <span>100% Client Ownership (domain, website, Google profile, ad account)</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#DF4601] shrink-0 mt-0.5" />
                  <span>Optional Stack Care ($300/month upkeep only: website care &amp; small updates, 4 Google Business Profile posts/mo, review replies, monthly ads check-in, 1-page monthly report)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#DF4601] shrink-0" />
                  <span>Assistant hours: $15/hour (sold in 20-hour blocks)</span>
                </div>
              </div>

              <Link
                to="/contact"
                className="w-full btn-primary bg-[#DF4601] hover:bg-[#c33d01] text-white py-4 rounded-xl font-black text-center block text-base shadow-md"
              >
                Message Us to Start
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE STACK SECTION */}
      <BlackFridayStackSection />

      {/* THE THREE STACKED COMPONENTS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold text-[#DF4601] uppercase tracking-wider px-3 py-1 rounded-full bg-orange-50 border border-orange-200">
              Complete Launch Stack
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#182848]">
              Three Powerhouses Launched Together
            </h2>
            <p className="text-base text-slate-600">
              Why launch just a website when you can launch a complete customer acquisition ecosystem?
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stackFeatures.map((sf, idx) => (
              <div key={idx} className="p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-4 hover:border-[#DF4601] transition-colors">
                <div className="w-12 h-12 rounded-xl bg-[#182848] text-[#DF4601] font-black text-xl flex items-center justify-center">
                  0{idx + 1}
                </div>
                <h3 className="text-xl font-bold text-[#182848]">{sf.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{sf.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 100% CLIENT OWNERSHIP GUARANTEE */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-[#182848] text-xs font-bold uppercase tracking-wider">
                <Lock className="w-3.5 h-3.5 text-[#DF4601]" /> Total Control &amp; Ownership
              </div>
              <h2 className="text-3xl font-extrabold text-[#182848]">
                You Own Everything. No Locks. No Hostages.
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Many agencies trap clients inside proprietary systems or retain ownership of domain names and ad accounts. At DigiSuite 2027, you own your domain, website, Google profile, and ad account 100%.
              </p>
            </div>

            <div className="lg:col-span-7 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-[#182848] mb-4 flex items-center gap-2">
                <Award className="w-5 h-5 text-[#DF4601]" /> Ownership &amp; Revision Guarantee
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                {ownershipTerms.map((term, idx) => (
                  <div key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#DF4601] shrink-0 mt-0.5" />
                    <span className="font-semibold text-slate-800">{term}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VISIBLE FAQ (3 QUESTIONS) */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-12">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-wider">
              <HelpCircle className="w-3.5 h-3.5 text-[#DF4601]" /> Stack FAQs
            </div>
            <h2 className="text-3xl font-extrabold text-[#182848]">
              Black Friday Stack Questions
            </h2>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <h3 className="text-lg font-bold text-[#182848] flex items-start gap-3">
                  <span className="text-[#DF4601] font-extrabold">Q:</span>
                  <span>{faq.q}</span>
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed pl-7">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSE CTA */}
      <ContactSection
        title="Message Us to Start"
        subtitle="Ready to launch website design + Google Business Profile + Google Ads together? Fill out the form or call (865) 445-4065."
      />
    </div>
  );
}
