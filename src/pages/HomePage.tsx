import { Link } from "react-router-dom";
import {
  ArrowRight,
  HelpCircle,
  Building2,
  Home,
  Car,
  Sparkle,
  Key,
} from "lucide-react";
import ContactSection from "@/components/ContactSection";
import HeroDigiSuite2027 from "@/components/sections/hero/HeroDigiSuite2027";
import BeforeAfterComparisonSection from "@/components/sections/BeforeAfterComparisonSection";
import BlackFridayStackSection from "@/components/sections/BlackFridayStackSection";
import OwnershipSection from "@/components/sections/OwnershipSection";
import BuiltForOurBusinessSection from "@/components/sections/BuiltForOurBusinessSection";
import OneTeamSection from "@/components/sections/OneTeamSection";
import AiImplementationSection from "@/components/sections/AiImplementationSection";
import SuitedFor2027Section from "@/components/sections/SuitedFor2027Section";
import BuiltForBusinessesSection from "@/components/sections/BuiltForBusinessesSection";

export default function HomePage() {
  const audiencePages = [
    { title: "Contractors", href: "/for-contractors", icon: Building2, desc: "Roofer, plumber, HVAC & remodel lead generation." },
    { title: "Property Managers", href: "/for-property-managers", icon: Key, desc: "Owner acquisition & tenant communication systems." },
    { title: "Car Dealers", href: "/for-car-dealers", icon: Car, desc: "Test drive booking & inventory display funnels." },
    { title: "Cleaning Companies", href: "/for-cleaning-companies", icon: Sparkle, desc: "Residential & commercial recurring contract pipelines." },
    { title: "Realtors", href: "/for-realtors", icon: Home, desc: "Exclusive seller lead funnels & listing showpieces." },
  ];

  const faqs = [
    {
      q: "Where is DigiSuite 2027 based?",
      a: "We are headquartered in Baltimore, Maryland, and we serve small businesses nationwide.",
    },
    {
      q: "How does DigiSuite 2027 help my business save money and time?",
      a: "By deploying modern 2027 technology—automated booking systems, AI response tools, optimized ads, and dedicated virtual professionals—we eliminate manual overhead and generate direct sales leads.",
    },
    {
      q: "How fast can we launch our new tech stack?",
      a: "Our Black Friday Stack and core campaigns can be built and launched together rapidly within days, giving you immediate local visibility.",
    },
    {
      q: "Do I retain full ownership of my website and ad accounts?",
      a: "Yes! You own your domain, website files, Google profile, and ad accounts 100%. No hidden lock-in, ever.",
    },
  ];

  return (
    <div className="bg-white text-slate-900 font-sans">
      {/* HERO SECTION */}
      <HeroDigiSuite2027 />

      {/* VISUAL TRANSFORMATION BEFORE-AND-AFTER SLIDER */}
      <BeforeAfterComparisonSection />

      {/* FEATURED PACKAGE: THE BLACK FRIDAY STACK */}
      <BlackFridayStackSection />

      {/* CLIENT OWNERSHIP GUARANTEE SECTION */}
      <OwnershipSection />

      {/* WE BUILT IT FOR OUR OWN BUSINESS FIRST */}
      <BuiltForOurBusinessSection />

      {/* ONE TEAM FOR EVERYTHING ONLINE SECTION */}
      <OneTeamSection />

      {/* WE HELP PEOPLE GET AI INTO THEIR BUSINESS */}
      <AiImplementationSection />

      {/* IS YOUR BUSINESS SUITED FOR 2027? */}
      <SuitedFor2027Section />

      {/* BUILT FOR BUSINESSES LIKE YOURS */}
      <BuiltForBusinessesSection />

      {/* 'WHO THIS IS FOR' STRIP */}
      <section id="who-this-is-for" data-webild-section="AudienceStrip" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-extrabold text-[#182848] uppercase tracking-wider px-3 py-1 rounded-full bg-slate-100">
              Industry Specializations
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#182848]">
              Who This Is For
            </h2>
            <p className="text-base text-slate-600">
              Customized lead systems engineered for specific industry workflows.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {audiencePages.map((aud, idx) => {
              const AudIcon = aud.icon;
              return (
                <Link
                  key={idx}
                  to={aud.href}
                  className="bg-slate-50 border border-slate-200 rounded-2xl p-6 text-center hover:bg-white hover:shadow-xl hover:border-[#DF4601] transition-all group flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-orange-50 text-[#DF4601] flex items-center justify-center mx-auto group-hover:bg-[#DF4601] group-hover:text-white transition-colors">
                      <AudIcon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-[#182848]">
                      {aud.title}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {aud.desc}
                    </p>
                  </div>
                  <div className="pt-4 text-xs font-bold text-[#DF4601] group-hover:underline flex items-center justify-center gap-1">
                    <span>View Solution</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3-STEP HOW IT WORKS */}
      <section id="how-it-works" data-webild-section="HowItWorks" className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-extrabold text-[#DF4601] uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-orange-100 border border-orange-200">
              Simple 3-Step Process
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#182848]">
              How It Works
            </h2>
            <p className="text-base text-slate-600">
              Zero hassle onboarding designed for busy business owners.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm relative space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#DF4601] text-white font-extrabold text-xl flex items-center justify-center shadow-md">
                1
              </div>
              <h3 className="text-xl font-bold text-[#182848]">
                1. Message us or comment 2027.
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Reach out via our contact form or call direct at (865) 445-4065. Tell us about your business goals and current bottleneck.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm relative space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#182848] text-white font-extrabold text-xl flex items-center justify-center shadow-md">
                2
              </div>
              <h3 className="text-xl font-bold text-[#182848]">
                2. We build your package.
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Our Baltimore team designs your website, sets up your ad accounts, configures your AI response systems, and verifies your profiles.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm relative space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#DF4601] text-white font-extrabold text-xl flex items-center justify-center shadow-md">
                3
              </div>
              <h3 className="text-xl font-bold text-[#182848]">
                3. You watch leads &amp; appointments come in.
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Launch your system into live operation. Watch new qualified phone calls, form messages, and booked appointments land straight in your inbox.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" data-webild-section="FAQ" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-wider">
              <HelpCircle className="w-3.5 h-3.5 text-[#DF4601]" /> Frequently Asked Questions
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#182848]">
              Everything You Need to Know
            </h2>
            <p className="text-slate-500 text-sm">
              Clear information for small business owners.
            </p>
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

      {/* CONTACT FORM SECTION */}
      <ContactSection
        title="Message Us to Start"
        subtitle="Fill out the contact form below or call us at (865) 445-4065 to get your 2027 tech stack built."
      />
    </div>
  );
}
