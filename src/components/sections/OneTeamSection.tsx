import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView, useReducedMotion } from "motion/react";
import {
  Share2,
  PhoneCall,
  Search,
  Code,
  Bot,
  UserCheck,
  ChevronRight,
  Sparkles,
  Phone,
  MapPin,
  Calendar,
  Volume2,
  AlertCircle,
  CheckSquare,
  Star,
  Check,
  Zap,
} from "lucide-react";

interface ServiceCard {
  id: string;
  title: string;
  tagline: string;
  desc: string;
  href: string;
  icon: typeof Share2;
}

const CORE_SERVICES: ServiceCard[] = [
  {
    id: "social",
    title: "Social Media Marketing",
    tagline: "Stay Seen. Stay Remembered.",
    desc: "Daily custom content, direct engagement, and modern campaign management that builds brand authority on platforms where your customers hang out.",
    href: "/social-media-marketing",
    icon: Share2,
  },
  {
    id: "cold-calling",
    title: "Cold Calling",
    tagline: "Start More Conversations.",
    desc: "Professional, scripted outbound calling representatives securing targeted B2B meetings and warm sales appointments for your pipeline.",
    href: "/cold-calling",
    icon: PhoneCall,
  },
  {
    id: "seo",
    title: "SEO",
    tagline: "Be Found When It Matters.",
    desc: "Search engine optimization engineered for high commercial intent keywords, local map rankings, and organic web traffic.",
    href: "/seo",
    icon: Search,
  },
  {
    id: "web-dev",
    title: "Website Development",
    tagline: "Look as Good Online as You Are at Your Job.",
    desc: "High-speed 2027 custom websites built phone-first with high conversion architecture, zero fluff, and instant page loads.",
    href: "/website-development",
    icon: Code,
  },
  {
    id: "ai",
    title: "AI Implementation",
    tagline: "Less Repeating. More Running Your Business.",
    desc: "Automated customer response workflows, intelligent lead triage, and smart 24/7 appointment schedulers built into your site.",
    href: "/ai-implementation",
    icon: Bot,
  },
  {
    id: "virtual-pros",
    title: "Virtual Professionals",
    tagline: "Get Help. Get Your Time Back.",
    desc: "Dedicated administrative, sales, and operational virtual assistants trained to handle customer inquiries and streamline day-to-day work.",
    href: "/virtual-professionals",
    icon: UserCheck,
  },
];

interface SupportingService {
  name: string;
  href: string;
  category: "Get found" | "Get calls and sales" | "Get organized";
}

const SUPPORTING_SERVICES: SupportingService[] = [
  { name: "Google Business Profile Management", href: "/google-business-profile-management", category: "Get found" },
  { name: "Google Ads", href: "/google-ads-management", category: "Get found" },
  { name: "Facebook and Instagram Ads", href: "/facebook-and-instagram-ads", category: "Get calls and sales" },
  { name: "Email Marketing", href: "/email-marketing", category: "Get calls and sales" },
  { name: "Text Message Marketing", href: "/text-message-marketing", category: "Get calls and sales" },
  { name: "Blog and Content Writing", href: "/blog-and-content-writing", category: "Get found" },
  { name: "Video Content", href: "/contact", category: "Get found" },
  { name: "Online Stores", href: "/online-stores", category: "Get calls and sales" },
  { name: "Landing Pages and Funnels", href: "/landing-pages-and-funnels", category: "Get calls and sales" },
  { name: "Logo and Branding", href: "/logo-and-branding", category: "Get organized" },
  { name: "Review Management", href: "/review-management", category: "Get found" },
  { name: "Follow Up Systems", href: "/contact", category: "Get organized" },
  { name: "Booking and CRM Setup", href: "/booking-and-crm-setup", category: "Get organized" },
  { name: "Website Care and Updates", href: "/contact", category: "Get organized" },
  { name: "Monthly Management and Reports", href: "/contact", category: "Get organized" },
];

type FilterType = "Get found" | "Get calls and sales" | "Get organized" | null;

// Individual Card Component with 2 to 4 second looping animation
function ServiceCardItem({ card }: { card: ServiceCard }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { margin: "-10% 0px -10% 0px" });
  const [isHovered, setIsHovered] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const isActive = (isInView || isHovered) && !shouldReduceMotion;

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="bg-white rounded-2xl border border-slate-200/90 p-7 sm:p-8 shadow-sm hover:shadow-xl transition-all duration-300 hover:border-[#DF4601] flex flex-col justify-between group relative overflow-hidden"
    >
      {/* Top Graphic Stage / Animation Container */}
      <div className="w-full h-44 bg-slate-50 rounded-xl border border-slate-100 mb-6 relative overflow-hidden flex items-center justify-center p-4">
        {/* Subtle grid pattern background */}
        <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:12px_12px] opacity-60" />

        {/* Card 1: Social Media Marketing - Three post cards fan out from a phone */}
        {card.id === "social" && (
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Phone Base */}
            <div className="w-20 h-36 bg-[#182848] rounded-2xl border-2 border-slate-700 shadow-lg relative z-20 flex flex-col items-center pt-2 px-1">
              {/* Notch */}
              <div className="w-6 h-1 bg-slate-800 rounded-full mb-1.5" />
              {/* Screen */}
              <div className="w-full h-28 bg-slate-900 rounded-xl p-1.5 flex flex-col items-center justify-center relative overflow-hidden">
                <Share2 className="w-6 h-6 text-[#DF4601] mb-1" />
                <div className="w-10 h-1 bg-slate-700 rounded mb-1" />
                <div className="w-7 h-1 bg-slate-800 rounded" />
              </div>
            </div>

            {/* Fanning Card 1 (Left) */}
            <motion.div
              animate={
                isActive
                  ? { x: -44, y: -8, rotate: -18, scale: 0.9, opacity: 1 }
                  : { x: 0, y: 0, rotate: 0, scale: 0.8, opacity: 0.7 }
              }
              transition={{
                duration: 1.2,
                repeat: isActive ? Infinity : 0,
                repeatType: "reverse",
                repeatDelay: 0.6,
                ease: "easeInOut",
              }}
              className="absolute z-10 w-24 h-28 bg-white border border-slate-200 rounded-xl p-2 shadow-md flex flex-col justify-between"
            >
              <div className="flex items-center gap-1.5">
                <div className="w-4 h-4 rounded-full bg-orange-500" />
                <div className="w-10 h-1 bg-slate-200 rounded" />
              </div>
              <div className="w-full h-12 bg-orange-50 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-[#DF4601]" />
              </div>
              <div className="flex justify-between items-center text-[10px] text-slate-400">
                <span>❤️ 2.4k</span>
                <span>💬 180</span>
              </div>
            </motion.div>

            {/* Fanning Card 2 (Center Top) */}
            <motion.div
              animate={
                isActive
                  ? { x: 0, y: -28, rotate: 0, scale: 0.95, opacity: 1 }
                  : { x: 0, y: 0, rotate: 0, scale: 0.8, opacity: 0.7 }
              }
              transition={{
                duration: 1.2,
                repeat: isActive ? Infinity : 0,
                repeatType: "reverse",
                repeatDelay: 0.6,
                ease: "easeInOut",
                delay: 0.15,
              }}
              className="absolute z-15 w-24 h-28 bg-[#182848] text-white border border-slate-700 rounded-xl p-2 shadow-lg flex flex-col justify-between"
            >
              <div className="flex items-center gap-1.5">
                <div className="w-4 h-4 rounded-full bg-[#DF4601]" />
                <div className="w-10 h-1 bg-slate-600 rounded" />
              </div>
              <div className="w-full h-12 bg-slate-800 rounded-lg flex items-center justify-center">
                <span className="text-[10px] font-bold text-orange-400">2027 Stack</span>
              </div>
              <div className="flex justify-between items-center text-[9px] text-slate-300">
                <span>🔥 Trending</span>
              </div>
            </motion.div>

            {/* Fanning Card 3 (Right) */}
            <motion.div
              animate={
                isActive
                  ? { x: 44, y: -8, rotate: 18, scale: 0.9, opacity: 1 }
                  : { x: 0, y: 0, rotate: 0, scale: 0.8, opacity: 0.7 }
              }
              transition={{
                duration: 1.2,
                repeat: isActive ? Infinity : 0,
                repeatType: "reverse",
                repeatDelay: 0.6,
                ease: "easeInOut",
                delay: 0.3,
              }}
              className="absolute z-10 w-24 h-28 bg-white border border-slate-200 rounded-xl p-2 shadow-md flex flex-col justify-between"
            >
              <div className="flex items-center gap-1.5">
                <div className="w-4 h-4 rounded-full bg-slate-800" />
                <div className="w-10 h-1 bg-slate-200 rounded" />
              </div>
              <div className="w-full h-12 bg-slate-100 rounded-lg flex items-center justify-center">
                <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
              </div>
              <div className="flex justify-between items-center text-[10px] text-slate-400">
                <span>⭐ 5.0</span>
                <span>🚀 Live</span>
              </div>
            </motion.div>
          </div>
        )}

        {/* Card 2: Cold Calling - A phone rings, a waveform pulses, a calendar slot fills orange */}
        {card.id === "cold-calling" && (
          <div className="relative w-full h-full flex items-center justify-around px-4">
            {/* Phone Rings */}
            <div className="flex flex-col items-center">
              <motion.div
                animate={
                  isActive
                    ? { rotate: [0, -12, 12, -8, 8, 0], scale: [1, 1.1, 1] }
                    : { rotate: 0, scale: 1 }
                }
                transition={{
                  duration: 0.8,
                  repeat: isActive ? Infinity : 0,
                  repeatDelay: 1.6,
                }}
                className="w-12 h-12 rounded-xl bg-[#182848] text-white flex items-center justify-center shadow-md relative"
              >
                <PhoneCall className="w-6 h-6 text-[#DF4601]" />
                {isActive && (
                  <motion.div
                    animate={{ scale: [1, 1.6], opacity: [0.8, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="absolute inset-0 rounded-xl border-2 border-[#DF4601]"
                  />
                )}
              </motion.div>
              <span className="text-[10px] font-bold text-slate-500 mt-1">Outbound</span>
            </div>

            {/* Waveform Pulses */}
            <div className="flex items-center gap-1 bg-white px-3 py-2 rounded-xl border border-slate-200 shadow-sm">
              <Volume2 className="w-4 h-4 text-[#DF4601] mr-1" />
              {[12, 28, 16, 32, 20].map((h, i) => (
                <motion.div
                  key={i}
                  animate={
                    isActive
                      ? { height: [8, h, 10] }
                      : { height: 12 }
                  }
                  transition={{
                    duration: 0.6,
                    repeat: isActive ? Infinity : 0,
                    repeatType: "reverse",
                    delay: i * 0.1,
                  }}
                  className="w-1.5 bg-[#DF4601] rounded-full"
                  style={{ height: 12 }}
                />
              ))}
            </div>

            {/* Calendar Slot Fills Orange */}
            <div className="w-24 bg-white border border-slate-200 rounded-xl p-2 shadow-sm">
              <div className="flex items-center gap-1 text-[10px] font-bold text-slate-600 mb-1">
                <Calendar className="w-3 h-3 text-[#DF4601]" />
                <span>Today</span>
              </div>
              <motion.div
                animate={
                  isActive
                    ? {
                        backgroundColor: ["#F1F5F9", "#DF4601", "#DF4601"],
                        color: ["#475569", "#FFFFFF", "#FFFFFF"],
                      }
                    : { backgroundColor: "#F1F5F9", color: "#475569" }
                }
                transition={{
                  duration: 1.4,
                  repeat: isActive ? Infinity : 0,
                  repeatDelay: 1.2,
                }}
                className="w-full py-1.5 px-2 rounded-lg text-[10px] font-bold flex items-center justify-between"
              >
                <span>10:00 AM</span>
                <Check className="w-3 h-3" />
              </motion.div>
            </div>
          </div>
        )}

        {/* Card 3: SEO - A map pin rises from gray pins and turns orange */}
        {card.id === "seo" && (
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Simulated Map Grid */}
            <div className="absolute inset-x-4 inset-y-3 border border-slate-200/80 rounded-xl bg-slate-100/60 overflow-hidden flex flex-col justify-between p-2">
              <div className="w-full h-0.5 bg-slate-200" />
              <div className="w-full h-0.5 bg-slate-200" />
              <div className="absolute left-1/3 top-0 bottom-0 w-0.5 bg-slate-200" />
              <div className="absolute left-2/3 top-0 bottom-0 w-0.5 bg-slate-200" />
            </div>

            <div className="relative z-10 flex items-end justify-center gap-8 pt-4">
              {/* Gray Pin 1 */}
              <div className="flex flex-col items-center opacity-60">
                <MapPin className="w-6 h-6 text-slate-400" />
                <span className="text-[9px] font-bold text-slate-400">#6 Rank</span>
              </div>

              {/* Rising Center Pin (Turns Orange) */}
              <motion.div
                animate={
                  isActive
                    ? { y: [-2, -22, -22, -2] }
                    : { y: 0 }
                }
                transition={{
                  duration: 2.2,
                  repeat: isActive ? Infinity : 0,
                  repeatDelay: 0.8,
                  ease: "easeInOut",
                }}
                className="flex flex-col items-center relative"
              >
                {/* #1 Badge */}
                <motion.div
                  animate={
                    isActive
                      ? { scale: [0.8, 1.1, 1], opacity: [0, 1, 1] }
                      : { opacity: 0 }
                  }
                  className="bg-[#182848] text-white text-[9px] font-extrabold px-2 py-0.5 rounded-full shadow-md mb-1 border border-orange-400 flex items-center gap-0.5"
                >
                  <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" /> #1 Local
                </motion.div>

                {/* Pin Icon */}
                <motion.div
                  animate={
                    isActive
                      ? { color: ["#64748B", "#DF4601", "#DF4601", "#64748B"] }
                      : { color: "#64748B" }
                  }
                  transition={{ duration: 2.2, repeat: isActive ? Infinity : 0, repeatDelay: 0.8 }}
                >
                  <MapPin className="w-9 h-9 fill-current" />
                </motion.div>

                {/* Radar pulse ring */}
                {isActive && (
                  <motion.div
                    animate={{ scale: [1, 2], opacity: [0.6, 0] }}
                    transition={{ duration: 1.2, repeat: Infinity }}
                    className="absolute bottom-0 w-6 h-3 rounded-full bg-[#DF4601]/40"
                  />
                )}
              </motion.div>

              {/* Gray Pin 2 */}
              <div className="flex flex-col items-center opacity-60">
                <MapPin className="w-6 h-6 text-slate-400" />
                <span className="text-[9px] font-bold text-slate-400">#4 Rank</span>
              </div>
            </div>
          </div>
        )}

        {/* Card 4: Website Development - A gray wireframe fills with color */}
        {card.id === "web-dev" && (
          <div className="relative w-full h-full flex items-center justify-center p-2">
            {/* Browser Frame */}
            <div className="w-full max-w-[240px] bg-white border border-slate-200 rounded-xl shadow-md overflow-hidden flex flex-col">
              {/* Top Header dots */}
              <div className="bg-slate-100 px-3 py-1.5 border-b border-slate-200 flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-slate-300" />
                <div className="w-2 h-2 rounded-full bg-slate-300" />
                <div className="w-2 h-2 rounded-full bg-slate-300" />
                <span className="text-[9px] text-slate-400 font-mono ml-2">digisuite2027.com</span>
              </div>

              {/* Web Page Content Container */}
              <div className="p-2.5 space-y-2 relative">
                {/* Header Wireframe vs Color */}
                <motion.div
                  animate={
                    isActive
                      ? {
                          backgroundColor: ["#E2E8F0", "#182848", "#182848", "#E2E8F0"],
                        }
                      : { backgroundColor: "#E2E8F0" }
                  }
                  transition={{ duration: 2.4, repeat: isActive ? Infinity : 0, repeatDelay: 0.8 }}
                  className="w-full h-7 rounded-lg p-1.5 flex items-center justify-between"
                >
                  <div className="w-12 h-2 rounded bg-orange-400" />
                  <div className="w-14 h-3 rounded-md bg-[#DF4601] flex items-center justify-center">
                    <span className="text-[7px] text-white font-bold">Call Now</span>
                  </div>
                </motion.div>

                {/* Content Cards Wireframe vs Color */}
                <div className="grid grid-cols-2 gap-2">
                  <motion.div
                    animate={
                      isActive
                        ? {
                            borderColor: ["#CBD5E1", "#DF4601", "#DF4601", "#CBD5E1"],
                            backgroundColor: ["#F8FAFC", "#FFF7ED", "#FFF7ED", "#F8FAFC"],
                          }
                        : { borderColor: "#CBD5E1", backgroundColor: "#F8FAFC" }
                    }
                    transition={{ duration: 2.4, repeat: isActive ? Infinity : 0, repeatDelay: 0.8, delay: 0.2 }}
                    className="h-12 border rounded-lg p-1.5 flex flex-col justify-between"
                  >
                    <div className="w-8 h-1.5 bg-slate-300 rounded" />
                    <div className="w-12 h-1.5 bg-orange-500 rounded" />
                  </motion.div>

                  <motion.div
                    animate={
                      isActive
                        ? {
                            borderColor: ["#CBD5E1", "#182848", "#182848", "#CBD5E1"],
                            backgroundColor: ["#F8FAFC", "#F0F9FF", "#F0F9FF", "#F8FAFC"],
                          }
                        : { borderColor: "#CBD5E1", backgroundColor: "#F8FAFC" }
                    }
                    transition={{ duration: 2.4, repeat: isActive ? Infinity : 0, repeatDelay: 0.8, delay: 0.4 }}
                    className="h-12 border rounded-lg p-1.5 flex flex-col justify-between"
                  >
                    <div className="w-10 h-1.5 bg-slate-300 rounded" />
                    <div className="w-6 h-1.5 bg-slate-400 rounded" />
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Card 5: AI Implementation - A missed-call icon becomes an answered chat bubble */}
        {card.id === "ai" && (
          <div className="relative w-full h-full flex items-center justify-center px-4">
            <div className="w-full max-w-[240px] flex flex-col gap-2">
              {/* Missed Call Banner (Transitions Out/In) */}
              <motion.div
                animate={
                  isActive
                    ? { opacity: [1, 0.3, 0.3, 1], scale: [1, 0.95, 0.95, 1] }
                    : { opacity: 1, scale: 1 }
                }
                transition={{ duration: 2.5, repeat: isActive ? Infinity : 0, repeatDelay: 0.7 }}
                className="bg-rose-50 border border-rose-200 rounded-xl p-2.5 flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-rose-500 text-white flex items-center justify-center">
                    <AlertCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-rose-900">Missed Call</div>
                    <div className="text-[9px] text-rose-600">Unanswered • 2m ago</div>
                  </div>
                </div>
                <span className="text-[9px] font-bold bg-rose-200 text-rose-800 px-1.5 py-0.5 rounded">
                  Pending
                </span>
              </motion.div>

              {/* Answered AI Chat Bubble (Turns Vibrant Active) */}
              <motion.div
                animate={
                  isActive
                    ? {
                        opacity: [0.4, 1, 1, 0.4],
                        y: [4, 0, 0, 4],
                        scale: [0.96, 1, 1, 0.96],
                      }
                    : { opacity: 0.6, y: 0, scale: 1 }
                }
                transition={{ duration: 2.5, repeat: isActive ? Infinity : 0, repeatDelay: 0.7 }}
                className="bg-[#182848] text-white border border-slate-700 rounded-xl p-2.5 flex items-center justify-between shadow-lg"
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-[#DF4601] text-white flex items-center justify-center">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-white flex items-center gap-1">
                      <span>AI Answered</span>
                      <Zap className="w-3 h-3 text-amber-400 fill-amber-400" />
                    </div>
                    <div className="text-[9px] text-slate-300">"Appointment Booked!"</div>
                  </div>
                </div>
                <span className="text-[9px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-1.5 py-0.5 rounded">
                  Auto-Replied
                </span>
              </motion.div>
            </div>
          </div>
        )}

        {/* Card 6: Virtual Professionals - A task list ticks itself off */}
        {card.id === "virtual-pros" && (
          <div className="relative w-full h-full flex items-center justify-center p-2">
            <div className="w-full max-w-[240px] bg-white border border-slate-200 rounded-xl p-3 shadow-sm space-y-2">
              <div className="flex items-center justify-between border-b border-slate-100 pb-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#182848]">
                  <CheckSquare className="w-4 h-4 text-[#DF4601]" />
                  <span>VA Task Queue</span>
                </div>
                <span className="text-[9px] font-extrabold text-[#DF4601] bg-orange-50 px-2 py-0.5 rounded-full border border-orange-200">
                  Daily Operations
                </span>
              </div>

              {/* Task Items ticking off */}
              {[
                "Email triage & customer replies",
                "Calendar booking & confirmation",
                "Review request follow-ups",
              ].map((taskText, idx) => (
                <div key={idx} className="flex items-center justify-between text-[10px]">
                  <div className="flex items-center gap-2">
                    <motion.div
                      animate={
                        isActive
                          ? {
                              backgroundColor: ["#F1F5F9", "#DF4601", "#DF4601"],
                              borderColor: ["#CBD5E1", "#DF4601", "#DF4601"],
                            }
                          : { backgroundColor: "#F1F5F9", borderColor: "#CBD5E1" }
                      }
                      transition={{
                        duration: 0.6,
                        repeat: isActive ? Infinity : 0,
                        repeatDelay: 1.8,
                        delay: idx * 0.4,
                      }}
                      className="w-4 h-4 rounded border flex items-center justify-center text-white"
                    >
                      <Check className="w-3 h-3 stroke-[3]" />
                    </motion.div>
                    <motion.span
                      animate={
                        isActive
                          ? {
                              color: ["#334155", "#94A3B8", "#94A3B8"],
                              textDecorationLine: ["none", "line-through", "line-through"],
                            }
                          : { color: "#334155", textDecorationLine: "none" }
                      }
                      transition={{
                        duration: 0.6,
                        repeat: isActive ? Infinity : 0,
                        repeatDelay: 1.8,
                        delay: idx * 0.4,
                      }}
                      className="font-medium text-slate-700"
                    >
                      {taskText}
                    </motion.span>
                  </div>
                  <span className="text-[9px] text-slate-400 font-mono">Done</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Text Info */}
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-xl font-extrabold text-[#182848] group-hover:text-[#DF4601] transition-colors">
            {card.title}
          </h3>
        </div>

        <p className="text-xs font-bold text-[#DF4601] tracking-wide">
          "{card.tagline}"
        </p>

        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          {card.desc}
        </p>
      </div>

      {/* Bottom Link CTA */}
      <div className="pt-5 border-t border-slate-100 mt-6">
        <Link
          to={card.href}
          className="text-xs sm:text-sm font-bold text-[#182848] group-hover:text-[#DF4601] flex items-center justify-between"
        >
          <span>Explore {card.title}</span>
          <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1 text-[#DF4601]" />
        </Link>
      </div>
    </div>
  );
}

export default function OneTeamSection() {
  const [activeFilter, setActiveFilter] = useState<FilterType>(null);

  const handleFilterClick = (category: FilterType) => {
    if (activeFilter === category) {
      setActiveFilter(null);
    } else {
      setActiveFilter(category);
    }
  };

  // Duplicate supporting services array for seamless continuous horizontal marquee scrolling
  const marqueeItems = [...SUPPORTING_SERVICES, ...SUPPORTING_SERVICES, ...SUPPORTING_SERVICES];

  return (
    <section
      id="one-team"
      data-webild-section="OneTeamSection"
      className="py-20 sm:py-24 bg-[#F8FAFC] border-y border-slate-200/90 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="text-xs font-extrabold text-[#DF4601] uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-orange-50 border border-orange-200 inline-block shadow-xs">
            Complete Digital Stack
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#182848] tracking-tight">
            One team for everything online.
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
            From high-converting web engineering to dedicated cold callers and AI responses—everything built and managed under one roof.
          </p>
        </div>

        {/* 6 Core Cards 3-by-2 Grid (1 column on phones) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-20">
          {CORE_SERVICES.map((card) => (
            <ServiceCardItem key={card.id} card={card} />
          ))}
        </div>

        {/* Supporting Services Header & Filter Buttons */}
        <div className="pt-10 border-t border-slate-200/80 mb-8 flex flex-col items-center">
          <div className="text-center mb-6">
            <span className="text-xs font-extrabold text-slate-500 uppercase tracking-wider block mb-1">
              Full-Suite Add-Ons &amp; Operations
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#182848]">
              15 Supporting Services
            </h3>
          </div>

          {/* Three Filter Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
            {(["Get found", "Get calls and sales", "Get organized"] as const).map((filterName) => {
              const isActive = activeFilter === filterName;
              return (
                <button
                  key={filterName}
                  onClick={() => handleFilterClick(filterName)}
                  className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-extrabold transition-all duration-200 cursor-pointer border ${
                    isActive
                      ? "bg-[#DF4601] text-white border-[#DF4601] shadow-lg shadow-orange-500/25 scale-105"
                      : "bg-white text-[#182848] border-slate-300 hover:border-[#DF4601] hover:text-[#DF4601] shadow-xs"
                  }`}
                >
                  {filterName}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Marquee Strip Container */}
      <div className="w-full overflow-hidden relative py-4 bg-slate-100/70 border-y border-slate-200/80">
        <div className="flex w-max animate-marquee-horizontal [animation-duration:35s] hover:[animation-play-state:paused] space-x-4 px-4">
          {marqueeItems.map((item, idx) => {
            const isMatch = activeFilter === null || item.category === activeFilter;
            return (
              <Link
                key={idx}
                to={item.href}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold border transition-all duration-300 flex items-center gap-2 shrink-0 ${
                  isMatch
                    ? activeFilter !== null
                      ? "bg-[#DF4601] text-white border-[#DF4601] shadow-md shadow-orange-500/20 scale-105"
                      : "bg-white text-[#182848] border-slate-200 hover:border-[#DF4601] hover:text-[#DF4601] shadow-xs"
                    : "bg-slate-100 text-slate-400 border-slate-200 opacity-35 filter grayscale"
                }`}
              >
                <span>{item.name}</span>
                <ChevronRight className={`w-3.5 h-3.5 ${isMatch && activeFilter !== null ? "text-white" : "text-[#DF4601]"}`} />
              </Link>
            );
          })}
        </div>
      </div>

      {/* Bottom Pricing & Phone CTA Note (NO PRICES IN THIS SECTION) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 text-center">
        <p className="text-base sm:text-lg font-bold text-[#182848]">
          Pricing for these is set around your business. Call{" "}
          <a
            href="tel:8654454065"
            className="text-[#DF4601] hover:underline font-extrabold inline-flex items-center gap-1 ml-1"
          >
            <Phone className="w-4 h-4 inline" /> (865) 445-4065
          </a>
          .
        </p>
      </div>
    </section>
  );
}
