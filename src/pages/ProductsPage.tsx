import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Download, FileText, Phone } from "lucide-react";

interface ChooserItem {
  id: string;
  label: string;
  targetName: string;
  href: string;
}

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

const CHOOSER_ITEMS: ChooserItem[] = [
  {
    id: "choose-cleanout",
    label: "I quote cleanouts and hoarding jobs",
    targetName: "Cleanout Operator Kit",
    href: "#cleanout-operator-kit",
  },
  {
    id: "choose-cleaning",
    label: "I run a cleaning crew",
    targetName: "Cleaning SOP and Pricing Kit",
    href: "#cleaning-sop-and-pricing-kit",
  },
  {
    id: "choose-rentals",
    label: "I turn rentals",
    targetName: "Property Manager, STR and Stage the Empty",
    href: "#rental-and-turnover-kits",
  },
  {
    id: "choose-ai",
    label: "I use AI already",
    targetName: "Prompt Pack",
    href: "#prompt-pack",
  },
  {
    id: "choose-guides",
    label: "I need one fix this week",
    targetName: "Guides",
    href: "#how-to-guides",
  },
];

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
  const phoneHref = "tel:+18654454065";
  const promptPackUrl = "https://square.link/u/FMBSxhEk";
  const cleanoutCoreUrl = "https://square.link/u/Mc0igO40";
  const cleanoutProUrl = "https://square.link/u/o9KAsGi3";

  useEffect(() => {
    const previousTitle = document.title;
    document.title =
      "Kits and guides from a Baltimore cleanout company | DigiSuite 2027";
    return () => {
      document.title = previousTitle;
    };
  }, []);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="bg-white text-[#182848] font-sans">
      {/* HERO SECTION */}
      <section
        id="products-hero"
        data-section="products-hero"
        className="bg-white pt-12 pb-12 sm:pt-20 sm:pb-16 border-b border-slate-200"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-5">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#182848] leading-tight">
            Systems from a real cleaning and cleanout business, ready to run in
            yours.
          </h1>

          <p className="text-base sm:text-lg text-slate-700 max-w-3xl leading-relaxed">
            Every kit and guide below was built from the way HCOB Property
            Services actually runs its jobs, its phones, and its marketing in
            Baltimore. Buy it once, use it on your next job.
          </p>
        </div>
      </section>

      {/* FIND YOURS CHOOSER */}
      <section
        id="find-yours"
        data-section="find-yours"
        className="bg-slate-50 py-10 sm:py-12 border-b border-slate-200"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#182848]">
            Find yours
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {CHOOSER_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="min-h-[48px] w-full bg-white hover:bg-slate-100 border border-[#182848]/25 hover:border-[#DF4601] rounded-xl px-4 py-3 text-left flex flex-col justify-center gap-0.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DF4601]"
              >
                <span className="text-sm sm:text-base font-semibold text-[#182848] leading-snug">
                  {item.label}
                </span>
                <span className="text-xs font-medium text-[#DF4601]">
                  {item.targetName}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* PROMPT PACK SECTION */}
      <section
        id="prompt-pack"
        data-section="prompt-pack"
        className="scroll-mt-24 py-14 sm:py-20 bg-white border-b border-slate-200"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-6 sm:p-10 border-2 border-[#182848]">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#182848] tracking-tight leading-tight mb-3">
              The Real Job AI Prompt Pack
            </h2>

            <p className="text-base sm:text-lg text-slate-700 leading-relaxed mb-6 max-w-2xl">
              For cleaning and cleanout owners who already use AI and want ready
              prompts for real jobs.
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm sm:text-base font-semibold text-[#182848] pb-6 mb-6 border-b border-slate-200">
              <span>57 prompts</span>
              <span className="inline-flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-[#DF4601] shrink-0" />
                122 pages
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Download className="w-4 h-4 text-[#DF4601] shrink-0" />
                Digital PDF
              </span>
            </div>

            <div className="mb-7 space-y-1">
              <p className="text-base sm:text-lg font-bold text-[#182848] leading-snug">
                <span className="text-3xl sm:text-4xl font-extrabold tabular-nums mr-2">
                  $27
                </span>
                founding price through Monday, January 4, 2027.
              </p>
              <p className="text-sm sm:text-base text-slate-600 font-medium">
                Regular price $37.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href={promptPackUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[48px] bg-[#DF4601] hover:bg-[#c33d01] text-white py-3 px-8 rounded-xl font-bold text-base inline-flex items-center justify-center transition-colors"
              >
                Buy the Prompt Pack
              </a>

              <p className="text-sm text-slate-600">
                One payment. Digital product. Checkout through Square.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* KITS SECTION */}
      <section
        id="operating-kits"
        data-section="operating-kits"
        className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-left max-w-3xl mb-12 space-y-3">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#182848] tracking-tight leading-tight">
              Run the whole job the same way, every time.
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Full operating kits for owners who want the paperwork, pricing,
              and crew steps already written.
            </p>
          </div>

          <div className="space-y-10">
            {/* CARD 1: CLEANOUT OPERATOR KIT */}
            <div
              id="cleanout-operator-kit"
              className="scroll-mt-24 bg-white rounded-2xl p-6 sm:p-10 border border-slate-200"
            >
              <div className="flex flex-wrap items-center gap-4 mb-3 text-sm font-semibold text-[#182848]">
                <span className="inline-flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-[#DF4601]" />
                  149 pages
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#182848] tracking-tight mb-3 leading-snug">
                Cleanout Operator Kit
              </h3>

              <p className="text-base sm:text-lg text-slate-700 leading-relaxed mb-5">
                Price, staff, and run cleanouts and hoarding jobs with one
                system, from the first photo to the final walkthrough.
              </p>

              <div className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 mb-7">
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  <span className="font-bold text-[#182848]">Inside: </span>
                  pricing, photo assessment, the keep / let go sort system, word
                  for word scripts, crew SOPs, safety, disposal, paperwork, and
                  a 12 prompt AI mini pack.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:max-w-lg">
                <a
                  href={cleanoutCoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[48px] bg-[#182848] hover:bg-[#101c34] text-white py-3 px-6 rounded-xl font-bold text-base inline-flex items-center justify-center transition-colors"
                >
                  Buy Core $47
                </a>

                <a
                  href={cleanoutProUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[48px] bg-[#DF4601] hover:bg-[#c33d01] text-white py-3 px-6 rounded-xl font-bold text-base inline-flex items-center justify-center transition-colors"
                >
                  Buy Pro $97
                </a>
              </div>
            </div>

            {/* CARD 2: CLEANING SOP & PRICING KIT */}
            <div
              id="cleaning-sop-and-pricing-kit"
              className="scroll-mt-24 bg-white rounded-2xl p-6 sm:p-10 border border-slate-200"
            >
              <div className="flex flex-wrap items-center gap-4 mb-3 text-sm font-semibold text-[#182848]">
                <span className="inline-flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-[#DF4601]" />
                  215 pages
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#182848] tracking-tight mb-3 leading-snug">
                Cleaning SOP &amp; Pricing Kit
              </h3>

              <p className="text-base sm:text-lg text-slate-700 leading-relaxed mb-8">
                Every clean done to one standard, priced from one list, so
                quality stops depending on who showed up.
              </p>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
                {CLEANING_KIT_TIERS.map((tier) => (
                  <div
                    key={tier.id}
                    className={`rounded-2xl p-6 flex flex-col justify-between gap-6 ${
                      tier.featured
                        ? "bg-white border-2 border-[#DF4601]"
                        : "bg-slate-50 border border-slate-200"
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-lg font-extrabold text-[#182848]">
                          {tier.name}
                        </span>
                        {tier.featured && (
                          <span className="text-xs font-bold uppercase tracking-wider text-[#DF4601]">
                            Start here
                          </span>
                        )}
                      </div>

                      <div className="text-3xl font-extrabold text-[#182848] tabular-nums">
                        {tier.price}
                      </div>

                      <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                        {tier.description}
                      </p>
                    </div>

                    <a
                      href={tier.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Buy Cleaning SOP & Pricing Kit — ${tier.name} ${tier.price}`}
                      className={`w-full min-h-[48px] py-3 px-5 rounded-xl font-bold text-base inline-flex items-center justify-center transition-colors ${
                        tier.featured
                          ? "bg-[#DF4601] hover:bg-[#c33d01] text-white"
                          : "bg-[#182848] hover:bg-[#101c34] text-white"
                      }`}
                    >
                      Buy {tier.name} {tier.price}
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* CARDS 3-5: ADDITIONAL OPERATING KITS */}
            <div
              id="rental-and-turnover-kits"
              className="scroll-mt-24 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch"
            >
              {ADDITIONAL_KITS.map((kit) => (
                <div
                  key={kit.id}
                  className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 flex flex-col justify-between gap-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-3 text-sm font-semibold text-[#182848]">
                      <span className="inline-flex items-center gap-1.5">
                        <FileText className="w-4 h-4 text-[#DF4601]" />
                        {kit.pages}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#182848] tracking-tight mb-2 leading-snug">
                      {kit.title}
                    </h3>

                    <p className="text-2xl font-extrabold text-[#182848] tabular-nums mb-3">
                      {kit.priceLabel}
                    </p>

                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                      {kit.outcome}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <a
                      href={kit.tiers[0].url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Buy ${kit.title} — ${kit.tiers[0].price}`}
                      className="w-full min-h-[48px] bg-[#182848] hover:bg-[#101c34] text-white py-3 px-4 rounded-xl font-bold text-base inline-flex items-center justify-center transition-colors"
                    >
                      {kit.tiers[0].price}
                    </a>

                    <a
                      href={kit.tiers[1].url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Buy ${kit.title} — ${kit.tiers[1].price}`}
                      className="w-full min-h-[48px] bg-[#DF4601] hover:bg-[#c33d01] text-white py-3 px-4 rounded-xl font-bold text-base inline-flex items-center justify-center transition-colors"
                    >
                      {kit.tiers[1].price}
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
        className="scroll-mt-24 py-16 sm:py-24 bg-white border-b border-slate-200"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-left max-w-3xl mb-12 space-y-3">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#182848] tracking-tight leading-tight">
              One problem, one guide, one afternoon.
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Each guide is five step by step how tos built from a setup already
              running in a real business. $7.99, one time.
            </p>
          </div>

          <div className="space-y-12">
            {GUIDE_CLUSTERS.map((cluster) => (
              <div key={cluster.id} className="space-y-5">
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#182848] tracking-tight pb-3 border-b border-slate-200">
                  {cluster.heading}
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
                      className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col justify-between gap-6"
                    >
                      <div className="space-y-2">
                        <h4 className="text-lg font-extrabold text-[#182848] leading-snug">
                          {guide.title}
                        </h4>
                        {guide.note && (
                          <p className="text-sm text-slate-600 leading-relaxed">
                            {guide.note}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center justify-between gap-4 pt-4 border-t border-slate-200">
                        <span className="text-xl font-extrabold text-[#182848] tabular-nums">
                          $7.99
                        </span>

                        <a
                          href={guide.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Buy ${guide.title} — $7.99`}
                          className="min-h-[44px] bg-[#DF4601] hover:bg-[#c33d01] text-white py-2.5 px-6 rounded-xl font-bold text-sm inline-flex items-center justify-center transition-colors shrink-0"
                        >
                          Buy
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
        className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-8 sm:p-10 border border-slate-200 border-t-4 border-t-[#182848] space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#182848] tracking-tight leading-tight">
              Written from real jobs, not a content farm.
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              DigiSuite 2027 is the digital arm of HCOB Property Services, a
              Baltimore cleaning and cleanout company that runs these same
              systems every day. If a setup is in a guide, it is because it is
              running in the business right now.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section
        id="products-faq"
        data-section="products-faq"
        className="py-16 sm:py-24 bg-white border-b border-slate-200"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-left mb-10 space-y-2">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#182848] tracking-tight leading-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {PRODUCTS_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.id}
                  className="bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${faq.id}`}
                    className="w-full min-h-[52px] text-left px-6 py-4 sm:py-5 flex items-center justify-between gap-4 font-bold text-base sm:text-lg text-[#182848] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DF4601]"
                  >
                    <span>{faq.question}</span>
                    <span
                      aria-hidden="true"
                      className="text-2xl font-bold text-[#DF4601] leading-none shrink-0 w-6 text-center"
                    >
                      {isOpen ? "−" : "+"}
                    </span>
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
                        <div className="px-6 pb-5 pt-4 text-sm sm:text-base text-slate-700 leading-relaxed border-t border-slate-200 bg-white">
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
        className="py-16 sm:py-24 bg-[#182848] text-white"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            Rather have it built for you?
          </h2>

          <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-3xl">
            The Stack is DigiSuite&apos;s done for you setup: $748 total, $374
            to start and $374 at launch, and you own everything we build. Stack
            Care keeps it running for $300 a month. Call (865) 445-4065, Monday
            to Saturday, 8am to 7pm Eastern.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <Link
              to="/black-friday-stack"
              className="w-full sm:w-auto min-h-[48px] bg-[#DF4601] hover:bg-[#c33d01] text-white py-3 px-8 rounded-xl font-bold text-base inline-flex items-center justify-center transition-colors"
            >
              See the Stack
            </Link>

            <a
              href={phoneHref}
              className="w-full sm:w-auto min-h-[48px] bg-white/10 hover:bg-white/20 border border-white/30 text-white py-3 px-7 rounded-xl font-bold text-base inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Phone className="w-5 h-5 text-[#DF4601] shrink-0" />
              <span>(865) 445-4065</span>
            </a>
          </div>

          <div className="pt-6 border-t border-white/15 space-y-2 max-w-2xl">
            <p className="text-base font-semibold text-white">
              Every product above is the same system, in your hands, at your
              pace.
            </p>
            <p className="text-sm text-slate-300">
              Prompt pack founding price ends Monday, January 4, 2027.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
