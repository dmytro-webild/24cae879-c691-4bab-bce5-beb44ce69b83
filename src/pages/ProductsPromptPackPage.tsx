import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  CheckCircle2,
  ClipboardCheck,
  Compass,
  CreditCard,
  FileText,
  HeartHandshake,
  Info,
  MessageSquare,
  Share2,
  ShieldCheck,
  SlidersHorizontal,
  Star,
  Users,
  Wand2,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Media from "@/components/kit/Media";
import Reveal from "@/components/kit/Reveal";

const PRODUCT_IMAGE_URL =
  "https://storage.googleapis.com/webild/users/user_3NcMk3x4cDBM5qR3tZsgDoSC8mG/uploaded-1798872255573-5a6xpkyk.png";
const CHECKOUT_URL = "https://square.link/u/FMBSxhEk";

interface PackContentItem {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  highlight?: boolean;
}

const PACK_CONTENTS: PackContentItem[] = [
  {
    id: "start-here",
    title: "Start Here: Make These Prompts Yours",
    description:
      "one setup page that walks you through putting your business name, city, and terms into the pack before you use it.",
    icon: Compass,
    highlight: true,
  },
  {
    id: "section-0",
    title: "Section 0: Set up once",
    description:
      "two setup prompts you run once, then save and paste into each new chat.",
    icon: SlidersHorizontal,
  },
  {
    id: "section-1",
    title: "Section 1: Estimates and quotes",
    description:
      "quote replies and explanations built from job photos and walkthrough notes.",
    icon: FileText,
  },
  {
    id: "section-2",
    title: "Section 2: Deposits, payments and job day",
    description:
      "deposit requests, payment terms messages, day-of and arrival messages.",
    icon: CreditCard,
  },
  {
    id: "section-3",
    title: "Section 3: Lead follow-up",
    description:
      "replies to missed calls, comments and website forms, plus follow-ups for quiet leads and past customers.",
    icon: MessageSquare,
  },
  {
    id: "section-4",
    title: "Section 4: Sensitive jobs",
    description:
      "careful wording for hoarding, estate, eviction, urgent turnover and customer complaint situations.",
    icon: HeartHandshake,
  },
  {
    id: "section-5",
    title: "Section 5: Reviews and reputation",
    description:
      "review asks after a finished job and calm replies to hard reviews.",
    icon: Star,
  },
  {
    id: "section-6",
    title: "Section 6: Hiring and crew",
    description:
      "a cleaner hiring post, a first-day text for new hires, no-show and delay messages, and crew briefs.",
    icon: Users,
  },
  {
    id: "section-7",
    title: "Section 7: Social posts",
    description:
      "before and after, what a cleanout includes, same-day availability, partner, how-to, and service posts.",
    icon: Share2,
  },
  {
    id: "quick-editing-commands",
    title: "Quick Editing Commands",
    description:
      "six editing commands for adjusting the wording and tone of AI responses.",
    icon: Wand2,
    highlight: true,
  },
];

interface PromptPackFaqItem {
  id: string;
  question: string;
  answer: string;
}

const PROMPT_PACK_FAQS: PromptPackFaqItem[] = [
  {
    id: "paid-ai-account",
    question: "Do I need a paid AI account?",
    answer:
      "The PDF is a collection of text prompts, not an AI subscription. Use an AI tool that accepts text prompts and check the features and limits of your account.",
  },
  {
    id: "sound-like-robot",
    question: "Will it sound like a robot wrote my messages?",
    answer:
      "An AI response is a first draft, not your final message. Use the Quick Editing Commands to adjust the wording, add your own details and read it before you send it.",
  },
  {
    id: "office-manager",
    question: "Can my office manager use it too?",
    answer:
      "The pack is a PDF. It can be a reference when your office manager drafts quotes, follow-ups and other business messages.",
  },
];

export default function ProductsPromptPackPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="bg-white text-[#182848] font-sans">
      {/* HERO SECTION */}
      <section
        id="prompt-pack-hero"
        data-section="prompt-pack-hero"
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
                Real-Job AI Prompts for Cleaning &amp; Cleanout Businesses. Start with a draft, not a blank screen.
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
                  alt="Real-Job AI Prompts for Cleaning & Cleanout Businesses PDF cover"
                  className="w-full h-auto block"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* OVERVIEW SECTIONS */}
      <section
        id="prompt-pack-details"
        data-section="prompt-pack-details"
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
                A 120-page PDF with 57 fill-in AI prompts for the everyday writing that comes with cleaning and cleanout work.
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
                Cleaning and cleanout owners and the people who help them answer inquiries, talk with families, communicate with crews and keep up with messages.
              </p>
            </Reveal>

            <Reveal
              as="article"
              id="what-it-does-for-you"
              data-section="what-it-does-for-you"
              variant="up"
              delay={0.1}
              className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col gap-4"
            >
              <div className="flex items-center gap-3 pb-3 border-b border-slate-200">
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-[#182848] flex items-center justify-center shrink-0">
                  <ClipboardCheck className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#182848] tracking-tight">
                  What it does for you
                </h2>
              </div>
              <p className="text-base text-slate-700 leading-relaxed">
                Use the prompts when you need to write an estimate, explain payment terms, follow up on a lead or talk about a sensitive job. There are also sections for reviews, hiring, crew communication and social posts. Job details sit in brackets. HCOB&apos;s name, city, and payment terms appear inside as the worked example, and the Start Here page shows you what to swap for your own.
              </p>
            </Reveal>

            <Reveal
              as="article"
              id="what-it-is-not"
              data-section="what-it-is-not"
              variant="up"
              delay={0.15}
              className="lg:col-span-5 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col gap-4"
            >
              <div className="flex items-center gap-3 pb-3 border-b border-slate-200">
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-[#182848] flex items-center justify-center shrink-0">
                  <Info className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#182848] tracking-tight">
                  What it is not
                </h2>
              </div>
              <p className="text-base text-slate-700 leading-relaxed">
                This is a pack of prompts. It is not a scheduler, posting service or software setup. You put a prompt and your job details into an AI tool, check the result and decide what to send.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* EXACTLY WHAT IS INSIDE SECTION */}
      <section
        id="whats-inside"
        data-section="whats-inside"
        className="py-16 sm:py-24 bg-white border-b border-slate-200"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal as="div" variant="up" className="mb-10 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#182848] tracking-tight leading-tight">
              Exactly what is inside (57 prompts, 8 sections)
            </h2>
          </Reveal>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {PACK_CONTENTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal
                  as="li"
                  key={item.id}
                  variant="up"
                  delay={Math.min(idx * 0.03, 0.2)}
                  className={`rounded-2xl p-5 sm:p-6 border shadow-sm flex items-start gap-4 ${
                    item.highlight
                      ? "bg-orange-50/40 border-orange-200"
                      : "bg-slate-50 border-slate-200"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                      item.highlight
                        ? "bg-orange-100 text-[#DF4601]"
                        : "bg-white border border-slate-200 text-[#182848]"
                    }`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-1 min-w-0">
                    <h3 className="text-lg font-extrabold text-[#182848] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      {/* BUY PANEL SECTION */}
      <section
        id="buy-prompt-pack"
        data-section="buy-prompt-pack"
        className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal
            variant="up"
            className="bg-white rounded-2xl p-6 sm:p-10 border-2 border-[#182848] shadow-sm space-y-6"
          >
            <div className="space-y-2 pb-6 border-b border-slate-200">
              <p className="text-4xl sm:text-5xl font-extrabold text-[#182848] tabular-nums leading-none">
                $27
              </p>
              <p className="text-base sm:text-lg font-medium text-[#182848] leading-relaxed">
                Founding price $27 through Monday, January 4, 2027, 11:59pm Eastern. After that the same pack is $37.
              </p>
            </div>

            <div className="space-y-4">
              <a
                href={CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[52px] bg-[#DF4601] hover:bg-[#c33d01] text-white py-3.5 px-8 rounded-xl font-bold text-base sm:text-lg shadow-sm inline-flex items-center justify-center text-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DF4601] focus-visible:ring-offset-2"
              >
                Buy the Prompt Pack: $27
              </a>

              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                One-time payment. PDF delivered through Square after checkout. The PDF is the same at both prices. The listing review and free updates are for founding buyers only. If your file does not come through, call{" "}
                <a
                  href="tel:+18654454065"
                  className="font-semibold text-[#182848] underline underline-offset-2 hover:text-[#DF4601] transition-colors whitespace-nowrap"
                >
                  (865) 445-4065
                </a>
                , Monday to Saturday, 8am to 7pm Eastern.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* OUR WORD SECTION */}
      <section
        id="our-word"
        data-section="our-word"
        className="py-16 sm:py-24 bg-white border-b border-slate-200"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal
            variant="up"
            className="bg-slate-50 rounded-2xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6"
          >
            <div className="flex items-center gap-3 pb-4 border-b border-slate-200">
              <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 text-[#182848] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#182848] tracking-tight leading-tight">
                Our word, based on page 120 of the pack
              </h2>
            </div>

            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle2
                  className="w-5 h-5 text-[#DF4601] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                  If the pack is not for you, email us within 7 days of purchase and we will make it right:{" "}
                  <a
                    href="mailto:cory@digisuite2027.com"
                    className="font-semibold text-[#182848] underline underline-offset-2 hover:text-[#DF4601] transition-colors break-all sm:break-normal"
                  >
                    cory@digisuite2027.com
                  </a>
                  .
                </p>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2
                  className="w-5 h-5 text-[#DF4601] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                  Founding buyers, everyone who buys at the $27 founding price, also get a free 15-minute Google listing review and free updates to the pack. To book your review, call (865) 445-4065, Monday to Saturday, 8am to 7pm Eastern.
                </p>
              </li>
            </ul>
          </Reveal>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section
        id="prompt-pack-faq"
        data-section="prompt-pack-faq"
        className="py-16 sm:py-24 bg-slate-50"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal as="div" variant="up" className="mb-8 sm:mb-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#182848] tracking-tight leading-tight">
              FAQ
            </h2>
          </Reveal>

          <div className="space-y-3">
            {PROMPT_PACK_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.id}
                  className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden"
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
