import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, HelpCircle, Phone, Sparkles, ShieldCheck } from "lucide-react";
import ContactSection from "./ContactSection";

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ServicePageProps {
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  includedItems: string[];
  whyItMattersTitle: string;
  whyItMattersBody: string;
  highlights: { title: string; desc: string }[];
  faqs: [FAQItem, FAQItem, FAQItem]; // Exactly 3 FAQs as requested
  ctaText?: string;
  extraSection?: React.ReactNode;
}

export default function ServicePageTemplate(props: ServicePageProps) {
  const phone = "(865) 445-4065";
  const phoneHref = "tel:8654454065";

  return (
    <div className="bg-white text-slate-900 font-sans">
      {/* Hero Header */}
      <section className="relative py-16 sm:py-24 bg-gradient-to-b from-slate-50 via-white to-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 border border-orange-200 text-[#DF4601] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" /> {props.badge}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#182848] tracking-tight leading-tight">
              {props.title}
            </h1>

            <p className="text-xl font-medium text-[#DF4601]">
              {props.subtitle}
            </p>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              {props.description}
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link
                to="/contact"
                className="btn-primary bg-[#DF4601] hover:bg-[#c33d01] text-white px-8 py-4 rounded-xl font-extrabold text-base shadow-lg transition-all text-center flex items-center justify-center gap-2"
              >
                <span>Message Us to Start</span>
                <ArrowRight className="w-5 h-5" />
              </Link>

              <a
                href={phoneHref}
                className="px-6 py-4 rounded-xl bg-white border border-slate-300 hover:border-[#182848] text-[#182848] font-bold text-base text-center flex items-center justify-center gap-2 shadow-sm transition-colors"
              >
                <Phone className="w-5 h-5 text-[#DF4601]" />
                <span>Call {phone}</span>
              </a>
            </div>

            <div className="pt-4 flex items-center gap-6 text-xs text-slate-500 font-medium">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#DF4601]" /> No Long-Term Lock-In
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#DF4601]" /> Baltimore-Based Team
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* What is Included Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <h2 className="text-3xl font-extrabold text-[#182848] tracking-tight">
                What is Included
              </h2>
              <p className="text-base text-slate-600">
                Everything we build comes ready to run. Here is exactly what is included with this service so you know what to expect from day one.
              </p>

              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <h3 className="text-sm font-bold text-[#182848] uppercase tracking-wider">
                  The DigiSuite 2027 Standard
                </h3>
                <p className="text-xs text-slate-600">
                  Every account gets dedicated setup, full ownership of work, and ongoing clear communication.
                </p>
                <a
                  href={phoneHref}
                  className="text-xs font-bold text-[#DF4601] hover:underline flex items-center gap-1"
                >
                  Questions? Call direct at {phone} <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {props.includedItems.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3 hover:border-[#DF4601] transition-colors"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#DF4601] shrink-0 mt-0.5" />
                    <span className="text-sm font-semibold text-[#182848]">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Optional Extra Section */}
      {props.extraSection}

      {/* Why It Matters / Key Highlights */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 space-y-3">
            <h2 className="text-3xl font-extrabold text-[#182848]">
              {props.whyItMattersTitle}
            </h2>
            <p className="text-base text-slate-600">
              {props.whyItMattersBody}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {props.highlights.map((h, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
                <div className="w-10 h-10 rounded-xl bg-orange-100 text-[#DF4601] font-extrabold flex items-center justify-center text-lg">
                  0{idx + 1}
                </div>
                <h3 className="text-lg font-bold text-[#182848]">{h.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visible FAQ Section (Exactly 3 Q&As) */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-12">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-wider">
              <HelpCircle className="w-3.5 h-3.5 text-[#DF4601]" /> Frequently Asked Questions
            </div>
            <h2 className="text-3xl font-extrabold text-[#182848]">
              Got Questions? We Have Answers.
            </h2>
            <p className="text-sm text-slate-500">
              Plain facts with zero fluff. Call us at {phone} if you need to talk right now.
            </p>
          </div>

          <div className="space-y-6">
            {props.faqs.map((faq, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-2"
              >
                <h3 className="text-lg font-bold text-[#182848] flex items-start gap-3">
                  <span className="text-[#DF4601] font-extrabold">Q:</span>
                  <span>{faq.question}</span>
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed pl-7">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final 'Message Us to Start' Close Section */}
      <ContactSection
        title="Message Us to Start"
        subtitle={`Ready to launch ${props.title.toLowerCase().replace(/digisuite 2027/gi, "DigiSuite 2027")} for your business? Send us a quick note or call (865) 445-4065.`}
      />
    </div>
  );
}
