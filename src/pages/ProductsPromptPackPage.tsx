import { ClipboardCheck, FileText, Info, Users } from "lucide-react";
import Media from "@/components/kit/Media";
import Reveal from "@/components/kit/Reveal";

const PRODUCT_IMAGE_URL =
  "https://storage.googleapis.com/webild/users/user_3NcMk3x4cDBM5qR3tZsgDoSC8mG/uploaded-1798847259589-e577l1cg.png";
const CHECKOUT_URL = "https://square.link/u/FMBSxhEk";

export default function ProductsPromptPackPage() {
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
                A 120-page PDF with 57 ready-to-paste AI prompts for the everyday writing that comes with cleaning and cleanout work.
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
                Start with a draft instead of a blank screen when you need to write an estimate, explain payment terms, follow up on a lead or talk about a sensitive job. There are also sections for reviews, hiring, crew communication and social posts. Job details sit in brackets. HCOB&apos;s name, city, and payment terms appear inside as the worked example, and the Start Here page shows you what to swap for your own.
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

      {/* BUY PANEL SECTION */}
      <section
        id="buy-prompt-pack"
        data-section="buy-prompt-pack"
        className="py-16 sm:py-24 bg-white"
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
                One-time payment. PDF delivered through Square after checkout. The pack is the same at both prices. If your file does not come through, call{" "}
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
    </div>
  );
}
