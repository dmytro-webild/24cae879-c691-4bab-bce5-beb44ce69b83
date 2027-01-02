import {
  BookOpen,
  Camera,
  ClipboardCheck,
  Compass,
  FileSpreadsheet,
  FileText,
  Images,
  LayoutGrid,
  Package,
  ShieldCheck,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Media from "@/components/kit/Media";
import Reveal from "@/components/kit/Reveal";

const PRODUCT_IMAGE_URL =
  "https://storage.googleapis.com/webild/users/user_3NcMk3x4cDBM5qR3tZsgDoSC8mG/uploaded-1798849555558-6fm20ahv.png";

interface SystemContentEntry {
  title: string;
  description: string;
}

interface SystemContentItem {
  id: string;
  entries: SystemContentEntry[];
  icon: LucideIcon;
}

const CORE_CONTENTS: SystemContentItem[] = [
  {
    id: "start-here",
    entries: [
      {
        title: "Start Here:",
        description: "the whole system on one page.",
      },
    ],
    icon: BookOpen,
  },
  {
    id: "section-1",
    entries: [
      {
        title: "Section 1: The Photo Capture Standard:",
        description:
          "how the empty room gets photographed so staging has something true to work from.",
      },
    ],
    icon: Camera,
  },
  {
    id: "section-2",
    entries: [
      {
        title: "Section 2: The Tool Buying Guide:",
        description:
          "how tool pricing works, what to check, and how to test a tool on your own photos before you pay for a year.",
      },
    ],
    icon: Compass,
  },
  {
    id: "section-3",
    entries: [
      {
        title: "Section 3: The Room by Room Staging Standard:",
        description: "the staging process for different rooms.",
      },
    ],
    icon: LayoutGrid,
  },
  {
    id: "section-4",
    entries: [
      {
        title: "Section 4: The Disclosure and Compliance Pack:",
        description: "wording to identify virtually staged images.",
      },
    ],
    icon: ShieldCheck,
  },
  {
    id: "section-5",
    entries: [
      {
        title: "Section 5: The Listing Pairing Pack:",
        description: "how to present real and staged photos together.",
      },
    ],
    icon: Images,
  },
  {
    id: "section-6",
    entries: [
      {
        title: "Section 6: The Vendor Bundle:",
        description: "turn the unit first, then stage it.",
      },
    ],
    icon: Package,
  },
  {
    id: "appendices",
    entries: [
      {
        title: "Appendix A:",
        description: "fill-in worksheets.",
      },
      {
        title: "Appendix B:",
        description:
          "sources, evidence, and the numbers this kit will not use.",
      },
    ],
    icon: FileSpreadsheet,
  },
];

export default function ProductsStageTheEmptyPage() {
  return (
    <div className="bg-white text-[#182848] font-sans">
      {/* HERO SECTION */}
      <section
        id="stage-the-empty-hero"
        data-section="stage-the-empty-hero"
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
                Stage the Empty: AI Virtual Staging System. Show the possibilities without hiding the real room.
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
                  alt="Stage the Empty: AI Virtual Staging System cover"
                  className="w-full h-auto block"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* OVERVIEW SECTIONS */}
      <section
        id="stage-the-empty-details"
        data-section="stage-the-empty-details"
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
                A 47-page system for photographing empty rooms, creating virtually staged images and pairing those images with the real listing photos and appropriate disclosure.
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
                Realtors and landlords with empty listings, and cleanout or turnover operators who want to learn how to stage the units they already work on.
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
                Learn how to photograph the empty room, choose a staging tool and approach each room. Then use the listing pairing and disclosure packs to show the staged image alongside the original so the viewer knows which photo is real.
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
                  <div className="space-y-3 min-w-0 flex-1">
                    {item.entries.map((entry, entryIdx) => (
                      <div
                        key={entry.title}
                        className={
                          entryIdx > 0
                            ? "space-y-1 pt-3 border-t border-slate-200"
                            : "space-y-1"
                        }
                      >
                        <h3 className="text-lg font-extrabold text-[#182848] leading-snug">
                          {entry.title}
                        </h3>
                        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                          {entry.description}
                        </p>
                      </div>
                    ))}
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
            <strong className="font-bold text-[#182848]">
              Two plain limits:
            </strong>{" "}
            this is a guide and worksheet system, not staging software. The disclosure pack is not legal advice; check the applicable listing, brokerage and local rules before using altered photos.
          </Reveal>
        </div>
      </section>
    </div>
  );
}
