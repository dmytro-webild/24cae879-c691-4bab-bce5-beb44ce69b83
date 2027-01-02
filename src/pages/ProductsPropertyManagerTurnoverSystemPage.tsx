import {
  Briefcase,
  Calculator,
  CalendarClock,
  Camera,
  ClipboardCheck,
  Clock,
  FileSpreadsheet,
  FileText,
  Repeat,
  ShieldAlert,
  Sparkles,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Media from "@/components/kit/Media";
import Reveal from "@/components/kit/Reveal";

const PRODUCT_IMAGE_URL =
  "https://storage.googleapis.com/webild/users/user_3NcMk3x4cDBM5qR3tZsgDoSC8mG/uploaded-1798848668449-d3i6z6f3.png";

interface SystemContentItem {
  id: string;
  title: string;
  description?: string;
  icon: LucideIcon;
}

const CORE_CONTENTS: SystemContentItem[] = [
  {
    id: "section-1",
    title: "Section 1: Win the Account",
    description: "a pitch pack for approaching property managers.",
    icon: Briefcase,
  },
  {
    id: "section-2",
    title: "Section 2: Price the Unit",
    description: "a worksheet to calculate pricing per unit.",
    icon: Calculator,
  },
  {
    id: "section-3",
    title: "Section 3: Run the Turn",
    description: "a 48-hour order of work to use when planning the job.",
    icon: Clock,
  },
  {
    id: "section-4",
    title: "Section 4: Prove It",
    description: "the 12-point photo proof protocol.",
    icon: Camera,
  },
  {
    id: "section-5",
    title: "Section 5: The Condition Report and Manager Sign-Off",
    description: "document the unit's condition and the manager's sign-off.",
    icon: ClipboardCheck,
  },
  {
    id: "section-6",
    title: "Section 6: Schedule It",
    description: "vacancy math and a scheduling worksheet.",
    icon: CalendarClock,
  },
  {
    id: "section-7",
    title: "Section 7: Keep the Account",
    description: "guidance on maintaining the manager relationship.",
    icon: Repeat,
  },
  {
    id: "section-8",
    title: "Section 8: When It Goes Sideways",
    description: "the callback and re-clean policy.",
    icon: ShieldAlert,
  },
  {
    id: "section-9",
    title: "Section 9: AI Prompt Mini Pack for Turnover Operators.",
    icon: Sparkles,
  },
  {
    id: "appendix",
    title: "Appendix: fill-in worksheets.",
    icon: FileSpreadsheet,
  },
];

export default function ProductsPropertyManagerTurnoverSystemPage() {
  return (
    <div className="bg-white text-[#182848] font-sans">
      {/* HERO SECTION */}
      <section
        id="property-manager-turnover-system-hero"
        data-section="property-manager-turnover-system-hero"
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
                Property Manager Turnover System. Price, plan and document each turn.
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
                  alt="Property Manager Turnover System cover"
                  className="w-full h-auto block"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* OVERVIEW SECTIONS */}
      <section
        id="property-manager-turnover-system-details"
        data-section="property-manager-turnover-system-details"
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
                A 31-page system for cleaning and cleanout companies that turn rental units for property managers, with a pitch pack, pricing worksheet, 48-hour order of work and photo proof protocol.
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
                Cleaning and cleanout owners who want to approach property managers for turnover work or put their existing manager accounts on a written process.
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
                Prepare a pitch, work out your price for the unit and plan the turn around the vacancy schedule. Document the job with the 12-point photo protocol, condition report and manager sign-off, so the manager has a clear record of the work.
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
