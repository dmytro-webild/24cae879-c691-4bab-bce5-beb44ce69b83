import { Link } from "react-router-dom";
import {
  ArrowRight,
  Zap,
  Phone,
  CheckCircle2,
  Sparkles,
  HelpCircle,
  Share2,
  PhoneCall,
  Search,
  Code,
  Bot,
  UserCheck,
  Building2,
  Home,
  Car,
  Sparkle,
  Key,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";
import ContactSection from "@/components/ContactSection";

export default function HomePage() {
  const phone = "(865) 445-4065";
  const phoneHref = "tel:8654454065";

  const coreServices = [
    {
      title: "Social Media Marketing",
      href: "/social-media-marketing",
      icon: Share2,
      desc: "Daily custom content, direct engagement, and modern campaign management that builds brand authority on platforms where your customers hang out.",
    },
    {
      title: "Cold Calling",
      href: "/cold-calling",
      icon: PhoneCall,
      desc: "Professional, scripted outbound calling representatives securing targeted B2B meetings and warm sales appointments for your pipeline.",
    },
    {
      title: "SEO",
      href: "/seo",
      icon: Search,
      desc: "Search engine optimization engineered for high commercial intent keywords, local map rankings, and organic web traffic.",
    },
    {
      title: "Website Development",
      href: "/website-development",
      icon: Code,
      desc: "High-speed 2027 custom websites built phone-first with high conversion architecture, zero fluff, and instant page loads.",
    },
    {
      title: "AI Implementation",
      href: "/ai-implementation",
      icon: Bot,
      desc: "Automated customer response workflows, intelligent lead triage, and smart 24/7 appointment schedulers built into your site.",
    },
    {
      title: "Virtual Professionals",
      href: "/virtual-professionals",
      icon: UserCheck,
      desc: "Dedicated administrative, sales, and operational virtual assistants trained to handle customer inquiries and streamline day-to-day work.",
    },
  ];

  const supportingServices = [
    { name: "Google Business Profile Management", href: "/google-business-profile-management" },
    { name: "Google Ads Management", href: "/google-ads-management" },
    { name: "Facebook & Instagram Ads", href: "/facebook-and-instagram-ads" },
    { name: "Email Marketing", href: "/email-marketing" },
    { name: "Text Message Marketing", href: "/text-message-marketing" },
    { name: "Blog & Content Writing", href: "/blog-and-content-writing" },
    { name: "Online Stores", href: "/online-stores" },
    { name: "Landing Pages & Funnels", href: "/landing-pages-and-funnels" },
    { name: "Logo & Branding", href: "/logo-and-branding" },
    { name: "Review Management", href: "/review-management" },
    { name: "Booking & CRM Setup", href: "/booking-and-crm-setup" },
  ];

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
      <section
        id="hero"
        data-webild-section="Hero"
        className="relative py-20 lg:py-32 bg-gradient-to-b from-slate-50 via-white to-slate-50 border-b border-slate-200 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 border border-orange-200 text-[#DF4601] text-xs sm:text-sm font-extrabold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" /> DigiSuite 2027 — Suited for business in 2027.
            </div>

            {/* EXACT REQUIRED H1 */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#182848] tracking-tight leading-tight">
              You're wasting money, and spending time if you aren't using 2027 technology in your business!
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
              We provide modern marketing, automated AI tools, and dedicated support systems for small businesses nationwide. Based in Baltimore, Maryland.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Link
                to="/contact"
                className="w-full sm:w-auto btn-primary bg-[#DF4601] hover:bg-[#c33d01] text-white px-8 py-4 rounded-xl font-extrabold text-base shadow-xl transition-all flex items-center justify-center gap-2"
              >
                <span>Message Us to Start</span>
                <ArrowRight className="w-5 h-5" />
              </Link>

              <a
                href={phoneHref}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white border border-slate-300 hover:border-[#182848] text-[#182848] font-bold text-base flex items-center justify-center gap-2 shadow-sm transition-colors"
              >
                <Phone className="w-5 h-5 text-[#DF4601]" />
                <span>Call {phone}</span>
              </a>
            </div>

            <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-slate-500 font-semibold">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#DF4601]" /> Phone-First Layouts
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#DF4601]" /> 100% Client Account Ownership
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#DF4601]" /> Serving Small Businesses Nationwide
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PACKAGE: THE BLACK FRIDAY STACK */}
      <section id="featured-package" data-webild-section="FeaturedPackage" className="py-16 bg-gradient-to-r from-[#182848] to-[#0f192e] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-12 rounded-3xl bg-white/5 border border-slate-700 backdrop-blur-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-2xl">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DF4601] text-white text-xs font-bold uppercase tracking-wider">
                <Zap className="w-3.5 h-3.5 fill-current" /> Featured Growth Package
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                The Black Friday Stack
              </h2>

              <p className="text-lg text-slate-300 leading-relaxed">
                Website design + Google Business Profile + Google Ads launched together in one complete launch system.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-200">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#DF4601] shrink-0" />
                  <span>Website Design &amp; Development</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#DF4601] shrink-0" />
                  <span>Google Business Profile Optimization</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#DF4601] shrink-0" />
                  <span>Google Ads Campaign Setup &amp; Launch</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#DF4601] shrink-0" />
                  <span>100% You Own Domain &amp; Ad Account</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/black-friday-stack"
                  className="btn-primary bg-[#DF4601] hover:bg-[#c33d01] text-white px-6 py-3.5 rounded-xl font-bold text-sm shadow-lg flex items-center gap-2"
                >
                  View Package Details
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact"
                  className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-slate-600 transition-colors"
                >
                  Message Us to Start
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white text-slate-900 p-6 sm:p-8 rounded-2xl shadow-xl space-y-4">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                Launch Deal Highlights
              </span>
              <div className="text-3xl font-extrabold text-[#182848]">
                $748 <span className="text-sm font-medium text-slate-500">total</span>
              </div>
              <p className="text-xs text-slate-600">
                Split payment model: $374 to start and $374 at launch. Unlimited revisions before launch. You own everything outright.
              </p>
              <div className="border-t border-slate-200 pt-3 space-y-2 text-xs font-semibold text-slate-700">
                <p>• Optional Stack Care: $300/month (upkeep only: website care, small updates, 4 Google Profile posts/mo, review replies, monthly ads check-in, 1-page report)</p>
                <p>• Assistant hours: $15/hour (sold in 20-hour blocks)</p>
              </div>
              <Link
                to="/black-friday-stack"
                className="w-full btn-primary bg-[#182848] hover:bg-[#DF4601] text-white py-3 rounded-xl font-bold text-center block transition-colors text-sm"
              >
                Learn More About The Stack
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SIX CORE SERVICES BLOCKS */}
      <section id="core-services" data-webild-section="CoreServices" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-extrabold text-[#DF4601] uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-orange-50 border border-orange-200 inline-block">
              Core Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#182848]">
              Six Core Services Engineered for 2027 Business
            </h2>
            <p className="text-base text-slate-600">
              Modern digital infrastructure built to acquire customers, save labor time, and generate revenue.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreServices.map((svc, idx) => {
              const IconComp = svc.icon;
              return (
                <div
                  key={idx}
                  className="bg-slate-50 border border-slate-200 rounded-2xl p-8 hover:shadow-xl hover:border-[#DF4601] transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-[#182848] text-white flex items-center justify-center group-hover:bg-[#DF4601] transition-colors shadow-md">
                      <IconComp className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-[#182848]">
                      {svc.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {svc.desc}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-slate-200/80 mt-6">
                    <Link
                      to={svc.href}
                      className="text-sm font-bold text-[#DF4601] group-hover:text-[#182848] flex items-center justify-between"
                    >
                      <span>Explore {svc.title}</span>
                      <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* STRIP OF ELEVEN SUPPORTING SERVICES */}
      <section id="supporting-services" data-webild-section="SupportingServices" className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">
                Full-Suite Marketing &amp; Operations
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#182848]">
                Eleven Supporting Services
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 max-w-md">
              Targeted add-ons and specialized campaigns to support your primary growth engine.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {supportingServices.map((item, idx) => (
              <Link
                key={idx}
                to={item.href}
                className="p-4 rounded-xl bg-white border border-slate-200 hover:border-[#DF4601] hover:shadow-md transition-all flex items-center justify-between group"
              >
                <span className="text-sm font-bold text-[#182848] group-hover:text-[#DF4601] transition-colors">
                  {item.name}
                </span>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#DF4601] group-hover:translate-x-1 transition-all shrink-0 ml-2" />
              </Link>
            ))}
          </div>
        </div>
      </section>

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
