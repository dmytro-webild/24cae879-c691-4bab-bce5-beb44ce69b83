import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Media from "@/components/kit/Media";
import Reveal from "@/components/kit/Reveal";

interface JumpLink {
  id: string;
  label: string;
  href: string;
}

interface BuyButton {
  id: string;
  label: string;
  url: string;
}

interface SystemProduct {
  id: string;
  name: string;
  imageUrl: string;
  imageAlt: string;
  blurb: string;
  priceLine: string;
  sellPagePath: string;
  buyButtons: BuyButton[];
}

interface GuideProduct {
  id: string;
  name: string;
  imageUrl: string;
  imageAlt: string;
  blurb: string;
  pageCount: string;
  sellPagePath: string;
  buyUrl: string;
}

interface GuideCluster {
  id: string;
  heading: string;
  guides: GuideProduct[];
}

const JUMP_LINKS: JumpLink[] = [
  { id: "jump-ai-prompts", label: "AI prompts", href: "#ai-prompts" },
  { id: "jump-cleanouts", label: "Cleanouts", href: "#cleanouts" },
  { id: "jump-cleaning-sops", label: "Cleaning SOPs", href: "#cleaning-sops" },
  {
    id: "jump-property-manager-turnovers",
    label: "Property manager turnovers",
    href: "#property-manager-turnovers",
  },
  {
    id: "jump-short-stay-turnovers",
    label: "Short-stay turnovers",
    href: "#short-stay-turnovers",
  },
  { id: "jump-empty-listings", label: "Empty listings", href: "#empty-listings" },
  { id: "jump-quick-fix-guides", label: "How-To Guides", href: "#quick-fix-guides" },
];

const SYSTEM_PRODUCTS: SystemProduct[] = [
  {
    id: "ai-prompts",
    name: "Real-Job AI Prompt Pack",
    imageUrl:
      "https://storage.googleapis.com/webild/users/user_3NcMk3x4cDBM5qR3tZsgDoSC8mG/uploaded-1798871353894-if0ff6sr.png",
    imageAlt: "Real-Job AI Prompt Pack cover",
    blurb:
      "57 prompts for the messages you write around real cleaning and cleanout jobs: estimates, payments, follow-ups, customer reviews, crew messages and social posts. A PDF of prompts, not software or automation.",
    priceLine:
      "$27 founding price through Monday, January 4, 2027, 11:59pm Eastern, then $37.",
    sellPagePath: "/products/prompt-pack",
    buyButtons: [
      {
        id: "buy-prompt-pack",
        label: "Buy the Prompt Pack: $27",
        url: "https://square.link/u/FMBSxhEk",
      },
    ],
  },
  {
    id: "cleanouts",
    name: "Cleanout Operator Kit: Hoarding & Estate Edition",
    imageUrl:
      "https://storage.googleapis.com/webild/users/user_3NcMk3x4cDBM5qR3tZsgDoSC8mG/uploaded-1798847745004-g1kjpn2z.png",
    imageAlt: "Cleanout Operator Kit: Hoarding & Estate Edition cover",
    blurb:
      "The full operating kit for cleanout work: pricing, photo quotes, the compassionate sort, core family scripts, crew SOPs, safety, paperwork. Work through a cleanout from the first photos to the final walkthrough.",
    priceLine:
      "Core $47 · Pro $97. Pro adds the Pro Add-On book with the full script library and 12 cleanout AI prompts, plus the pricing calculator spreadsheet — three files in all: the Core book, the Pro Add-On book, and the calculator spreadsheet.",
    sellPagePath: "/products/cleanout-operator-kit",
    buyButtons: [
      {
        id: "buy-cleanout-core",
        label: "Buy Core: $47",
        url: "https://square.link/u/Mc0igO40",
      },
      {
        id: "buy-cleanout-pro",
        label: "Buy Pro: $97",
        url: "https://square.link/u/o9KAsGi3",
      },
    ],
  },
  {
    id: "cleaning-sops",
    name: "Cleaning Business SOP & Pricing Kit",
    imageUrl:
      "https://storage.googleapis.com/webild/users/user_3NcMk3x4cDBM5qR3tZsgDoSC8mG/uploaded-1798848208217-aipxwoez.png",
    imageAlt: "Cleaning Business SOP & Pricing Kit cover",
    blurb:
      "Put your cleaning standards on paper, then choose how much help you need with pricing, quotes and running the crew.",
    priceLine:
      "Lite $27 (the cleaning side only) · Core $47 (adds pricing, quotes, crew standards, paperwork) · Pro $97 (adds the Pro Add-On book with hiring and training, the short-stay module and 12 AI prompts, plus the calculator spreadsheet — three files in all: the Core book, the Pro Add-On book, and the calculator spreadsheet).",
    sellPagePath: "/products/sop-pricing-kit",
    buyButtons: [
      {
        id: "buy-sop-lite",
        label: "Buy Lite: $27",
        url: "https://square.link/u/BkRntNTO",
      },
      {
        id: "buy-sop-core",
        label: "Buy Core: $47",
        url: "https://square.link/u/LAHhuFML",
      },
      {
        id: "buy-sop-pro",
        label: "Buy Pro: $97",
        url: "https://square.link/u/Fju5NV5R",
      },
    ],
  },
  {
    id: "property-manager-turnovers",
    name: "Property Manager Turnover System",
    imageUrl:
      "https://storage.googleapis.com/webild/users/user_3NcMk3x4cDBM5qR3tZsgDoSC8mG/uploaded-1798848668449-d3i6z6f3.png",
    imageAlt: "Property Manager Turnover System cover",
    blurb:
      "Approach property managers with a pitch, work out a price per unit, plan the turn using a 48-hour order of work and document it with photos and a condition report.",
    priceLine:
      "Core $37 · Pro $67. Pro adds The Portfolio Pack for running several accounts at once.",
    sellPagePath: "/products/property-manager-turnover-system",
    buyButtons: [
      {
        id: "buy-pm-turnover-core",
        label: "Buy Core: $37",
        url: "https://square.link/u/BfM5KOhK",
      },
      {
        id: "buy-pm-turnover-pro",
        label: "Buy Pro: $67",
        url: "https://square.link/u/zTk41lxF",
      },
    ],
  },
  {
    id: "short-stay-turnovers",
    name: "STR Turnover Client System",
    imageUrl:
      "https://storage.googleapis.com/webild/users/user_3NcMk3x4cDBM5qR3tZsgDoSC8mG/uploaded-1798849105432-uztvf1bf.png",
    imageAlt: "STR Turnover Client System cover",
    blurb:
      "Give short-term rental (STR) turnovers a set process: pitch the host, price the flip, dispatch your cleaners, handle linens and restock and document the work.",
    priceLine:
      "Core $47 · Pro $87. Pro adds The Portfolio Host Pack for five or more hosts.",
    sellPagePath: "/products/str-turnover-client-system",
    buyButtons: [
      {
        id: "buy-str-turnover-core",
        label: "Buy Core: $47",
        url: "https://square.link/u/0IelcKlu",
      },
      {
        id: "buy-str-turnover-pro",
        label: "Buy Pro: $87",
        url: "https://square.link/u/IdSsklk6",
      },
    ],
  },
  {
    id: "empty-listings",
    name: "Stage the Empty",
    imageUrl:
      "https://storage.googleapis.com/webild/users/user_3NcMk3x4cDBM5qR3tZsgDoSC8mG/uploaded-1798849555558-6fm20ahv.png",
    imageAlt: "Stage the Empty cover",
    blurb:
      "Photograph an empty unit, learn how to virtually stage the rooms and pair the staged photos with the real ones and clear disclosure.",
    priceLine:
      "Core $37 · Pro $67. Pro adds The Staging Service Pack for selling staging to realtors and landlords.",
    sellPagePath: "/products/stage-the-empty",
    buyButtons: [
      {
        id: "buy-stage-empty-core",
        label: "Buy Core: $37",
        url: "https://square.link/u/Fyc6P5on",
      },
      {
        id: "buy-stage-empty-pro",
        label: "Buy Pro: $67",
        url: "https://square.link/u/HR1Wopix",
      },
    ],
  },
];

const GUIDE_CLUSTERS: GuideCluster[] = [
  {
    id: "cluster-get-found",
    heading: "Get found",
    guides: [
      {
        id: "guide-02",
        name: "Google Business Profile That Actually Gets Calls",
        imageUrl:
          "https://storage.googleapis.com/webild/users/user_3NcMk3x4cDBM5qR3tZsgDoSC8mG/uploaded-1798850557992-ucbxj6xx.png",
        imageAlt:
          "Google Business Profile That Actually Gets Calls cover",
        blurb:
          "Claim or create your profile, fill in the listing, add real photos and read the monthly numbers.",
        pageCount: "28 pages",
        sellPagePath: "/products/guides/google-business-profile",
        buyUrl: "https://square.link/u/yU31ihJz",
      },
      {
        id: "guide-04",
        name: "Get ChatGPT to Recommend Your Business",
        imageUrl:
          "https://storage.googleapis.com/webild/users/user_3NcMk3x4cDBM5qR3tZsgDoSC8mG/uploaded-1798851033282-lmugnk5j.png",
        imageAlt:
          "Get ChatGPT to Recommend Your Business cover",
        blurb:
          "Test what AI tools say about your business and work on the information in your website and listings.",
        pageCount: "29 pages",
        sellPagePath: "/products/guides/get-chatgpt-to-recommend-your-business",
        buyUrl: "https://square.link/u/WoBfA1n0",
      },
    ],
  },
  {
    id: "cluster-never-miss-the-customer",
    heading: "Never miss the customer",
    guides: [
      {
        id: "guide-03",
        name: "Never Miss a Customer Again",
        imageUrl:
          "https://storage.googleapis.com/webild/users/user_3NcMk3x4cDBM5qR3tZsgDoSC8mG/uploaded-1798850805898-uab28zf2.png",
        imageAlt: "Never Miss a Customer Again cover",
        blurb:
          "Count missed calls, set up text-back, write your replies and explore an after-hours answering option.",
        pageCount: "30 pages",
        sellPagePath: "/products/guides/never-miss-a-customer-again",
        buyUrl: "https://square.link/u/oclE7nJu",
      },
      {
        id: "guide-05",
        name: "Reviews on Autopilot",
        imageUrl:
          "https://storage.googleapis.com/webild/users/user_3NcMk3x4cDBM5qR3tZsgDoSC8mG/uploaded-1798851253262-t2e0ybpr.png",
        imageAlt: "Reviews on Autopilot cover",
        blurb:
          "Make honest review requests, same-day texts, one reminder and replies part of your crew's routine.",
        pageCount: "29 pages",
        sellPagePath: "/products/guides/reviews-on-autopilot",
        buyUrl: "https://square.link/u/bBDW72wj",
      },
      {
        id: "guide-07",
        name: "Your Booking Page and Price List",
        imageUrl:
          "https://storage.googleapis.com/webild/users/user_3NcMk3x4cDBM5qR3tZsgDoSC8mG/uploaded-1798851730673-0ulopjxn.png",
        imageAlt: "Your Booking Page and Price List cover",
        blurb:
          "List your services, durations and starting prices on a booking page with booking rules and reminders.",
        pageCount: "28 pages",
        sellPagePath: "/products/guides/your-booking-page-and-price-list",
        buyUrl: "https://square.link/u/oVRk8kw0",
      },
    ],
  },
  {
    id: "cluster-run-the-job-better",
    heading: "Run the job better",
    guides: [
      {
        id: "guide-01",
        name: "Autopilot Posting Setup",
        imageUrl:
          "https://storage.googleapis.com/webild/users/user_3NcMk3x4cDBM5qR3tZsgDoSC8mG/uploaded-1798850282953-prg7da52.png",
        imageAlt: "Autopilot Posting Setup cover",
        blurb:
          "Set up your own posting scheduler on a small rented server and connect Facebook and Instagram.",
        pageCount: "30 pages",
        sellPagePath: "/products/guides/autopilot-posting-setup",
        buyUrl: "https://square.link/u/bamKAGt1",
      },
      {
        id: "guide-06",
        name: "Quote From Photos",
        imageUrl:
          "https://storage.googleapis.com/webild/users/user_3NcMk3x4cDBM5qR3tZsgDoSC8mG/uploaded-1798851486894-52kj1zmj.png",
        imageAlt: "Quote From Photos cover",
        blurb:
          "Ask for the right photos, check the scope and prepare a written quote with clear assumptions.",
        pageCount: "26 pages",
        sellPagePath: "/products/guides/quote-from-photos",
        buyUrl: "https://square.link/u/9bP6Lt0I",
      },
      {
        id: "guide-08",
        name: "Before and After Photos That Sell the Job",
        imageUrl:
          "https://storage.googleapis.com/webild/users/user_3NcMk3x4cDBM5qR3tZsgDoSC8mG/uploaded-1798851962505-lvpd1czt.png",
        imageAlt: "Before and After Photos That Sell the Job cover",
        blurb:
          "Shoot before and after photos from the same spot, follow a five-shot list and get written permission.",
        pageCount: "27 pages",
        sellPagePath: "/products/guides/before-and-after-photos",
        buyUrl: "https://square.link/u/avytc9i0",
      },
    ],
  },
  {
    id: "cluster-protect-yourself",
    heading: "Protect yourself",
    guides: [
      {
        id: "guide-09",
        name: "Scam-Proof Your Phone and Accounts",
        imageUrl:
          "https://storage.googleapis.com/webild/users/user_3NcMk3x4cDBM5qR3tZsgDoSC8mG/uploaded-1798852207728-i9kxzzoc.png",
        imageAlt: "Scam-Proof Your Phone and Accounts cover",
        blurb:
          "Set up a password keeper, strengthen five important accounts and make a recovery plan.",
        pageCount: "27 pages",
        sellPagePath: "/products/guides/scam-proof-your-phone",
        buyUrl: "https://square.link/u/bAxGDd42",
      },
      {
        id: "guide-10",
        name: "Understand Any Official Letter With AI",
        imageUrl:
          "https://storage.googleapis.com/webild/users/user_3NcMk3x4cDBM5qR3tZsgDoSC8mG/uploaded-1798852446120-7v2j4u77.png",
        imageAlt: "Understand Any Official Letter With AI cover",
        blurb:
          "Check the letter, remove private details, get a plain-English explanation and organize the dates.",
        pageCount: "31 pages",
        sellPagePath: "/products/guides/understand-any-official-letter",
        buyUrl: "https://square.link/u/mKlLNfsw",
      },
    ],
  },
];

interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

const PRODUCT_FAQS: FaqEntry[] = [
  {
    id: "faq-delivery",
    question: "How do I get my product after I pay?",
    answer:
      "Your digital files are delivered through Square after checkout. Keep your Square receipt. Pro tiers of the kits arrive as more than one file (the Core book, the Pro add-on book, and the calculator spreadsheet where one is listed); each product page lists exactly what arrives. If your files do not come through, call (865) 445-4065, Monday to Saturday, 8am to 7pm Eastern.",
  },
  {
    id: "faq-subscription",
    question: "Is this a subscription?",
    answer:
      "No. You pay once for each digital product. (Stack Care is a separate monthly service.)",
  },
  {
    id: "faq-crew",
    question: "Can my crew use these?",
    answer:
      "The room SOPs and crew procedures give you written standards to work from together. Owners can use the pricing and client sections included in the appropriate kits.",
  },
];

function SystemCard({ product }: { product: SystemProduct }) {
  return (
    <Reveal
      as="article"
      id={product.id}
      data-section={product.id}
      variant="up"
      className="scroll-mt-24 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-start">
        <div className="md:col-span-4 lg:col-span-3 flex justify-center md:justify-start">
          <Link
            to={product.sellPagePath}
            className="block w-full max-w-[220px] md:max-w-none rounded-xl overflow-hidden border border-slate-200 bg-slate-50 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#182848] focus-visible:ring-offset-2"
          >
            <Media
              src={product.imageUrl}
              alt={product.imageAlt}
              className="w-full h-auto block"
            />
          </Link>
        </div>

        <div className="md:col-span-8 lg:col-span-9 flex flex-col justify-between gap-5 min-w-0">
          <div className="space-y-3">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#182848] tracking-tight leading-snug">
              {product.name}
            </h2>

            <p className="text-base text-slate-700 leading-relaxed">
              {product.blurb}
            </p>

            <p className="text-sm sm:text-base font-semibold text-[#182848] leading-relaxed bg-slate-50 border border-slate-200 rounded-xl px-4 py-3">
              {product.priceLine}
            </p>
          </div>

          <div className="space-y-3 pt-1">
            <div className="flex flex-wrap items-center gap-3">
              {product.buyButtons.map((button) => (
                <a
                  key={button.id}
                  href={button.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] w-full sm:w-auto px-5 py-3 rounded-xl bg-[#DF4601] hover:bg-[#c33d01] text-white font-bold text-sm sm:text-base inline-flex items-center justify-center text-center transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DF4601] focus-visible:ring-offset-2"
                >
                  {button.label}
                </a>
              ))}
            </div>

            <div>
              <Link
                to={product.sellPagePath}
                className="min-h-[44px] w-full sm:w-auto px-4 py-2.5 rounded-xl border border-[#182848]/25 hover:border-[#182848] hover:bg-slate-50 text-[#182848] font-bold text-sm sm:text-base inline-flex items-center justify-center gap-1.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#182848] focus-visible:ring-offset-2"
              >
                <span>See what&apos;s inside</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

function GuideCard({ guide }: { guide: GuideProduct }) {
  return (
    <Reveal
      as="article"
      id={guide.id}
      data-section={guide.id}
      variant="up"
      className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 flex flex-col h-full"
    >
      <div className="flex justify-center mb-5">
        <Link
          to={guide.sellPagePath}
          className="block w-full max-w-[200px] rounded-xl overflow-hidden border border-slate-200 bg-slate-50 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#182848] focus-visible:ring-offset-2"
        >
          <Media
            src={guide.imageUrl}
            alt={guide.imageAlt}
            className="w-full h-auto block"
          />
        </Link>
      </div>

      <div className="space-y-2.5 flex-1">
        <h4 className="text-lg font-extrabold text-[#182848] tracking-tight leading-snug">
          {guide.name}
        </h4>

        <p className="text-sm text-slate-700 leading-relaxed">{guide.blurb}</p>

        <p className="text-xs sm:text-sm font-semibold text-[#182848]">
          {guide.pageCount}
        </p>
      </div>

      <div className="pt-5 mt-auto space-y-2.5">
        <a
          href={guide.buyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] w-full px-5 py-3 rounded-xl bg-[#DF4601] hover:bg-[#c33d01] text-white font-bold text-sm sm:text-base inline-flex items-center justify-center text-center transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DF4601] focus-visible:ring-offset-2"
        >
          Buy: $7.99
        </a>

        <Link
          to={guide.sellPagePath}
          className="min-h-[44px] w-full px-4 py-2.5 rounded-xl border border-[#182848]/25 hover:border-[#182848] hover:bg-slate-50 text-[#182848] font-bold text-sm sm:text-base inline-flex items-center justify-center gap-1.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#182848] focus-visible:ring-offset-2"
        >
          <span>See what&apos;s inside</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </Link>
      </div>
    </Reveal>
  );
}

export default function ProductsPage() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title =
      "Kits and guides from a Baltimore cleanout company | DigiSuite 2027";
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <div className="bg-white text-[#182848] font-sans">
      {/* HERO SECTION */}
      <section
        id="products-hero"
        data-section="products-hero"
        className="bg-[#182848] text-white pt-14 pb-12 sm:pt-20 sm:pb-16 border-b border-[#182848]"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-5">
          <Reveal
            as="h1"
            variant="up"
            className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight"
          >
            Cleaning and cleanout kits. How-to guides for the business behind the work.
          </Reveal>

          <Reveal
            as="p"
            variant="up"
            delay={0.05}
            className="text-base sm:text-lg text-slate-200 max-w-3xl leading-relaxed"
          >
            Put your quotes, cleaning standards and turnover routines on paper, or learn one new skill at a time with our how-to guides. Every product has its own page showing exactly what you get, so you can choose what fits your business before you buy.
          </Reveal>

          <Reveal
            as="p"
            variant="fade"
            delay={0.1}
            className="text-sm sm:text-base font-medium text-slate-300 pt-4 border-t border-white/15 max-w-3xl"
          >
            From the team behind HCOB Property Services, a Baltimore cleaning and cleanout company.
          </Reveal>
        </div>
      </section>

      {/* JUMP LINKS */}
      <nav
        id="products-jump-links"
        data-section="products-jump-links"
        aria-label="Jump to section"
        className="bg-white border-b border-slate-200 py-5 sm:py-6"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ul className="flex flex-wrap items-center gap-2 sm:gap-2.5">
            {JUMP_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  className="min-h-[44px] px-4 py-2 rounded-full bg-slate-50 hover:bg-slate-100 border border-[#182848]/20 hover:border-[#182848] text-[#182848] text-sm font-semibold inline-flex items-center justify-center transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#182848] focus-visible:ring-offset-2"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* SYSTEMS SECTION */}
      <section
        id="systems"
        data-section="systems"
        className="py-12 sm:py-16 lg:py-20 bg-slate-50 border-b border-slate-200"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {SYSTEM_PRODUCTS.map((product) => (
            <SystemCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* GUIDES SECTION */}
      <section
        id="quick-fix-guides"
        data-section="quick-fix-guides"
        className="scroll-mt-24 py-14 sm:py-20 bg-white border-b border-slate-200"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal as="div" variant="up" className="max-w-3xl space-y-3">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#182848] tracking-tight leading-tight">
              How-To Guides: $7.99 each
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Choose the task you need help with. Each guide contains five step-by-step how-tos and costs $7.99, one time. See the full contents on its product page.
            </p>
          </Reveal>

          {GUIDE_CLUSTERS.map((cluster) => (
            <div key={cluster.id} id={cluster.id} className="space-y-6">
              <Reveal as="div" variant="up" className="border-b border-slate-200 pb-3">
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#182848] tracking-tight">
                  {cluster.heading}
                </h3>
              </Reveal>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {cluster.guides.map((guide) => (
                  <GuideCard key={guide.id} guide={guide} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WHO MAKES THESE */}
      <section
        id="who-makes-these"
        data-section="who-makes-these"
        className="py-14 sm:py-20 bg-slate-50 border-b border-slate-200"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal
            as="div"
            variant="up"
            className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 lg:p-10 space-y-4 max-w-4xl"
          >
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#182848] tracking-tight">
              Who makes these
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              DigiSuite 2027 is the digital arm of HCOB Property Services, a Baltimore cleaning and cleanout company. The cleanout, SOP, and turnover systems come from HCOB&apos;s cleaning and cleanout work. Stage the Empty and the guides are step-by-step methods, one task at a time.
            </p>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section
        id="products-faq"
        data-section="products-faq"
        className="py-14 sm:py-20 bg-white border-b border-slate-200"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Reveal as="div" variant="up">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#182848] tracking-tight">
              FAQ
            </h2>
          </Reveal>

          <div className="space-y-4 max-w-4xl">
            {PRODUCT_FAQS.map((faq) => (
              <Reveal
                as="article"
                key={faq.id}
                id={faq.id}
                variant="up"
                className="bg-slate-50 rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-7 space-y-2.5"
              >
                <h3 className="text-lg sm:text-xl font-extrabold text-[#182848] tracking-tight leading-snug">
                  {faq.question}
                </h3>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {faq.answer}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* DONE-FOR-YOU BAND */}
      <section
        id="done-for-you"
        data-section="done-for-you"
        className="py-14 sm:py-20 bg-[#182848] text-white"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal as="div" variant="up" className="max-w-3xl space-y-6">
            <p className="text-lg sm:text-2xl font-bold text-white leading-relaxed">
              Would you rather have DigiSuite handle the setup? The Stack is $748 total, $374 to start and $374 at launch, and you own everything we build. Stack Care is $300 a month. Call{" "}
              <a
                href="tel:+18654454065"
                className="underline underline-offset-4 decoration-white/60 hover:decoration-white transition-colors whitespace-nowrap"
              >
                (865) 445-4065
              </a>
              , Monday to Saturday, 8am to 7pm Eastern.
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
