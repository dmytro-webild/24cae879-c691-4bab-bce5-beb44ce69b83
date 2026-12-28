import {
  ArrowRight,
  BookOpen,
  FileText,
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

interface HowToGuideItem {
  id: string;
  number: string;
  title: string;
  description: string;
  price: string;
  url: string;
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
  const promptPackUrl = "https://square.link/u/FMBSxhEk";
  const cleanoutCoreUrl = "https://square.link/u/Mc0igO40";
  const cleanoutProUrl = "https://square.link/u/o9KAsGi3";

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
          </div>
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
                    className="w-full sm:w-auto min-h-[44px] bg-[#DF4601] hover:bg-[#c33d01] text-white py-3 px-7 rounded-xl font-extrabold text-base sm:text-lg shadow-lg inline-flex items-center justify-center gap-2.5 transition-all duration-200 transform hover:-translate-y-0.5 shrink-0"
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
