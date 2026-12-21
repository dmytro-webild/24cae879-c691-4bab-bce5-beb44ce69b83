import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { HelpCircle, ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    question: "What's in the Stack?",
    answer:
      "A website, a complete Google Business Profile, and a Google Ads account built and launched together.",
  },
  {
    question: "Do I own it?",
    answer: "Yes. Domain, website, profile and ad account are in your name.",
  },
  {
    question: "What does unlimited revisions mean?",
    answer:
      "Unlimited changes before launch to what we agreed in your scope: pages, copy, photos, profile details, ad headlines and targeting. New pages, a different brand, online stores and post-launch work are quoted separately.",
  },
  {
    question: "Is ad spend included?",
    answer: "No. You set your ad budget and pay Google directly.",
  },
  {
    question: "What happens after launch?",
    answer: "You can run it yourself, or add Stack Care at $300/mo.",
  },
  {
    question: "What about your other services, and AI?",
    answer: "They're priced around your business. Call and we'll walk through it.",
  },
  {
    question: "Where are you?",
    answer: "Baltimore, Maryland. We work with businesses nationwide.",
  },
  {
    question: "When can I reach you?",
    answer:
      "Monday to Saturday, 8am to 7pm Eastern. Cory answers (865) 445-4065 himself.",
  },
  {
    question: "How long does a Stack take?",
    answer: "About 14 days from your start payment to launch.",
  },
];

export default function FaqAccordionSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      data-webild-section="FAQAccordionSection"
      className="scroll-mt-24 sm:scroll-mt-28 py-16 sm:py-24 lg:py-28 bg-[#f8fafc] border-t border-b border-slate-200 text-slate-900 overflow-hidden relative"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 text-[#182848] text-xs font-bold uppercase tracking-wider border border-slate-200">
            <HelpCircle className="w-3.5 h-3.5 text-[#DF4601]" />
            Frequently Asked Questions
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#182848] tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Everything you need to know about getting your business set up with the Stack.
          </p>
        </div>

        {/* Accordion Container */}
        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-2xl shadow-xs transition-all duration-200 overflow-hidden hover:border-slate-300"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(idx)}
                  className="w-full text-left px-6 py-5 sm:px-7 sm:py-6 flex items-center justify-between gap-4 font-bold text-base sm:text-lg text-[#182848] group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DF4601]"
                  aria-expanded={isOpen}
                >
                  <span className="flex items-center gap-3">
                    <span className="text-xs font-mono font-extrabold text-[#DF4601] bg-orange-50 border border-orange-200 px-2.5 py-1 rounded-md">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="group-hover:text-[#DF4601] transition-colors">
                      {faq.question}
                    </span>
                  </span>
                  <div
                    className={`p-2 rounded-full bg-slate-100 group-hover:bg-orange-50 group-hover:text-[#DF4601] transition-colors ${
                      isOpen ? "bg-orange-100 text-[#DF4601]" : "text-slate-500"
                    }`}
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-300 ease-out ${
                        isOpen ? "rotate-180" : "rotate-0"
                      }`}
                    />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25, ease: [0.04, 0.62, 0.23, 0.98] }}
                    >
                      <div className="px-6 pb-6 sm:px-7 sm:pb-7 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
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
  );
}
