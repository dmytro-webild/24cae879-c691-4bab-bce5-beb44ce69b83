import {
  Calculator,
  CalendarClock,
  ClipboardCheck,
  FileSpreadsheet,
  FileText,
  ListChecks,
  MessageSquare,
  Repeat,
  ShieldCheck,
  Sparkles,
  UserPlus,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Media from "@/components/kit/Media";
import Reveal from "@/components/kit/Reveal";

const PRODUCT_IMAGE_URL =
  "https://storage.googleapis.com/webild/users/user_3NcMk3x4cDBM5qR3tZsgDoSC8mG/uploaded-1798848208217-aipxwoez.png";

interface KitContentItem {
  id: string;
  title: string;
  description?: string;
  icon: LucideIcon;
}

interface TierGroup {
  id: string;
  heading: string;
  items: KitContentItem[];
}

const TIER_GROUPS: TierGroup[] = [
  {
    id: "tier-lite",
    heading: "Lite is the cleaning side only:",
    items: [
      {
        id: "section-3",
        title: "Section 3: Room-by-Room SOPs",
        description:
          "kitchen, bathrooms, bedrooms, living areas, floors throughout, entry and stairs, laundry room, finished basement, the final check for every room, time guides, kit and cloth colors, safety before supplies.",
        icon: ClipboardCheck,
      },
      {
        id: "section-4",
        title: "Section 4: Service Types",
        description:
          "the master scope table and checklists for standard and recurring cleans, deep cleans, and move-in / move-out cleans.",
        icon: ListChecks,
      },
    ],
  },
  {
    id: "tier-core",
    heading: "Core is Lite plus the business side:",
    items: [
      {
        id: "section-1",
        title: "Section 1: Pricing Cleaning Without Losing Money",
        description:
          "cost floor, size-based prices, deep clean and appliance add-ons, minimums, raises, discounts, four worked jobs, the pricing worksheet.",
        icon: Calculator,
      },
      {
        id: "section-2",
        title: "Section 2: The Quote Pack",
        description:
          "photo and phone quotes, intake sheet, photo request, quote template, follow-up, booking.",
        icon: MessageSquare,
      },
      {
        id: "section-5",
        title: "Section 5: Crew Standards and the Day of the Job",
        description:
          "arrival, clock-in, photos, pets, lockup, walkthrough, surprises on site.",
        icon: Users,
      },
      {
        id: "section-7",
        title: "Section 7: Quality Control and Handling Problems",
        description:
          "inspections, the reclean rule, late arrivals, damage, hard conversations, scripts.",
        icon: ShieldCheck,
      },
      {
        id: "section-8",
        title: "Section 8: Paperwork Pack",
        description:
          "agreement outline, invoice template, policy template, visit log. Outlines to adapt with your own attorney.",
        icon: FileText,
      },
      {
        id: "section-9",
        title: "Section 9: Getting and Keeping Recurring Customers",
        description:
          "regular schedules, referrals, reviews, rebooking, the win-back message.",
        icon: Repeat,
      },
      {
        id: "appendix",
        title: "Appendix: Fill-In Worksheets.",
        icon: FileSpreadsheet,
      },
    ],
  },
  {
    id: "tier-pro",
    heading: "Pro is Core plus:",
    items: [
      {
        id: "pricing-calculator",
        title: "The Pricing Calculator as a finished spreadsheet",
        description:
          "a separate .xlsx workbook; fill in the job, get the price, built to the method in Section 1.",
        icon: FileSpreadsheet,
      },
      {
        id: "section-4-7",
        title: "Section 4.7",
        description: "the short-stay turnover module.",
        icon: CalendarClock,
      },
      {
        id: "section-6",
        title: "Section 6: Hiring and Training",
        description:
          "where good cleaners come from, the application, the phone screen, interview questions, background screening, the paid trial clean, pay terms in writing, the training plan and sign-off sheet, the first 90 days.",
        icon: UserPlus,
      },
      {
        id: "section-10",
        title: "Section 10: Cleaning Ops AI Prompt Mini-Pack",
        description:
          "12 prompts for quotes, crew briefs, inspection summaries, review asks, hiring posts, and win-backs.",
        icon: Sparkles,
      },
    ],
  },
];

export default function ProductsSopPricingKitPage() {
  return (
    <div className="bg-white text-[#182848] font-sans">
      {/* HERO SECTION */}
      <section
        id="sop-pricing-kit-hero"
        data-section="sop-pricing-kit-hero"
        className="bg-[#182848] text-white py-14 sm:py-20 lg:py-24 border-b border-[#182848]"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 text-left space-y-6">
              <Reveal
                as="h1"
                variant="up"
                className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight"
              >
                Cleaning Business SOP &amp; Pricing Kit. Put your cleaning standards in writing.
              </Reveal>
            </div>

            <Reveal
              variant="fade"
              delay={0.1}
              className="lg:col-span-5 flex justify-center lg:justify-end"
            >
              <div className="w-full max-w-[300px] sm:max-w-[340px] bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden">
                <Media
                  src={PRODUCT_IMAGE_URL}
                  alt="Cleaning Business SOP & Pricing Kit Core Edition cover"
                  className="w-full h-auto block"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* OVERVIEW SECTIONS */}
      <section
        id="sop-pricing-kit-details"
        data-section="sop-pricing-kit-details"
        className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <Reveal
              as="article"
              id="what-it-is"
              data-section="what-it-is"
              variant="up"
              className="lg:col-span-6 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col gap-4"
            >
              <div className="flex items-center gap-3 pb-3 border-b border-slate-200">
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-[#182848] flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#182848] tracking-tight">
                  What it is
                </h2>
              </div>
              <p className="text-base text-slate-700 leading-relaxed">
                A kit of written cleaning procedures and business tools in three tiers. Lite covers rooms and service types. Core and Pro add the business side, including pricing and quotes.
              </p>
            </Reveal>

            <Reveal
              as="article"
              id="who-it-is-for"
              data-section="who-it-is-for"
              variant="up"
              delay={0.05}
              className="lg:col-span-6 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col gap-4"
            >
              <div className="flex items-center gap-3 pb-3 border-b border-slate-200">
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-[#182848] flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#182848] tracking-tight">
                  Who it is for
                </h2>
              </div>
              <p className="text-base text-slate-700 leading-relaxed">
                Solo cleaners building their first crew and owners who want the same cleaning standard followed no matter who is assigned to the job.
              </p>
            </Reveal>

            <Reveal
              as="article"
              id="what-it-does-for-you"
              data-section="what-it-does-for-you"
              variant="up"
              delay={0.1}
              className="lg:col-span-12 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col gap-4"
            >
              <div className="flex items-center gap-3 pb-3 border-b border-slate-200">
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-[#182848] flex items-center justify-center shrink-0">
                  <ClipboardCheck className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#182848] tracking-tight">
                  What it does for you
                </h2>
              </div>
              <p className="text-base text-slate-700 leading-relaxed max-w-4xl">
                Give your cleaners a written reference for what belongs in each clean and what to check before leaving. With Core or Pro, you can also work from a pricing method, a quote pack, crew standards and business paperwork instead of keeping it all in your head.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* EXACTLY WHAT IS INSIDE, BY TIER */}
      <section
        id="whats-inside"
        data-section="whats-inside"
        className="py-16 sm:py-24 bg-white"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-14">
          <Reveal as="div" variant="up">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#182848] tracking-tight leading-tight">
              Exactly what is inside, by tier
            </h2>
          </Reveal>

          {TIER_GROUPS.map((tier) => (
            <div key={tier.id} id={tier.id} className="space-y-5">
              <Reveal
                as="h3"
                variant="up"
                className="text-xl sm:text-2xl font-extrabold text-[#182848] tracking-tight pb-3 border-b-2 border-[#182848]"
              >
                {tier.heading}
              </Reveal>

              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                {tier.items.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <Reveal
                      as="li"
                      key={item.id}
                      variant="up"
                      delay={Math.min(idx * 0.03, 0.2)}
                      className="rounded-2xl p-5 sm:p-6 border border-slate-200 bg-slate-50 shadow-sm flex items-start gap-4"
                    >
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5 bg-white border border-slate-200 text-[#182848]">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div className="space-y-1 min-w-0">
                        <h4 className="text-lg font-extrabold text-[#182848] leading-snug">
                          {item.title}
                        </h4>
                        {item.description && (
                          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                            {item.description}
                          </p>
                        )}
                      </div>
                    </Reveal>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
