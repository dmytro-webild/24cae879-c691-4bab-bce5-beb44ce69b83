import { useState } from "react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  Calculator,
  CalendarClock,
  Camera,
  ClipboardCheck,
  FileSpreadsheet,
  FileText,
  Handshake,
  ListChecks,
  Repeat,
  Sparkles,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Media from "@/components/kit/Media";
import Reveal from "@/components/kit/Reveal";

const PRODUCT_IMAGE_URL =
  "https://storage.googleapis.com/webild/users/user_3NcMk3x4cDBM5qR3tZsgDoSC8mG/uploaded-1798849105432-uztvf1bf.png";
const CORE_CHECKOUT_URL = "https://square.link/u/0IelcKlu";
const PRO_CHECKOUT_URL = "https://square.link/u/IdSsklk6";

interface SystemContentItem {
  id: string;
  title: string;
  description?: string;
  icon: LucideIcon;
}

const CORE_CONTENTS: SystemContentItem[] = [
  {
    id: "section-1",
    title: "Section 1: Win the Host",
    description: "guidance for approaching hosts about turnover cleaning.",
    icon: Handshake,
  },
  {
    id: "section-2",
    title: "Section 2: Price the Flip",
    description: "work out what to charge for a turnover.",
    icon: Calculator,
  },
  {
    id: "section-3",
    title: "Section 3: The Reliability Contract Pack",
    description: "documents for putting the arrangement in writing.",
    icon: FileText,
  },
  {
    id: "section-4",
    title: "Section 4: Flip Day Dispatch System",
    description: "organize the crew for changeover day.",
    icon: CalendarClock,
  },
  {
    id: "section-5",
    title: "Section 5: Linen and Restock System",
    description: "par levels and the restock list for each property.",
    icon: ListChecks,
  },
  {
    id: "section-6",
    title: "Section 6: Photo Proof Protocol",
    description: "a routine for documenting the work in photos.",
    icon: Camera,
  },
  {
    id: "section-7",
    title: "Section 7: Retention and Growth",
    description: "guidance on keeping host accounts and growing your roster.",
    icon: Repeat,
  },
  {
    id: "section-8",
    title: "Section 8: AI Prompt Mini Pack",
    description:
      "3 prompts for quotes and follow-ups, flip-day dispatch plans and monthly host scorecards.",
    icon: Sparkles,
  },
  {
    id: "appendix",
    title: "Appendix: fill-in worksheets.",
    icon: FileSpreadsheet,
  },
];

interface StrFaqItem {
  id: string;
  question: string;
  answer: ReactNode;
}

const STR_FAQS: StrFaqItem[] = [
  {
    id: "two-hosts-pro-or-core",
    question: "I have two hosts. Pro or Core?",
    answer:
      "Core. The Pro add-on is written for operators with five or more hosts.",
  },
  {
    id: "long-term-rental-turns",
    question: "Does it work for long-term rental turns?",
    answer: (
      <>
        For rental units between tenants, look at the{" "}
        <Link
          to="/products/property-manager-turnover-system"
          className="font-semibold text-[#182848] underline underline-offset-2 hover:text-[#DF4601] transition-colors"
        >
          Property Manager Turnover System
        </Link>
        . This kit focuses on turnovers between guest stays, including linens, restocking and host communication.
      </>
    ),
  },
];

export default function ProductsStrTurnoverClientSystemPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="bg-white text-[#182848] font-sans">
      {/* HERO SECTION */}
      <section
        id="str-turnover-client-system-hero"
        data-section="str-turnover-client-system-hero"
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
                STR Turnover Client System. A written process for changeover day.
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
                  alt="STR Turnover Client System cover"
                  className="w-full h-auto block"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* OVERVIEW SECTIONS */}
      <section
        id="str-turnover-client-system-details"
        data-section="str-turnover-client-system-details"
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
                Short-term rental (STR) turnovers, put in writing. This 26-page PDF covers pitching a host, pricing the flip, dispatch, linens, restocking and photo proof.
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
                Cleaning companies that work with short-stay hosts or want to start taking rental turnovers and need a way to price and organize them.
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
                Use the pitch and pricing sections to approach a host, the contract pack to put the terms in writing and the dispatch system to plan changeover day. Follow the linen, restock and photo proof procedures so your team has a routine for each flip.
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

          <Reveal
            as="p"
            variant="fade"
            delay={0.1}
            className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm sm:text-base text-slate-700 leading-relaxed"
          >
            The contract pack is a business resource, not legal advice. Have your own qualified adviser review it.
          </Reveal>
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
                  The eight sections and worksheets above, including host outreach, pricing, the contract pack and flip-day routines. If you work with one to four hosts, start with Core.
                </p>
              </div>

              <div className="pt-2">
                <a
                  href={CORE_CHECKOUT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[52px] bg-[#182848] hover:bg-[#101c34] text-white py-3.5 px-6 rounded-xl font-bold text-base sm:text-lg shadow-sm inline-flex items-center justify-center text-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#182848] focus-visible:ring-offset-2"
                >
                  Buy STR Turnover Client System, Core: $47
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
              <div className="space-y-5">
                <div className="pb-5 border-b border-slate-200">
                  <h3 className="text-3xl sm:text-4xl font-extrabold text-[#182848] tabular-nums leading-tight">
                    Pro: $87
                  </h3>
                </div>
                <p className="text-base text-slate-700 leading-relaxed">
                  Everything in Core, plus The Portfolio Host Pack, a second 26-page book for five or more hosts: the multi-host portfolio sheet, adder pricing schedule, first 30 days of host onboarding, guest damage claim pack, cleaner training path, seasonal readiness audit and extended host message pack. Choose Pro when you need to coordinate several hosts and keep account details, extra charges and cleaner training organized.
                </p>
              </div>

              <div className="pt-2">
                <a
                  href={PRO_CHECKOUT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[52px] bg-[#DF4601] hover:bg-[#c33d01] text-white py-3.5 px-6 rounded-xl font-bold text-base sm:text-lg shadow-sm inline-flex items-center justify-center text-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DF4601] focus-visible:ring-offset-2"
                >
                  Buy STR Turnover Client System, Pro: $87
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal
            as="p"
            variant="fade"
            className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-4xl"
          >
            Pro delivers two files: the Core book and The Portfolio Host Pack. One-time payment. PDF files delivered through Square after checkout. If your files do not come through, call{" "}
            <a
              href="tel:+18654454065"
              className="font-semibold text-[#182848] underline underline-offset-2 hover:text-[#DF4601] transition-colors whitespace-nowrap"
            >
              (865) 445-4065
            </a>
            , Monday to Saturday, 8am to 7pm Eastern. Note on the guest damage claim pack: it is for organizing records to support a claim, not legal or insurance advice.
          </Reveal>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section
        id="str-turnover-client-system-faq"
        data-section="str-turnover-client-system-faq"
        className="py-16 sm:py-24 bg-white"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal as="div" variant="up" className="mb-8 sm:mb-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#182848] tracking-tight leading-tight">
              FAQ
            </h2>
          </Reveal>

          <div className="space-y-3">
            {STR_FAQS.map((faq, idx) => {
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
