import {
  Calculator,
  Camera,
  ClipboardCheck,
  FileSpreadsheet,
  FileText,
  HeartHandshake,
  MapPin,
  MessageSquare,
  Recycle,
  ShieldAlert,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Media from "@/components/kit/Media";
import Reveal from "@/components/kit/Reveal";

const PRODUCT_IMAGE_URL =
  "https://storage.googleapis.com/webild/users/user_3NcMk3x4cDBM5qR3tZsgDoSC8mG/uploaded-1798847745004-g1kjpn2z.png";

interface KitContentItem {
  id: string;
  title: string;
  description?: string;
  icon: LucideIcon;
}

const CORE_CONTENTS: KitContentItem[] = [
  {
    id: "section-1",
    title: "Section 1: Pricing Cleanouts Without Losing Money",
    description:
      "the clutter-level scale, your real costs, dump fees and load math, per-room and per-load pricing, three fully worked jobs, and the pricing worksheet.",
    icon: Calculator,
  },
  {
    id: "section-2",
    title: "Section 2: Photo Assessment & Walkthrough",
    description:
      "the photo request message, a room-by-room shot list, how to read photos, red flags that change the price or the plan, a photo quote template, and the in-person walkthrough.",
    icon: Camera,
  },
  {
    id: "section-3",
    title: "Section 3: The Compassionate Sort System",
    description:
      "the three-step sort, the care package, the label rules (orange means keep, blue means let go), and the five-hour sort-day schedule.",
    icon: HeartHandshake,
  },
  {
    id: "section-4",
    title: "Section 4: Talking to Families & Clients, part 1",
    description:
      "say this, not that; the first call with a family member; the customer who feels ashamed.",
    icon: MessageSquare,
  },
  {
    id: "section-5",
    title: "Section 5: Day-of-Crew SOPs",
    description:
      "who does what, truck and supply checklist, arrival and the first 30 minutes, room checklists, the finds protocol, photo standards, the final walkthrough.",
    icon: ClipboardCheck,
  },
  {
    id: "section-6",
    title: "Section 6: Safety on Cleanout Jobs",
    description:
      "PPE by condition, sharps, animal waste, biohazard basics, stop-work rules, incident steps.",
    icon: ShieldAlert,
  },
  {
    id: "section-7",
    title: "Section 7: Disposal, Donation and Recycling Logistics",
    description:
      "dump runs, donation partners, restricted items, the local-rules check sheet.",
    icon: Recycle,
  },
  {
    id: "section-8",
    title: "Section 8: Paperwork Pack",
    description:
      "agreement outline, photo release outline, finds log, invoice template. Outlines to adapt with your own attorney.",
    icon: FileText,
  },
  {
    id: "section-9",
    title: "Section 9: Getting Cleanout Work",
    description:
      "Google Business Profile, referral partners, ethical community work.",
    icon: MapPin,
  },
  {
    id: "appendix",
    title: "Appendix: Fill-In Worksheets.",
    icon: FileSpreadsheet,
  },
];

export default function ProductsCleanoutOperatorKitPage() {
  return (
    <div className="bg-white text-[#182848] font-sans">
      {/* HERO SECTION */}
      <section
        id="cleanout-operator-kit-hero"
        data-section="cleanout-operator-kit-hero"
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
                Cleanout Operator Kit: Hoarding &amp; Estate Edition. From pricing to the final walkthrough.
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
                  alt="Cleanout Operator Kit: Hoarding & Estate Edition Core Edition cover"
                  className="w-full h-auto block"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* OVERVIEW SECTIONS */}
      <section
        id="cleanout-operator-kit-details"
        data-section="cleanout-operator-kit-details"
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
                A kit for handling the business side of cleanouts, including photo assessments, pricing, sorting, crew procedures, safety and paperwork.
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
                Cleaning, cleanout and junk removal companies that take hoarding and estate jobs, or are getting ready to take their first ones.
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
                Work out your costs before you quote, ask for the photos you need and plan the job before your crew arrives. Use the compassionate sort system to help customers decide what stays and what goes, then follow written crew procedures through the walkthrough.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* EXACTLY WHAT IS INSIDE: CORE */}
      <section
        id="whats-inside"
        data-section="whats-inside"
        className="py-16 sm:py-24 bg-white"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal as="div" variant="up" className="mb-10 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#182848] tracking-tight leading-tight">
              Exactly what is inside: Core
            </h2>
          </Reveal>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {CORE_CONTENTS.map((item, idx) => {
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
                    <h3 className="text-lg font-extrabold text-[#182848] leading-snug">
                      {item.title}
                    </h3>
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
      </section>
    </div>
  );
}
