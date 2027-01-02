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
  { id: "jump-quick-fix-guides", label: "Quick-fix guides", href: "#quick-fix-guides" },
];

const SYSTEM_PRODUCTS: SystemProduct[] = [
  {
    id: "ai-prompts",
    name: "Real-Job AI Prompt Pack",
    imageUrl:
      "https://storage.googleapis.com/webild/users/user_3NcMk3x4cDBM5qR3tZsgDoSC8mG/uploaded-1798847259589-e577l1cg.png",
    imageAlt: "Real-Job AI Prompt Pack cover",
    blurb:
      "57 prompts for the messages you write around real cleaning and cleanout jobs: estimates, payments, follow-ups, customer reviews, crew messages and social posts. A PDF of prompts, not software or automation.",
    priceLine:
      "$27 founding price through Monday, January 4, 2027, then $37.",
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
      "The full operating kit for cleanout work: pricing, photo quotes, the compassionate sort, scripts, crew SOPs, safety, paperwork. Work through a cleanout from the first photos to the final walkthrough.",
    priceLine:
      "Core $47 · Pro $97. Pro adds the pricing calculator spreadsheet, the full script library, and 12 cleanout AI prompts.",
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
      "Lite $27 (the cleaning side only) · Core $47 (adds pricing, quotes, crew standards, paperwork) · Pro $97 (adds the calculator spreadsheet, hiring and training, short-stay module, 12 AI prompts).",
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
    </div>
  );
}
