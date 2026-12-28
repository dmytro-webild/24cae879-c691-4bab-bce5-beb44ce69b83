import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Building2,
  ChevronDown,
  FileText,
  HelpCircle,
  Lock,
  Phone,
  Sparkles,
  Star,
} from "lucide-react";

interface CleaningKitTier {
  id: string;
  name: string;
  price: string;
  description: string;
  url: string;
  featured?: boolean;
}

interface AdditionalKitTier {
  price: string;
  url: string;
}

interface AdditionalKit {
  id: string;
  title: string;
  pages: string;
  priceLabel: string;
  outcome: string;
  tiers: [AdditionalKitTier, AdditionalKitTier];
}

interface GuideCardItem {
  id: string;
  title: string;
  url: string;
  note?: string;
}

interface GuideCluster {
  id: string;
  heading: string;
  guides: GuideCardItem[];
}

interface ProductFaqItem {
  id: string;
  question: string;
  answer: string;
}

const CLEANING_KIT_TIERS: CleaningKitTier[] = [
  {
    id: "cleaning-lite",
    name: "Lite",
    price: "$27",
    description:
      "The cleaning side — the room SOPs and printable service checklists",
    url: "https://square.link/u/BkRntNTO",
  },
  {
    id: "cleaning-core",
    name: "Core",
    price: "$47",
    description:
      "Start here — SOPs plus pricing, quotes, crew standards, and paperwork",
    url: "https://square.link/u/LAHhuFML",
    featured: true,
  },
  {
    id: "cleaning-pro",
    name: "Pro",
    price: "$97",
    description:
      "Everything in Core, plus the calculator sheet, hiring and training, the short stay turnover module, and the AI prompts",
    url: "https://square.link/u/Fju5NV5R",
  },
];

const ADDITIONAL_KITS: AdditionalKit[] = [
  {
    id: "property-manager-turnover-kit",
    title: "Property Manager Turnover Kit",
    pages: "31 pages",
    priceLabel: "$37 / $67",
    outcome:
      "Turn rental units faster with one checklist your crew and your property managers both follow.",
    tiers: [
      { price: "$37", url: "https://square.link/u/BfM5KOhK" },
      { price: "$67", url: "https://square.link/u/zTk41lxF" },
    ],
  },
  {
    id: "str-turnover-kit",
    title: "STR Turnover Kit",
    pages: "26 pages",
    priceLabel: "$47 / $87",
    outcome:
      "Same clean, every guest, every time. The turnover system short term rentals run on.",
    tiers: [
      { price: "$47", url: "https://square.link/u/0IelcKlu" },
      { price: "$87", url: "https://square.link/u/IdSsklk6" },
    ],
  },
  {
    id: "stage-the-empty",
    title: "Stage the Empty",
    pages: "47 pages",
    priceLabel: "$37 / $67",
    outcome:
      "Make an empty unit look like a home in photos, so it rents and sells faster.",
    tiers: [
      { price: "$37", url: "https://square.link/u/Fyc6P5on" },
      { price: "$67", url: "https://square.link/u/HR1Wopix" },
    ],
  },
];

const GUIDE_CLUSTERS: GuideCluster[] = [
  {
    id: "get-found",
    heading: "Get found",
    guides: [
      {
        id: "google-business-profile-that-actually-gets-calls",
        title: "Google Business Profile That Actually Gets Calls",
        url: "https://square.link/u/yU31ihJz",
      },
      {
        id: "get-chatgpt-to-recommend-your-business",
        title: "Get ChatGPT to Recommend Your Business",
        url: "https://square.link/u/WoBfA1n0",
      },
    ],
  },
  {
    id: "never-miss-the-customer",
    heading: "Never miss the customer",
    guides: [
      {
        id: "never-miss-a-customer-again",
        title: "Never Miss a Customer Again",
        url: "https://square.link/u/oclE7nJu",
      },
      {
        id: "reviews-on-autopilot",
        title: "Reviews on Autopilot",
        url: "https://square.link/u/bBDW72wj",
      },
      {
        id: "your-booking-page-and-price-list",
        title: "Your Booking Page and Price List",
        url: "https://square.link/u/oVRk8kw0",
      },
    ],
  },
  {
    id: "run-the-job-better",
    heading: "Run the job better",
    guides: [
      {
        id: "autopilot-posting-setup",
        title: "Autopilot Posting Setup",
        url: "https://square.link/u/bamKAGt1",
      },
      {
        id: "quote-from-photos",
        title: "Quote From Photos",
        url: "https://square.link/u/9bP6Lt0I",
        note: "Pairs well with the Cleanout Operator Kit.",
      },
      {
        id: "before-and-after-photos-that-sell-the-job",
        title: "Before and After Photos That Sell the Job",
        url: "https://square.link/u/avytc9i0",
      },
    ],
  },
  {
    id: "protect-yourself",
    heading: "Protect yourself",
    guides: [
      {
        id: "scam-proof-your-phone-and-accounts",
        title: "Scam Proof Your Phone and Accounts",
        url: "https://square.link/u/bAxGDd42",
      },
      {
        id: "understand-any-official-letter-with-ai",
        title: "Understand Any Official Letter With AI",
        url: "https://square.link/u/mKlLNfsw",
      },
    ],
  },
];

const PRODUCTS_FAQS: ProductFaqItem[] = [
  {
    id: "delivery-after-payment",
    question: "How do I get my product after I pay?",
    answer:
      "Every product is a PDF delivered through Square after checkout. Keep your Square receipt. If your file does not come through, call (865) 445-4065, Monday to Saturday, 8am to 7pm Eastern, and we will make sure you get it.",
  },
  {
    id: "product-format",
    question: "What format are the products?",
    answer:
      "PDF. Read them on your phone, tablet, or computer, and print what you need on the job.",
  },
  {
    id: "subscription",
    question: "Is this a subscription?",
    answer:
      "No. Kits and guides are one time payments. (Stack Care is a monthly service, sold separately.)",
  },
  {
    id: "crew-use",
    question: "Can my crew use these?",
    answer: "Yes. The kits are written to be handed to a crew and followed.",
  },
  {
    id: "done-for-me",
    question: "What if I want it done for me instead?",
    answer: "That is the Stack, below.",
  },
];

export default function ProductsPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const phoneHref = "tel:8654454065";
  const promptPackUrl = "https://square.link/u/FMBSxhEk";
  const cleanoutCoreUrl = "https://square.link/u/Mc0igO40";
  const cleanoutProUrl = "https://square.link/u/o9KAsGi3";

  const toggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="bg-white text-slate-900 font-sans">
      {/* HEADLINE SECTION */}
      <section
        id="products-hero"
        data-section="products-hero"
        className="relative py-16 sm:py-24 bg-[#182848] text-white overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(223,70,1,0.16),transparent_55%)] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DF4601] text-white text-xs font-bold uppercase tracking-wider shadow-md">
            <Sparkles className="w-4 h-4 fill-current" />
            <span>DigiSuite 2027</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Systems from a real cleaning and cleanout business, ready to run in yours.
          </h1>

          <p className="text-base sm:text-xl font-medium text-slate-200 max-w-3xl mx-auto leading-relaxed">
            Every kit and guide below was built from the way HCOB Property Services actually runs its jobs, its phones, and its marketing in Baltimore. Buy it once, use it on your next job.
          </p>

          <div className="pt-2 flex justify-center">
            <p className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-white/10 border border-white/20 text-xs sm:text-sm font-semibold text-white">
              <Star className="w-4 h-4 text-[#DF4601] fill-[#DF4601] shrink-0" />
              <span>
                Built by the team behind HCOB Property Services — 51 Google reviews at 4.9 stars.
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* HERO CARD SECTION */}
      <section
        id="prompt-pack"
        data-section="prompt-pack"
        className="py-16 sm:py-20 bg-white"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border-2 border-[#DF4601] relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#DF4601]" />

            <div className="inline-flex items-center gap-1.5 bg-[#DF4601] text-white text-xs font-extrabold uppercase tracking-wider px-3.5 py-1.5 rounded-full mb-5">
              <Sparkles className="w-3.5 h-3.5 fill-current" />
              <span>Prompt Pack</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#182848] tracking-tight mb-4 leading-tight">
              Real-Job AI Prompts for Cleaning &amp; Cleanout Businesses
            </h2>

            <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-medium mb-6">
              57 prompts written from real jobs, not theory. Quote replies, follow ups, reviews, crew messages, and marketing, ready to paste into the AI tool you already use.
            </p>

            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-sm sm:text-base font-bold text-[#182848] mb-6">
              <FileText className="w-4 h-4 text-[#DF4601] shrink-0" />
              <span>57 prompts · 122 pages · PDF</span>
            </div>

            <div className="p-5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-200 mb-7">
              <p className="text-base sm:text-lg font-bold text-[#182848] leading-snug flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span className="text-3xl sm:text-4xl font-extrabold text-[#182848] tabular-nums">
                  $27
                </span>
                <span>
                  founding price through Monday, January 4, 2027 — then $37.
                </span>
              </p>
            </div>

            <div className="space-y-3">
              <a
                href={promptPackUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[48px] bg-[#DF4601] hover:bg-[#c33d01] text-white py-3.5 px-8 rounded-xl font-extrabold text-base sm:text-lg shadow-lg inline-flex items-center justify-center gap-2.5 transition-colors"
              >
                <span>Buy the Prompt Pack</span>
                <ArrowRight className="w-5 h-5 shrink-0" />
              </a>

              <p className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                <Lock className="w-4 h-4 text-[#182848] shrink-0" />
                <span>Secure checkout by Square. One time payment.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* KITS SECTION */}
      <section
        id="operating-kits"
        data-section="operating-kits"
        className="py-16 sm:py-24 bg-slate-50 border-t border-slate-200"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#182848] tracking-tight leading-tight">
              Run the whole job the same way, every time.
            </h2>
            <p className="text-base sm:text-lg text-slate-600 font-medium leading-relaxed">
              Full operating kits for owners who want the paperwork, pricing, and crew steps already written.
            </p>
          </div>

          <div className="space-y-10">
            {/* CARD 1: CLEANOUT OPERATOR KIT */}
            <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-lg border border-slate-200">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="inline-flex items-center gap-1.5 bg-[#182848] text-white text-xs font-extrabold uppercase tracking-wider px-3.5 py-1.5 rounded-full">
                  Operating Kit
                </span>
                <span className="inline-flex items-center gap-1.5 bg-slate-100 border border-slate-200 text-[#182848] text-xs font-bold px-3.5 py-1.5 rounded-full">
                  <FileText className="w-3.5 h-3.5 text-[#DF4601]" />
                  149 pages
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#182848] tracking-tight mb-3 leading-snug">
                Cleanout Operator Kit
              </h3>

              <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-medium mb-5">
                Price, staff, and run cleanouts and hoarding jobs with one system, from the first photo to the final walkthrough.
              </p>

              <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 mb-7">
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  <span className="font-extrabold text-[#182848]">Inside: </span>
                  pricing, photo assessment, the keep / let go sort system, word for word scripts, crew SOPs, safety, disposal, paperwork, and a 12 prompt AI mini pack.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:max-w-lg">
                <a
                  href={cleanoutCoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[48px] bg-[#182848] hover:bg-[#101c34] text-white py-3.5 px-6 rounded-xl font-extrabold text-base shadow-md inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Buy Core $47</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </a>

                <a
                  href={cleanoutProUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[48px] bg-[#DF4601] hover:bg-[#c33d01] text-white py-3.5 px-6 rounded-xl font-extrabold text-base shadow-md inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Buy Pro $97</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </div>

            {/* CARD 2: CLEANING SOP & PRICING KIT */}
            <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-lg border border-slate-200">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="inline-flex items-center gap-1.5 bg-[#182848] text-white text-xs font-extrabold uppercase tracking-wider px-3.5 py-1.5 rounded-full">
                  Operating Kit
                </span>
                <span className="inline-flex items-center gap-1.5 bg-slate-100 border border-slate-200 text-[#182848] text-xs font-bold px-3.5 py-1.5 rounded-full">
                  <FileText className="w-3.5 h-3.5 text-[#DF4601]" />
                  215 pages
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#182848] tracking-tight mb-3 leading-snug">
                Cleaning SOP &amp; Pricing Kit
              </h3>

              <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-medium mb-8">
                Every clean done to one standard, priced from one list, so quality stops depending on who showed up.
              </p>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
                {CLEANING_KIT_TIERS.map((tier) => (
                  <div
                    key={tier.id}
                    className={`rounded-2xl p-6 flex flex-col justify-between gap-6 ${
                      tier.featured
                        ? "bg-white border-2 border-[#DF4601] shadow-lg ring-1 ring-[#DF4601]/15"
                        : "bg-slate-50 border border-slate-200"
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-lg font-extrabold text-[#182848]">
                          {tier.name}
                        </span>
                        {tier.featured && (
                          <span className="px-2.5 py-1 rounded-full bg-[#DF4601] text-white text-xs font-extrabold uppercase tracking-wider">
                            Start here
                          </span>
                        )}
                      </div>

                      <div className="text-3xl font-extrabold text-[#182848] tabular-nums">
                        {tier.price}
                      </div>

                      <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
                        {tier.description}
                      </p>
                    </div>

                    <a
                      href={tier.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Buy Cleaning SOP & Pricing Kit — ${tier.name} ${tier.price}`}
                      className={`w-full min-h-[48px] py-3.5 px-5 rounded-xl font-extrabold text-base shadow-md inline-flex items-center justify-center gap-2 transition-colors ${
                        tier.featured
                          ? "bg-[#DF4601] hover:bg-[#c33d01] text-white"
                          : "bg-[#182848] hover:bg-[#101c34] text-white"
                      }`}
                    >
                      <span>
                        Buy {tier.name} {tier.price}
                      </span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* CARDS 3-5: ADDITIONAL OPERATING KITS */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {ADDITIONAL_KITS.map((kit) => (
                <div
                  key={kit.id}
                  className="bg-white rounded-3xl p-6 sm:p-8 shadow-lg border border-slate-200 flex flex-col justify-between gap-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-4">
                      <span className="inline-flex items-center gap-1.5 bg-[#182848] text-white text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full">
                        Operating Kit
                      </span>
                      <span className="inline-flex items-center gap-1.5 bg-slate-100 border border-slate-200 text-[#182848] text-xs font-bold px-3 py-1 rounded-full">
                        <FileText className="w-3.5 h-3.5 text-[#DF4601]" />
                        {kit.pages}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#182848] tracking-tight mb-2 leading-snug">
                      {kit.title}
                    </h3>

                    <p className="text-2xl font-extrabold text-[#182848] tabular-nums mb-3">
                      {kit.priceLabel}
                    </p>

                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
                      {kit.outcome}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <a
                      href={kit.tiers[0].url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Buy ${kit.title} — ${kit.tiers[0].price}`}
                      className="w-full min-h-[48px] bg-[#182848] hover:bg-[#101c34] text-white py-3 px-4 rounded-xl font-extrabold text-base shadow-md inline-flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <span>{kit.tiers[0].price}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </a>

                    <a
                      href={kit.tiers[1].url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Buy ${kit.title} — ${kit.tiers[1].price}`}
                      className="w-full min-h-[48px] bg-[#DF4601] hover:bg-[#c33d01] text-white py-3 px-4 rounded-xl font-extrabold text-base shadow-md inline-flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <span>{kit.tiers[1].price}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HOW TO GUIDES SECTION */}
      <section
        id="how-to-guides"
        data-section="how-to-guides"
        className="py-16 sm:py-24 bg-white border-t border-slate-200"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#182848] tracking-tight leading-tight">
              One problem, one guide, one afternoon.
            </h2>
            <p className="text-base sm:text-lg text-slate-600 font-medium leading-relaxed">
              Each guide is five step by step how tos built from a setup already running in a real business. $7.99, one time.
            </p>
          </div>

          <div className="space-y-12">
            {GUIDE_CLUSTERS.map((cluster) => (
              <div key={cluster.id} className="space-y-5">
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#182848] tracking-tight pb-3 border-b-2 border-[#182848]/10 flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#DF4601] shrink-0" />
                  <span>{cluster.heading}</span>
                </h3>

                <div
                  className={`grid grid-cols-1 gap-5 items-stretch ${
                    cluster.guides.length === 2
                      ? "md:grid-cols-2"
                      : "md:grid-cols-2 lg:grid-cols-3"
                  }`}
                >
                  {cluster.guides.map((guide) => (
                    <div
                      key={guide.id}
                      className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col justify-between gap-6 hover:border-[#DF4601]/60 hover:bg-white hover:shadow-md transition-all"
                    >
                      <div className="space-y-2.5">
                        <h4 className="text-lg font-extrabold text-[#182848] leading-snug">
                          {guide.title}
                        </h4>
                        {guide.note && (
                          <p className="text-sm text-slate-600 font-medium leading-relaxed">
                            {guide.note}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center justify-between gap-4 pt-4 border-t border-slate-200/80">
                        <span className="text-xl font-extrabold text-[#182848] tabular-nums">
                          $7.99
                        </span>

                        <a
                          href={guide.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Buy ${guide.title} — $7.99`}
                          className="min-h-[44px] bg-[#DF4601] hover:bg-[#c33d01] text-white py-2.5 px-5 rounded-xl font-extrabold text-sm shadow-sm inline-flex items-center justify-center gap-1.5 transition-colors shrink-0"
                        >
                          <span>Buy</span>
                          <ArrowRight className="w-4 h-4 shrink-0" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST BLOCK SECTION */}
      <section
        id="trust-block"
        data-section="trust-block"
        className="py-16 sm:py-24 bg-slate-50 border-t border-slate-200"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-lg border border-slate-200 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#182848]" />

            <div className="flex flex-col sm:flex-row sm:items-start gap-5 sm:gap-6">
              <div className="w-12 h-12 rounded-2xl bg-orange-50 border border-orange-200/70 text-[#DF4601] flex items-center justify-center shrink-0">
                <Building2 className="w-6 h-6" />
              </div>

              <div className="space-y-4">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#182848] tracking-tight leading-tight">
                  Written from real jobs, not a content farm.
                </h2>
                <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-medium">
                  DigiSuite 2027 is the digital arm of HCOB Property Services, a Baltimore cleaning and cleanout company that runs these same systems every day. If a setup is in a guide, it is because it is running in the business right now.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section
        id="products-faq"
        data-section="products-faq"
        className="py-16 sm:py-24 bg-white border-t border-slate-200"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 text-[#182848] text-xs font-bold uppercase tracking-wider border border-slate-200">
              <HelpCircle className="w-3.5 h-3.5 text-[#DF4601]" />
              <span>FAQ</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#182848] tracking-tight leading-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {PRODUCTS_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.id}
                  className="bg-slate-50 border border-slate-200 rounded-2xl shadow-xs transition-all duration-200 overflow-hidden hover:border-slate-300"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${faq.id}`}
                    className="w-full text-left px-6 py-5 sm:px-7 sm:py-6 flex items-center justify-between gap-4 font-bold text-base sm:text-lg text-[#182848] group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DF4601]"
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-xs font-mono font-extrabold text-[#DF4601] bg-orange-50 border border-orange-200 px-2.5 py-1 rounded-md shrink-0">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="group-hover:text-[#DF4601] transition-colors">
                        {faq.question}
                      </span>
                    </span>
                    <div
                      className={`p-2 rounded-full transition-colors shrink-0 ${
                        isOpen
                          ? "bg-orange-100 text-[#DF4601]"
                          : "bg-white border border-slate-200 text-slate-500 group-hover:bg-orange-50 group-hover:text-[#DF4601]"
                      }`}
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-300 ease-out ${
                          isOpen ? "rotate-180" : "rotate-0"
                        }`}
                      />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        id={`faq-panel-${faq.id}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{
                          duration: 0.25,
                          ease: [0.04, 0.62, 0.23, 0.98],
                        }}
                      >
                        <div className="px-6 pb-6 sm:px-7 sm:pb-7 text-sm sm:text-base text-slate-700 leading-relaxed font-medium border-t border-slate-200/80 bg-white pt-4">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* STACK CROSS-SELL + FINAL CTA SECTION */}
      <section
        id="stack-cross-sell"
        data-section="stack-cross-sell"
        className="relative py-16 sm:py-24 bg-[#182848] text-white border-t border-slate-800 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(223,70,1,0.18),transparent_55%)] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Rather have it built for you?
          </h2>

          <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-medium max-w-3xl mx-auto">
            The Stack is DigiSuite&apos;s done for you setup: $748 total, $374 to start and $374 at launch, and you own everything we build. Stack Care keeps it running for $300 a month. Call (865) 445-4065, Monday to Saturday, 8am to 7pm Eastern.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/black-friday-stack"
              className="w-full sm:w-auto min-h-[48px] bg-[#DF4601] hover:bg-[#c33d01] text-white py-3.5 px-8 rounded-xl font-extrabold text-base sm:text-lg shadow-lg inline-flex items-center justify-center gap-2.5 transition-colors"
            >
              <span>See the Stack</span>
              <ArrowRight className="w-5 h-5 shrink-0" />
            </Link>

            <a
              href={phoneHref}
              className="w-full sm:w-auto min-h-[48px] bg-white/10 hover:bg-white/20 border border-white/25 text-white py-3.5 px-7 rounded-xl font-bold text-base inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Phone className="w-5 h-5 text-[#DF4601] shrink-0" />
              <span>(865) 445-4065</span>
            </a>
          </div>

          <div className="pt-6 border-t border-white/15 space-y-2 max-w-2xl mx-auto">
            <p className="text-base sm:text-lg font-semibold text-white">
              Every product above is the same system, in your hands, at your pace.
            </p>
            <p className="text-sm sm:text-base font-medium text-slate-300">
              Prompt pack founding price ends Monday, January 4, 2027.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
