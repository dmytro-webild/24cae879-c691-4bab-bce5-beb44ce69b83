import {
  AlertCircle,
  ClipboardCheck,
  FileText,
  Users,
} from "lucide-react";
import Media from "@/components/kit/Media";
import Reveal from "@/components/kit/Reveal";

const COVER_IMAGE_URL =
  "https://storage.googleapis.com/webild/users/user_3NcMk3x4cDBM5qR3tZsgDoSC8mG/uploaded-1798850557992-ucbxj6xx.png";
const CHECKOUT_URL = "https://square.link/u/yU31ihJz";

interface HowToItem {
  number: number;
  title: string;
}

const FIVE_HOW_TOS: HowToItem[] = [
  {
    number: 1,
    title: "Claim or Create Your Profile and Pick the Category Customers Search",
  },
  {
    number: 2,
    title: "Fill Every Field Customers See",
  },
  {
    number: 3,
    title: "Pass Verification Without Delays",
  },
  {
    number: 4,
    title: "Add Real Photos the Right Way and Build the Weekly Habit",
  },
  {
    number: 5,
    title: "Read the Monthly Numbers and Fix One Thing First.",
  },
];

export default function ProductsGuidesGoogleBusinessProfilePage() {
  return (
    <div className="bg-white text-[#182848] font-sans">
      {/* TITLE & COVER HERO */}
      <section
        id="google-business-profile-hero"
        data-section="google-business-profile-hero"
        className="bg-[#182848] text-white py-14 sm:py-20 lg:py-24 border-b border-[#182848]"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 text-left">
              <Reveal
                as="h1"
                variant="up"
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight"
              >
                Google Business Profile That Actually Gets Calls
              </Reveal>
            </div>

            <Reveal
              variant="fade"
              delay={0.1}
              className="lg:col-span-5 flex justify-center lg:justify-end"
            >
              <div className="w-full max-w-[300px] sm:max-w-[340px] bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden">
                <Media
                  src={COVER_IMAGE_URL}
                  alt="Google Business Profile That Actually Gets Calls guide cover"
                  className="w-full h-auto block"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* OVERVIEW & LIMIT NOTE */}
      <section
        id="google-business-profile-details"
        data-section="google-business-profile-details"
        className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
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
                Five how-tos for your Google Business Profile: claim or create it, complete the listing and keep it current with a weekly routine.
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
                Local business owners whose profile is unclaimed, incomplete or out of date, and owners who have never looked at their profile&apos;s monthly numbers.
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
                Choose your category, fill in the fields customers see, work through verification, add real photos and set a weekly update routine. Then learn how to read the monthly numbers and decide what to fix first.
              </p>
            </Reveal>
          </div>

          <Reveal
            as="div"
            id="limit-note"
            data-section="limit-note"
            variant="up"
            delay={0.12}
            className="rounded-2xl border border-slate-200 bg-white px-6 py-5 sm:px-8 sm:py-6 shadow-sm flex items-start gap-4"
          >
            <div className="w-10 h-10 rounded-xl bg-slate-100 text-[#182848] flex items-center justify-center shrink-0 mt-0.5">
              <AlertCircle className="w-5 h-5" aria-hidden="true" />
            </div>
            <p className="text-base text-slate-700 leading-relaxed max-w-4xl">
              <strong className="font-bold text-[#182848]">A limit, from the guide itself:</strong> A completed profile does not mean you will receive calls or move up in search. This guide teaches the parts of your profile you can work on yourself.
            </p>
          </Reveal>
        </div>
      </section>

      {/* THE FIVE HOW-TOS */}
      <section
        id="five-how-tos"
        data-section="five-how-tos"
        className="py-16 sm:py-24 bg-white border-b border-slate-200"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal as="div" variant="up" className="mb-10 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#182848] tracking-tight leading-tight">
              The five how-tos
            </h2>
          </Reveal>

          <ol className="space-y-4">
            {FIVE_HOW_TOS.map((item, idx) => (
              <Reveal
                as="li"
                key={item.number}
                variant="up"
                delay={Math.min(idx * 0.04, 0.2)}
                className="rounded-2xl p-5 sm:p-6 border border-slate-200 bg-slate-50 shadow-sm flex items-center gap-4 sm:gap-5"
              >
                <span
                  aria-hidden="true"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#182848] text-white font-extrabold text-base sm:text-lg tabular-nums flex items-center justify-center shrink-0"
                >
                  {item.number}
                </span>
                <span className="text-base sm:text-lg font-bold text-[#182848] leading-snug">
                  {item.title}
                </span>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* BUY PANEL */}
      <section
        id="buy-panel"
        data-section="buy-panel"
        className="py-16 sm:py-24 bg-slate-50"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal
            as="div"
            variant="up"
            className="bg-white rounded-2xl p-6 sm:p-10 border-2 border-[#182848] shadow-sm space-y-6"
          >
            <p className="text-base sm:text-lg font-semibold text-[#182848] leading-relaxed text-center">
              Google Business Profile That Actually Gets Calls · $7.99 · one-time payment · PDF, 28 pages · delivered through Square after checkout.
            </p>

            <div>
              <a
                href={CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[54px] bg-[#DF4601] hover:bg-[#c33d01] text-white py-3.5 px-6 rounded-xl font-bold text-base sm:text-lg shadow-sm inline-flex items-center justify-center text-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DF4601] focus-visible:ring-offset-2"
              >
                Buy Google Business Profile That Actually Gets Calls: $7.99
              </a>
            </div>

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed text-center">
              If your file does not come through, call{" "}
              <a
                href="tel:+18654454065"
                className="font-semibold text-[#182848] underline underline-offset-2 hover:text-[#DF4601] transition-colors whitespace-nowrap"
              >
                (865) 445-4065
              </a>
              , Monday to Saturday, 8am to 7pm Eastern.
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
