import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Check, Download, FileText, Phone } from "lucide-react";

interface ChooserItem {
  id: string;
  label: string;
  targetName: string;
  href: string;
}

interface KitInsideItem {
  id: string;
  lead?: string;
  text: string;
}

interface KitBuyOption {
  id: string;
  label: string;
  url: string;
  primary?: boolean;
}

interface OperatingKit {
  id: string;
  name: string;
  pages: string;
  who: string;
  inside: KitInsideItem[];
  insideLayout?: "grid" | "list";
  tierNote?: string;
  options: KitBuyOption[];
}

interface GuideCardItem {
  id: string;
  title: string;
  url: string;
  outcome?: string;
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
    href: "#cleaning-sop-pricing-kit",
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

const OPERATING_KITS: OperatingKit[] = [
  {
    id: "cleanout-operator-kit",
    name: "Cleanout Operator Kit",
    pages: "149 pages",
    who: "For owners who price, staff, and run cleanouts and hoarding jobs.",
    insideLayout: "grid",
    inside: [
      { id: "cleanout-pricing", text: "Pricing" },
      { id: "cleanout-photo", text: "Photo assessments" },
      { id: "cleanout-sorting", text: "Sorting belongings" },
      { id: "cleanout-crew", text: "Crew procedures" },
      { id: "cleanout-safety", text: "Safety" },
      { id: "cleanout-disposal", text: "Disposal" },
      { id: "cleanout-paperwork", text: "Paperwork" },
      { id: "cleanout-ai", text: "AI prompts" },
    ],
    tierNote:
      "Core is the full operating guide — pricing, photo assessment, the sort system, core scripts, crew SOPs, safety, disposal, paperwork, and getting work. Pro adds the pricing calculator spreadsheet, the full script library (family, official, and follow-up scripts), and the 12 prompt AI mini pack.",
    options: [
      {
        id: "cleanout-core",
        label: "Buy Core $47",
        url: "https://square.link/u/Mc0igO40",
      },
      {
        id: "cleanout-pro",
        label: "Buy Pro $97",
        url: "https://square.link/u/o9KAsGi3",
        primary: true,
      },
    ],
  },
  {
    id: "cleaning-sop-pricing-kit",
    name: "Cleaning SOP and Pricing Kit",
    pages: "215 pages",
    who: "For owners who run a cleaning crew to one standard.",
    insideLayout: "list",
    inside: [
      {
        id: "cleaning-inside-lite",
        lead: "Lite $27",
        text: "Room cleaning procedures and printable service checklists",
      },
      {
        id: "cleaning-inside-core",
        lead: "Core $47",
        text: "Cleaning procedures, pricing, quotes, crew standards, quality, paperwork, and recurring customers.",
      },
      {
        id: "cleaning-inside-pro",
        lead: "Pro $97",
        text: "Everything in Core, plus the pricing calculator spreadsheet, hiring and training, the short stay turnover module, and the AI prompt mini pack.",
      },
    ],
    options: [
      {
        id: "cleaning-lite",
        label: "Buy Lite $27",
        url: "https://square.link/u/BkRntNTO",
      },
      {
        id: "cleaning-core",
        label: "Buy Core $47",
        url: "https://square.link/u/LAHhuFML",
        primary: true,
      },
      {
        id: "cleaning-pro",
        label: "Buy Pro $97",
        url: "https://square.link/u/Fju5NV5R",
      },
    ],
  },
  {
    id: "property-manager-turnover-kit",
    name: "Property Manager Turnover Kit",
    pages: "31 pages",
    who: "For owners who turn rental units for property managers.",
    insideLayout: "list",
    inside: [
      {
        id: "pm-turnover-inside-pro",
        lead: "Pro adds The Portfolio Pack (31 pages)",
        text: "the multi account portfolio log, the portfolio pricing band worksheet, the quarterly business review pack, the 14 day new account onboarding sprint, the deposit dispute support file, an extended message pack, and the annual rate review worksheet.",
      },
    ],
    options: [
      {
        id: "pm-turnover-37",
        label: "Buy $37",
        url: "https://square.link/u/BfM5KOhK",
      },
      {
        id: "pm-turnover-67",
        label: "Buy $67",
        url: "https://square.link/u/zTk41lxF",
        primary: true,
      },
    ],
  },
  {
    id: "str-turnover-kit",
    name: "STR Turnover Kit",
    pages: "26 pages",
    who: "For owners who turn short term rentals to the same standard every guest stay.",
    insideLayout: "list",
    inside: [
      {
        id: "str-turnover-inside-pro",
        lead: "Pro adds The Portfolio Host Pack (26 pages)",
        text: "the multi host portfolio sheet, the adder pricing schedule, the host onboarding first 30 days pack, the guest damage claim pack, the cleaner training path, the seasonal readiness audit, and an extended host message pack.",
      },
    ],
    options: [
      {
        id: "str-turnover-47",
        label: "Buy $47",
        url: "https://square.link/u/0IelcKlu",
      },
      {
        id: "str-turnover-87",
        label: "Buy $87",
        url: "https://square.link/u/IdSsklk6",
        primary: true,
      },
    ],
  },
  {
    id: "stage-the-empty",
    name: "Stage the Empty",
    pages: "47 pages",
    who: "For owners who stage empty units so they rent and sell faster.",
    insideLayout: "list",
    inside: [
      {
        id: "stage-empty-inside-pro",
        lead: "Pro adds The Staging Service Pack (31 pages)",
        text: "service pricing worksheets, the realtor pitch pack, the client delivery routine, the revision policy pack, the batch workflow log, and the portfolio builder.",
      },
    ],
    options: [
      {
        id: "stage-empty-37",
        label: "Buy $37",
        url: "https://square.link/u/Fyc6P5on",
      },
      {
        id: "stage-empty-67",
        label: "Buy $67",
        url: "https://square.link/u/HR1Wopix",
        primary: true,
      },
    ],
  },
];

const GUIDE_CLUSTERS: GuideCluster[] = [
  {
    id: "get-found",
    heading: "Getting Your Business Found",
    guides: [
      {
        id: "google-business-profile-that-actually-gets-calls",
        title: "Google Business Profile That Actually Gets Calls",
        url: "https://square.link/u/yU31ihJz",
        note: "Make it easier for someone searching for your services to find and understand your business on Google.",
      },
      {
        id: "get-chatgpt-to-recommend-your-business",
        title: "Get ChatGPT to Recommend Your Business",
        url: "https://square.link/u/WoBfA1n0",
        note: "Take a closer look at how your business presents itself online as more customers turn to AI to find local services.",
      },
    ],
  },
  {
    id: "never-miss-the-customer",
    heading: "Handling Customer Inquiries",
    guides: [
      {
        id: "never-miss-a-customer-again",
        title: "Never Miss a Customer Again",
        url: "https://square.link/u/oclE7nJu",
        note: "For the days when you're working on a property and can't get to every customer inquiry right away.",
      },
      {
        id: "reviews-on-autopilot",
        title: "Reviews on Autopilot",
        url: "https://square.link/u/bBDW72wj",
        note: "Good customers often leave without being asked for a review. Work on making that request a regular part of your business.",
      },
      {
        id: "your-booking-page-and-price-list",
        title: "Your Booking Page and Price List",
        url: "https://square.link/u/oVRk8kw0",
        outcome:
          "Give customers a place to understand your services and take the next step without having to ask you every basic question.",
      },
    ],
  },
  {
    id: "run-the-job-better",
    heading: "Marketing and Field Operations",
    guides: [
      {
        id: "autopilot-posting-setup",
        title: "Set Up Your Business Posting Schedule",
        url: "https://square.link/u/bamKAGt1",
        note: "Set up a posting schedule so your business stays visible even when your day is spent on someone else's property.",
      },
      {
        id: "quote-from-photos",
        title: "Quote From Photos",
        url: "https://square.link/u/9bP6Lt0I",
        outcome:
          "When a customer sends pictures of a job, you need to work out what you can reasonably assess before giving them a price.",
        note: "Pairs well with the Cleanout Operator Kit.",
      },
      {
        id: "before-and-after-photos-that-sell-the-job",
        title: "Before and After Photos That Sell the Job",
        url: "https://square.link/u/avytc9i0",
        outcome:
          "You already did the hard work. Take photos that help the next customer understand what your business does.",
      },
    ],
  },
  {
    id: "protect-yourself",
    heading: "Protecting Your Business",
    guides: [
      {
        id: "scam-proof-your-phone-and-accounts",
        title: "Scam Proof Your Phone and Accounts",
        url: "https://square.link/u/bAxGDd42",
        outcome:
          "Your business phone and online accounts deserve attention, especially when unfamiliar messages and suspicious links come through.",
      },
      {
        id: "understand-any-official-letter-with-ai",
        title: "Understand Any Official Letter With AI",
        url: "https://square.link/u/mKlLNfsw",
        outcome:
          "For those times when a notice lands in your hands and the wording leaves you wondering what it actually means. Use AI to help understand it, then verify important details with the appropriate source.",
      },
    ],
  },
];

const PRODUCTS_FAQS: ProductFaqItem[] = [
  {
    id: "delivery-after-payment",
    question: "How do I receive my purchase?",
    answer:
      "After checkout, Square sends you straight to your file. Keep your Square receipt. If your file does not come through, call (865) 445-4065, Monday to Saturday, 8am to 7pm Eastern, and we will make sure you get it.",
  },
  {
    id: "product-format",
    question: "Am I buying a physical book?",
    answer:
      "No. These are digital PDFs. Read them on your phone, tablet, or computer, and print the pages you need.",
  },
  {
    id: "subscription",
    question: "Is there a monthly charge?",
    answer:
      "No for the pack, kits, and guides. Stack Care is a separate monthly service.",
  },
  {
    id: "crew-use",
    question: "Can my employees use the operating kits?",
    answer: "Yes. They are designed for owners and their crews.",
  },
  {
    id: "done-for-me",
    question: "Do I need to buy every kit?",
    answer: "No. Start with the one that addresses the work your business does.",
  },
  {
    id: "special-software",
    question: "Do I need special software?",
    answer:
      "No. The kits and guides are PDFs. The Pro pricing calculators are spreadsheets that open in Google Sheets or Excel.",
  },
];

function OperatingKitCard({ kit }: { kit: OperatingKit }) {
  return (
    <article
      id={kit.id}
      className="scroll-mt-24 bg-white rounded-2xl p-6 sm:p-8 lg:p-9 border border-slate-200 shadow-sm flex flex-col gap-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 pb-5 border-b border-slate-200">
        <div className="space-y-2">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#182848] tracking-tight leading-snug">
            {kit.name}
          </h3>
          <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl">
            {kit.who}
          </p>
        </div>

        <span className="self-start inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-xs sm:text-sm font-bold text-[#182848] whitespace-nowrap shrink-0">
          <FileText
            className="w-4 h-4 text-[#DF4601] shrink-0"
            aria-hidden="true"
          />
          {kit.pages}
        </span>
      </div>

      {kit.inside.length > 0 && (
        <div className="space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-[#182848]">
            What&apos;s inside
          </p>
          <ul
            className={
              kit.insideLayout === "grid"
                ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-2.5"
                : "space-y-2.5"
            }
          >
            {kit.inside.map((item) => (
              <li
                key={item.id}
                className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700 leading-relaxed"
              >
                <Check
                  className="w-4 h-4 text-[#DF4601] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <span>
                  {item.lead && (
                    <strong className="font-bold text-[#182848]">
                      {item.lead}:{" "}
                    </strong>
                  )}
                  {item.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {kit.tierNote && (
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
          {kit.tierNote}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3">
        {kit.options.map((option) => (
          <a
            key={option.id}
            href={option.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Buy ${kit.name} — ${option.label}`}
            className={`w-full sm:w-auto min-h-[48px] py-3 px-6 rounded-xl font-bold text-base inline-flex items-center justify-center transition-colors whitespace-nowrap ${
              option.primary
                ? "bg-[#DF4601] hover:bg-[#c33d01] text-white"
                : "bg-[#182848] hover:bg-[#101c34] text-white"
            }`}
          >
            {option.label}
          </a>
        ))}
      </div>
    </article>
  );
}

export default function ProductsPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const phoneHref = "tel:+18654454065";
  const promptPackUrl = "https://square.link/u/FMBSxhEk";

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

          <div className="space-y-6">
            {OPERATING_KITS.slice(0, 2).map((kit) => (
              <OperatingKitCard key={kit.id} kit={kit} />
            ))}

            <div id="rental-and-turnover-kits" className="scroll-mt-24 space-y-6">
              {OPERATING_KITS.slice(2).map((kit) => (
                <OperatingKitCard key={kit.id} kit={kit} />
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
              The $7.99 How To Guides
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              One thing you need to figure out today.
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
                        {guide.outcome && (
                          <p className="text-sm text-slate-600 leading-relaxed">
                            {guide.outcome}
                          </p>
                        )}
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
              Written from real jobs.
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              There is a real service business behind DigiSuite. DigiSuite 2027 is the digital side of HCOB Property Services in Baltimore. Everything in these kits is how we run our own jobs today.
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
            Want us to handle the setup?
          </h2>

          <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-3xl">
            The DigiSuite Stack $748 total, $374 to get started, $374 at launch. You own what we build for your business. Stack Care $300 per month, ongoing care for your business technology setup. Call (865) 445-4065, Monday through Saturday, 8 AM to 7 PM Eastern.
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
