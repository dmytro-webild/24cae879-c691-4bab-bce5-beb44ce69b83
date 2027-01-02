import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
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
const CORE_CHECKOUT_URL = "https://square.link/u/Mc0igO40";
const PRO_CHECKOUT_URL = "https://square.link/u/o9KAsGi3";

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

interface CleanoutKitFaqItem {
  id: string;
  question: string;
  answer: string;
}

const CLEANOUT_KIT_FAQS: CleanoutKitFaqItem[] = [
  {
    id: "hoarding-jobs-only",
    question: "Is this only for hoarding jobs?",
    answer:
      "No. The pricing, photo assessment, crew, safety and paperwork sections are useful for general cleanout work too. The compassionate sort and family scripts are especially relevant to hoarding and estate jobs.",
  },
  {
    id: "biohazard-work",
    question: "Does it cover biohazard work?",
    answer:
      "Only the basics, including protective equipment and when work should stop. It is not specialized biohazard cleanup training or a certification.",
  },
];

export default function ProductsCleanoutOperatorKitPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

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
        className="py-16 sm:py-24 bg-white border-b border-slate-200"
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

      {/* TIER PANEL */}
      <section
        id="tier-panel"
        data-section="tier-panel"
        className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            <Reveal
              as="article"
              id="tier-core"
              variant="up"
              className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col justify-between gap-8"
            >
              <div className="space-y-5">
                <div className="pb-5 border-b border-slate-200">
                  <h3 className="text-3xl sm:text-4xl font-extrabold text-[#182848] tabular-nums leading-tight">
                    Core: $47
                  </h3>
                </div>
                <p className="text-base text-slate-700 leading-relaxed">
                  The nine sections, fill-in worksheets and first part of the family and client scripts listed above. Start here if you need the pricing, sorting, crew, safety and paperwork side of cleanout work.
                </p>
              </div>

              <div className="pt-2">
                <a
                  href={CORE_CHECKOUT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[52px] bg-[#182848] hover:bg-[#101c34] text-white py-3.5 px-6 rounded-xl font-bold text-base sm:text-lg shadow-sm inline-flex items-center justify-center text-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#182848] focus-visible:ring-offset-2"
                >
                  Buy Cleanout Operator Kit, Core: $47
                </a>
              </div>
            </Reveal>

            <Reveal
              as="article"
              id="tier-pro"
              variant="up"
              delay={0.05}
              className="bg-white rounded-2xl p-6 sm:p-8 border-2 border-[#182848] shadow-sm flex flex-col justify-between gap-8"
            >
              <div className="space-y-4">
                <div className="pb-5 border-b border-slate-200">
                  <h3 className="text-3xl sm:text-4xl font-extrabold text-[#182848] tabular-nums leading-tight">
                    Pro: $97
                  </h3>
                </div>
                <p className="text-base text-slate-700 leading-relaxed">
                  Everything in Core, plus these three additions:
                </p>
                <ol className="space-y-3 text-base text-slate-700 leading-relaxed">
                  <li>
                    (1) The Cleanout Pricing Calculator: a separate fill-in spreadsheet with checked formulas, for working out a quote from job costs.
                  </li>
                  <li>
                    (2) The full script library, the rest of Section 4: adult children, social workers and case managers, code enforcement and inspectors, estate executors, price conversations, difficult moments, follow-ups, voicemail scripts and a phone card.
                  </li>
                  <li>
                    (3) The Cleanout AI Prompt Mini-Pack: 12 prompts for cleanout business writing.
                  </li>
                </ol>
                <p className="text-base text-slate-700 leading-relaxed">
                  Choose Pro if you want the spreadsheet and more help with the conversations that come up on complicated cleanouts.
                </p>
              </div>

              <div className="pt-2">
                <a
                  href={PRO_CHECKOUT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[52px] bg-[#DF4601] hover:bg-[#c33d01] text-white py-3.5 px-6 rounded-xl font-bold text-base sm:text-lg shadow-sm inline-flex items-center justify-center text-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DF4601] focus-visible:ring-offset-2"
                >
                  Buy Cleanout Operator Kit, Pro: $97
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal
            as="p"
            variant="fade"
            className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-4xl"
          >
            Pro delivers three files: the Core book, the Pro Add-On book, and the calculator spreadsheet. One-time payment. Files delivered through Square after checkout. If your files do not come through, call{" "}
            <a
              href="tel:+18654454065"
              className="font-semibold text-[#182848] underline underline-offset-2 hover:text-[#DF4601] transition-colors whitespace-nowrap"
            >
              (865) 445-4065
            </a>
            , Monday to Saturday, 8am to 7pm Eastern.
          </Reveal>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section
        id="cleanout-operator-kit-faq"
        data-section="cleanout-operator-kit-faq"
        className="py-16 sm:py-24 bg-white"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal as="div" variant="up" className="mb-8 sm:mb-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#182848] tracking-tight leading-tight">
              FAQ
            </h2>
          </Reveal>

          <div className="space-y-3">
            {CLEANOUT_KIT_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.id}
                  className="bg-slate-50 border border-slate-200 rounded-2xl shadow-sm overflow-hidden"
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
    </div>
  );
}
