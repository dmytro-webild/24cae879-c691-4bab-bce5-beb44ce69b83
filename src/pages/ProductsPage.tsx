import { ArrowRight, BookOpen, Gift, ShieldCheck, Phone, Sparkles, CheckCircle2 } from "lucide-react";

interface ProductTier {
  name: string;
  price: string;
  url: string;
}

interface ProductItem {
  id: string;
  name: string;
  promise: string;
  tiers: ProductTier[];
}

interface HowToGuideItem {
  id: string;
  number: string;
  title: string;
  description: string;
  price: string;
  url: string;
}

const SUITE_PRODUCTS: ProductItem[] = [
  {
    id: "cleanout-operator-kit",
    name: "Cleanout Operator Kit: Hoarding & Estate Edition",
    promise:
      "The complete system for pricing, running and profiting from hoarding and estate cleanouts.",
    tiers: [
      { name: "Core", price: "$47", url: "https://square.link/u/Mc0igO40" },
      { name: "Pro", price: "$97", url: "https://square.link/u/o9KAsGi3" },
    ],
  },
  {
    id: "cleaning-business-sop-kit",
    name: "Cleaning Business SOP & Pricing Kit",
    promise:
      "The SOPs and pricing system a cleaning business runs on, built from real jobs.",
    tiers: [
      { name: "Lite", price: "$27", url: "https://square.link/u/BkRntNTO" },
      { name: "Core", price: "$47", url: "https://square.link/u/LAHhuFML" },
      { name: "Pro", price: "$97", url: "https://square.link/u/Fju5NV5R" },
    ],
  },
  {
    id: "property-manager-turnover-system",
    name: "Property Manager Turnover System",
    promise:
      "Turn vacant units in 48 hours with photo proof for the deposit file.",
    tiers: [
      { name: "Core", price: "$37", url: "https://square.link/u/BfM5KOhK" },
      { name: "Pro", price: "$67", url: "https://square.link/u/zTk41lxF" },
    ],
  },
  {
    id: "str-turnover-client-system",
    name: "STR Turnover Client System",
    promise: "Win Airbnb and Vrbo hosts and never miss a flip.",
    tiers: [
      { name: "Core", price: "$47", url: "https://square.link/u/0IelcKlu" },
      { name: "Pro", price: "$87", url: "https://square.link/u/IdSsklk6" },
    ],
  },
  {
    id: "stage-the-empty-ai-virtual-staging",
    name: "Stage the Empty: AI Virtual Staging System",
    promise:
      "Stage vacant listings with AI, with a workflow and disclosure standard that keeps you honest.",
    tiers: [
      { name: "Core", price: "$37", url: "https://square.link/u/Fyc6P5on" },
      { name: "Pro", price: "$67", url: "https://square.link/u/HR1Wopix" },
    ],
  },
];

const HOW_TO_GUIDES: HowToGuideItem[] = [
  {
    id: "guide-01-autopilot-posting-setup",
    number: "01",
    title: "Autopilot Posting Setup — DigiSuite 2027 How To Guide 01",
    description:
      "Post to your Facebook Page and Instagram four times a day without posting by hand. Five step by step how tos built from a real working setup: rent the small server, install the free scheduler, connect your accounts, build a schedule that does not look spammy, and set up the keyword comment machine that answers while you work. About four hours to set up, about eight dollars a month to run.",
    price: "$7.99",
    url: "https://square.link/u/bamKAGt1",
  },
  {
    id: "guide-02-google-business-profile",
    number: "02",
    title:
      "Google Business Profile That Actually Gets Calls — DigiSuite 2027 How To Guide 02",
    description:
      "The free Google listing that rings your phone, set up the right way. Five step by step how tos built from a real working profile that holds 51 reviews at 4.9 stars: claim your profile and pick the category customers actually search, fill every field customers see, pass video verification the first time, add real photos with a weekly habit, and read your monthly numbers so you always know what to fix first. About an hour to set up, free to run.",
    price: "$7.99",
    url: "https://square.link/u/yU31ihJz",
  },
  {
    id: "guide-03-never-miss-a-customer",
    number: "03",
    title: "Never Miss a Customer Again — DigiSuite 2027 How To Guide 03",
    description:
      "Your phone rings while you are on a job, and the caller never tries again. This guide fixes that in five how tos: count your real missed calls, turn on missed call text back on the phone system you already have, write the three replies that cover most calls, register your business texting so the texts actually land, and add an after hours answering option you test like a customer. About two to three hours to set up, most of it writing you only do once.",
    price: "$7.99",
    url: "https://square.link/u/oclE7nJu",
  },
  {
    id: "guide-04-get-chatgpt-to-recommend",
    number: "04",
    title:
      "Get ChatGPT to Recommend Your Business — DigiSuite 2027 How To Guide 04",
    description:
      "Customers now ask ChatGPT, Gemini, and Perplexity who to call. Five free, step by step how tos show a local business how to earn a place in those answers: test what the tools say today, make your homepage say what you do in plain words, build one page per service with real prices and answers, fix your listings so every record matches, and retest the same questions every month. No tricks, and no promised mentions — just the work the evidence points to, most of it on the website you already own.",
    price: "$7.99",
    url: "https://square.link/u/WoBfA1n0",
  },
  {
    id: "guide-05-reviews-on-autopilot",
    number: "05",
    title: "Reviews on Autopilot — DigiSuite 2027 How To Guide 05",
    description:
      "A steady flow of real Google reviews, asked for the right way. Five step by step how tos: get your review link and QR code, use the ten second doorstep ask, send the same day text plus one reminder and then stop, reply to every review with calm templates, and build the ask into your invoice and crew habit. Free to run, under an hour to set up, and fully inside Google rules: ask every customer, offer nothing, no pressure.",
    price: "$7.99",
    url: "https://square.link/u/bBDW72wj",
  },
  {
    id: "guide-06-quote-from-photos",
    number: "06",
    title:
      "Quote From Photos: Price the Job Before You Drive Out — DigiSuite 2027 How To Guide 06",
    description:
      "Price most jobs from photos before you drive out. Five step by step how tos built from a real service business workflow: send one photo request link with a simple shot list, keep every customer's photos in one named place, work a fixed scope checklist for every quote, turn photos into a written quote with assumptions and a range where photos cannot settle it, and follow up twice on a schedule. The core workflow is free to run.",
    price: "$7.99",
    url: "https://square.link/u/9bP6Lt0I",
  },
  {
    id: "guide-07-booking-page-and-price-list",
    number: "07",
    title: "Your Booking Page and Price List — DigiSuite 2027 How To Guide 07",
    description:
      "Stop the phone tag. Five step by step how tos that turn your services into a clear price list and a free booking page customers can use on their own: plain names, durations and starting prices, a booking page with your real hours, deposits and a cancellation rule that make bookings stick, automatic confirmations and reminders, and your link placed everywhere customers look. About three to five hours to set up, free to run on the plans covered.",
    price: "$7.99",
    url: "https://square.link/u/oVRk8kw0",
  },
  {
    id: "guide-08-before-and-after-photos",
    number: "08",
    title:
      "Before and After Photos That Sell the Job — DigiSuite 2027 How To Guide 08",
    description:
      "Turn every finished job into proof that brings the next call. Five step by step how tos for cleaners, pressure washers, painters, landscapers, and junk crews: shoot the before first from a marked spot, match the after with the four sames, run the five shot list on every job, get permission in writing and keep private details out of frame, and post the pair on your Google profile, your service pages, and inside your quotes. Phone only, free tools, about five minutes per job once it is a habit.",
    price: "$7.99",
    url: "https://square.link/u/avytc9i0",
  },
  {
    id: "guide-09-scam-proof-your-phone",
    number: "09",
    title:
      "Scam Proof Your Phone and Accounts — DigiSuite 2027 How To Guide 09",
    description:
      "One calm afternoon that makes your most important accounts much harder to break into, using free tools already on your phone. Turn on the built in password keeper, fix your five master accounts, add two step login with paper backup codes, clear the password checkup list, and set a family recovery plan. Written in plain words for everyday people and the family members who help them.",
    price: "$7.99",
    url: "https://square.link/u/bAxGDd42",
  },
  {
    id: "guide-10-understand-any-official-letter",
    number: "10",
    title:
      "Understand Any Official Letter With AI — DigiSuite 2027 How To Guide 10",
    description:
      "A tax notice, benefits letter, insurance denial, or lease letter does not have to sit in a drawer. Five step by step how tos show you how to check a letter is real, cover your private details before any photo, get a plain English version with a free AI tool, turn it into a checklist with calendar reminders that ring early, and draft a facts only reply you verify with the sender or a free adviser before you send it. Practice on a clearly fictional sample letter first, then use the same calm flow on your own.",
    price: "$7.99",
    url: "https://square.link/u/mKlLNfsw",
  },
];

export default function ProductsPage() {
  const phoneHref = "tel:8654454065";
  const checkoutUrl = "https://square.link/u/FMBSxhEk";

  return (
    <div className="bg-white text-slate-900 font-sans">
      {/* HERO HEADER */}
      <section className="relative py-16 sm:py-24 bg-gradient-to-b from-[#0e172a] via-[#182848] to-[#121d33] text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(223,70,1,0.15),transparent_50%)] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DF4601] text-white text-xs font-bold uppercase tracking-wider mb-6 shadow-md">
            <Sparkles className="w-4 h-4 fill-current" /> DigiSuite 2027
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight mb-6">
            The DigiSuite Product Suite
          </h1>

          <p className="text-lg sm:text-xl font-medium text-slate-200 max-w-3xl mx-auto leading-relaxed">
            Tools built from real jobs, for owners who do the work. Made by DigiSuite 2027, the team behind HCOB Property Services.
          </p>
        </div>
      </section>

      {/* LIVE PRODUCT CARD SECTION */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-2xl border-2 border-orange-200 relative overflow-hidden ring-1 ring-orange-100">
            <div className="inline-flex items-center gap-1.5 bg-[#DF4601] text-white text-xs font-black uppercase tracking-widest px-3.5 py-1.5 rounded-full shadow-sm mb-6">
              <CheckCircle2 className="w-3.5 h-3.5" /> Live Product
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#182848] tracking-tight mb-4 leading-snug">
              Real-Job AI Prompts for Cleaning &amp; Cleanout Businesses
            </h2>

            <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-medium mb-6">
              57 engineered prompts in 8 sections, tested in ChatGPT, Claude and Gemini.
            </p>

            <div className="p-6 rounded-2xl bg-amber-50/80 border border-amber-200/80 mb-6 space-y-3">
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-[#DF4601] shrink-0 mt-0.5" />
                <p className="text-base font-bold text-[#182848] leading-snug">
                  Founding price $27 through Monday January 4, 2027, then $37.
                </p>
              </div>

              <div className="flex items-start gap-3 pt-1 border-t border-amber-200/60">
                <Gift className="w-5 h-5 text-[#DF4601] shrink-0 mt-0.5" />
                <p className="text-sm sm:text-base font-medium text-slate-800 leading-relaxed">
                  Founding buyers also get a free 15 minute Google listing review with Cory and free updates.
                </p>
              </div>
            </div>

            {/* BUY BUTTON */}
            <div className="mb-6">
              <a
                href={checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-[#DF4601] hover:bg-[#c33d01] text-white py-4 px-8 rounded-xl font-extrabold text-lg sm:text-xl shadow-xl inline-flex items-center justify-center gap-3 transition-all duration-200 transform hover:-translate-y-0.5"
              >
                <span>Get the Prompt Pack — $27 founding</span>
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>

            {/* REFUND LINE */}
            <div className="flex items-center gap-2 text-sm text-slate-600 font-medium">
              <ShieldCheck className="w-4 h-4 text-[#182848] shrink-0" />
              <span>Email us within 7 days of purchase and we will make it right.</span>
            </div>
          </div>

          {SUITE_PRODUCTS.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-3xl p-8 sm:p-10 shadow-2xl border-2 border-orange-200 relative overflow-hidden ring-1 ring-orange-100"
            >
              <div className="inline-flex items-center gap-1.5 bg-[#DF4601] text-white text-xs font-black uppercase tracking-widest px-3.5 py-1.5 rounded-full shadow-sm mb-6">
                <CheckCircle2 className="w-3.5 h-3.5" /> Live Product
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#182848] tracking-tight mb-4 leading-snug">
                {product.name}
              </h2>

              <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-medium mb-6">
                {product.promise}
              </p>

              <div className="space-y-3">
                {product.tiers.map((tier) => (
                  <div
                    key={`${product.id}-${tier.name}`}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-amber-50/80 border border-amber-200/80"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="text-base sm:text-lg font-bold text-[#182848]">
                        {tier.name}
                      </span>
                      <span className="text-2xl sm:text-3xl font-extrabold text-[#182848] tabular-nums">
                        {tier.price}
                      </span>
                    </div>

                    <a
                      href={tier.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Buy ${product.name} — ${tier.name} ${tier.price}`}
                      className="w-full sm:w-auto bg-[#DF4601] hover:bg-[#c33d01] text-white py-3 px-7 rounded-xl font-extrabold text-base sm:text-lg shadow-lg inline-flex items-center justify-center gap-2.5 transition-all duration-200 transform hover:-translate-y-0.5 shrink-0"
                    >
                      <span>Buy</span>
                      <ArrowRight className="w-5 h-5" />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* HOW TO GUIDES SECTION */}
      <section
        id="how-to-guides"
        data-section="how-to-guides"
        className="py-16 sm:py-20 bg-white border-t border-slate-200"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#182848] tracking-tight">
              How To Guides
            </h2>
          </div>

          <div className="space-y-10">
            {HOW_TO_GUIDES.map((guide) => (
              <div
                key={guide.id}
                className="bg-white rounded-3xl p-8 sm:p-10 shadow-2xl border-2 border-orange-200 relative overflow-hidden ring-1 ring-orange-100"
              >
                <div className="inline-flex items-center gap-1.5 bg-[#DF4601] text-white text-xs font-black uppercase tracking-widest px-3.5 py-1.5 rounded-full shadow-sm mb-6">
                  <BookOpen className="w-3.5 h-3.5" /> How To Guide {guide.number}
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#182848] tracking-tight mb-4 leading-snug">
                  {guide.title}
                </h3>

                <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-medium mb-6">
                  {guide.description}
                </p>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-amber-50/80 border border-amber-200/80">
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl sm:text-3xl font-extrabold text-[#182848] tabular-nums">
                      {guide.price}
                    </span>
                    <span className="text-base sm:text-lg font-bold text-slate-700">
                      one time
                    </span>
                  </div>

                  <a
                    href={guide.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Buy ${guide.title} — ${guide.price}`}
                    className="w-full sm:w-auto bg-[#DF4601] hover:bg-[#c33d01] text-white py-3 px-7 rounded-xl font-extrabold text-base sm:text-lg shadow-lg inline-flex items-center justify-center gap-2.5 transition-all duration-200 transform hover:-translate-y-0.5 shrink-0"
                  >
                    <span>Buy — {guide.price}</span>
                    <ArrowRight className="w-5 h-5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUESTIONS SECTION NEAR BOTTOM */}
      <section className="py-12 bg-[#182848] text-white border-t border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <div className="inline-flex items-center gap-2 text-slate-200 text-base sm:text-lg font-semibold">
            <Phone className="w-5 h-5 text-[#DF4601]" />
            <a href={phoneHref} className="hover:text-[#DF4601] transition-colors">
              Questions? Call (865) 445-4065, Monday to Saturday, 8am to 7pm Eastern.
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
