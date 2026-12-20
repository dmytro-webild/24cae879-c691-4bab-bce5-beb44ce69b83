import { useState, useEffect, useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { Phone, PhoneCall, UserCheck, ClipboardCheck, Bot, Sparkles, Check } from "lucide-react";

interface ChatMessage {
  sender: "customer" | "ai";
  text: string;
}

interface DemoScript {
  id: "after-hours" | "quote" | "booking";
  label: string;
  messages: ChatMessage[];
  confirmationText: string;
}

const scripts: DemoScript[] = [
  {
    id: "after-hours",
    label: "After-hours call",
    messages: [
      { sender: "customer", text: "Hi, do you offer emergency move-out cleaning on weekends?" },
      { sender: "ai", text: "Hi there! Yes, we do. What size property needs cleaning?" },
      { sender: "customer", text: "It's a 3-bedroom apartment on Charles St." },
      { sender: "ai", text: "Got it! I've reserved Saturday at 9 AM for your 3-bedroom clean." },
    ],
    confirmationText: "Details sent to the owner.",
  },
  {
    id: "quote",
    label: "Quote request",
    messages: [
      { sender: "customer", text: "Hello, how much for a deep clean for a 2,000 sq ft office?" },
      { sender: "ai", text: "Hello! Office deep cleans start around $350. Should I email you a custom breakdown?" },
      { sender: "customer", text: "Yes please, my email is " },
      { sender: "ai", text: "Perfect! I've logged your request and sent a detailed quote to ." },
    ],
    confirmationText: "Details sent to the owner.",
  },
  {
    id: "booking",
    label: "Booking",
    messages: [
      { sender: "customer", text: "I'd like to book a bi-weekly house cleaning starting next Tuesday." },
      { sender: "ai", text: "We'd love to help! Does 10 AM or 2 PM work best for you?" },
      { sender: "customer", text: "10 AM works great." },
      { sender: "ai", text: "Awesome! Your bi-weekly 10 AM cleaning slot is locked in." },
    ],
    confirmationText: "Details sent to the owner.",
  },
];

export default function AiImplementationSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.2, once: false });
  const shouldReduceMotion = useReducedMotion();

  const [activeTab, setActiveTab] = useState<DemoScript["id"]>("after-hours");
  
  // Script typing state
  const [completedMessages, setCompletedMessages] = useState<ChatMessage[]>([]);
  const [currentMsgIndex, setCurrentMsgIndex] = useState<number>(0);
  const [typedCharCount, setTypedCharCount] = useState<number>(0);
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  const activeScript = scripts.find((s) => s.id === activeTab) || scripts[0];
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Reset and start typing when tab changes
  useEffect(() => {
    if (shouldReduceMotion) {
      setCompletedMessages(activeScript.messages);
      setIsTyping(false);
      setIsFinished(true);
      return;
    }

    setCompletedMessages([]);
    setCurrentMsgIndex(0);
    setTypedCharCount(0);
    setIsTyping(true);
    setIsFinished(false);
  }, [activeTab, shouldReduceMotion, activeScript]);

  // Handle typing sequence
  useEffect(() => {
    if (shouldReduceMotion || isFinished) return;

    const currentMessage = activeScript.messages[currentMsgIndex];
    if (!currentMessage) {
      setIsTyping(false);
      setIsFinished(true);
      return;
    }

    if (typedCharCount < currentMessage.text.length) {
      const charTimer = setTimeout(() => {
        setTypedCharCount((prev) => prev + 1);
      }, 25);
      return () => clearTimeout(charTimer);
    } else {
      // Message finished typing, pause then advance
      const pauseTimer = setTimeout(() => {
        setCompletedMessages((prev) => [...prev, currentMessage]);
        setCurrentMsgIndex((prev) => prev + 1);
        setTypedCharCount(0);
      }, 500);
      return () => clearTimeout(pauseTimer);
    }
  }, [typedCharCount, currentMsgIndex, activeScript, isFinished, shouldReduceMotion]);

  // Auto scroll chat to bottom on new content
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [completedMessages, typedCharCount, isTyping, isFinished]);

  const cards = [
    {
      title: "Answer calls after hours",
      desc: "Never miss a late-night caller or weekend inquiry. Your AI assistant picks up immediately and captures key job details.",
      icon: PhoneCall,
    },
    {
      title: "Follow up with every lead",
      desc: "Instant responses keep prospective customers engaged before they reach out to competitors.",
      icon: UserCheck,
    },
    {
      title: "Take admin off your plate",
      desc: "Automates routine intake, initial quote estimates, and calendar scheduling so you focus on running your business.",
      icon: ClipboardCheck,
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="ai-implementation"
      data-webild-section="AiImplementationSection"
      className="relative w-full py-16 sm:py-24 lg:py-28 bg-[#182848] text-white overflow-hidden border-t border-slate-800"
    >
      {/* Background glow effects */}
      <div className="absolute top-1/3 left-1/4 w-[600px] h-[500px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[400px] bg-[#DF4601]/15 rounded-full blur-3xl pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 space-y-16">
        
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            animate={isInView || shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#DF4601]/20 border border-[#DF4601]/40 text-[#DF4601] text-xs sm:text-sm font-extrabold uppercase tracking-wider"
          >
            <Bot className="w-4 h-4 text-[#DF4601]" />
            <span>AI Implementation</span>
          </motion.div>

          <motion.h2
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            animate={isInView || shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight"
          >
            We Help People Get AI Into Their Business.
          </motion.h2>

          <motion.p
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            animate={isInView || shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto font-normal"
          >
            No jargon, no robots taking over. Just the jobs that slip through the cracks, handled.
          </motion.p>
        </div>

        {/* MAIN GRID CONTENT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* LEFT: THREE SHORT CARDS */}
          <div className="lg:col-span-5 space-y-5">
            {cards.map((card, idx) => {
              const IconComp = card.icon;
              return (
                <motion.div
                  key={idx}
                  initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                  animate={isInView || shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                  transition={{ duration: 0.5, delay: 0.1 * idx + 0.2 }}
                  className="bg-slate-900/70 border border-slate-700/70 hover:border-[#DF4601]/60 rounded-2xl p-6 transition-all duration-300 shadow-lg backdrop-blur-md group flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#DF4601]/20 border border-[#DF4601]/40 text-[#DF4601] flex items-center justify-center shrink-0 group-hover:bg-[#DF4601] group-hover:text-white transition-colors">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-lg font-bold text-white group-hover:text-orange-200 transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                      {card.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* RIGHT: PILL BUTTONS + GLOWING PHONE-SHAPED CHAT WINDOW */}
          <div className="lg:col-span-7 flex flex-col items-center">
            
            {/* THREE PILL BUTTONS ABOVE WINDOW */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
              animate={isInView || shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-6 w-full max-w-md"
            >
              {scripts.map((script) => {
                const isActive = activeTab === script.id;
                return (
                  <button
                    key={script.id}
                    onClick={() => setActiveTab(script.id)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 border cursor-pointer ${
                      isActive
                        ? "bg-[#DF4601] text-white border-[#DF4601] shadow-lg shadow-orange-600/30 scale-105"
                        : "bg-slate-900/80 text-slate-300 border-slate-700 hover:border-slate-500 hover:bg-slate-800"
                    }`}
                  >
                    {script.label}
                  </button>
                );
              })}
            </motion.div>

            {/* GLOWING PHONE-SHAPED CHAT WINDOW */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
              animate={isInView || shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="w-full max-w-md bg-slate-950 border-4 border-slate-700/80 rounded-[38px] shadow-[0_0_50px_rgba(223,70,1,0.25),0_20px_50px_rgba(0,0,0,0.8)] overflow-hidden relative flex flex-col backdrop-blur-xl"
            >
              {/* Phone Speaker Notch Header */}
              <div className="bg-slate-900 px-6 py-3 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="relative w-3 h-3 rounded-full bg-emerald-500">
                    <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-75" />
                  </div>
                  <div className="text-xs font-bold text-slate-200">
                    Example Cleaning Co. Assistant
                  </div>
                </div>
                {/* Speaker Notch */}
                <div className="w-16 h-3 bg-slate-950 rounded-full border border-slate-800" />
              </div>

              {/* Chat Messages Body */}
              <div
                ref={chatContainerRef}
                className="p-4 sm:p-5 h-[340px] overflow-y-auto space-y-3 font-sans text-xs sm:text-sm scroll-smooth bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950"
              >
                {/* Render Completed Messages */}
                {completedMessages.map((msg, i) => (
                  <div
                    key={i}
                    className={`flex ${msg.sender === "customer" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[82%] px-4 py-2.5 rounded-2xl shadow-sm ${
                        msg.sender === "customer"
                          ? "bg-slate-800 text-slate-100 rounded-br-xs border border-slate-700"
                          : "bg-[#182848] text-slate-100 rounded-bl-xs border border-blue-900/60"
                      }`}
                    >
                      {msg.sender === "ai" && (
                        <div className="text-[10px] font-bold text-[#DF4601] uppercase tracking-wider mb-0.5 flex items-center gap-1">
                          <Sparkles className="w-3 h-3 inline" /> AI Assistant
                        </div>
                      )}
                      <p className="leading-relaxed">{msg.text}</p>
                    </div>
                  </div>
                ))}

                {/* Render Currently Typing Message */}
                {!isFinished && activeScript.messages[currentMsgIndex] && (
                  <div
                    className={`flex ${
                      activeScript.messages[currentMsgIndex].sender === "customer"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[82%] px-4 py-2.5 rounded-2xl shadow-sm ${
                        activeScript.messages[currentMsgIndex].sender === "customer"
                          ? "bg-slate-800 text-slate-100 rounded-br-xs border border-slate-700"
                          : "bg-[#182848] text-slate-100 rounded-bl-xs border border-blue-900/60"
                      }`}
                    >
                      {activeScript.messages[currentMsgIndex].sender === "ai" && (
                        <div className="text-[10px] font-bold text-[#DF4601] uppercase tracking-wider mb-0.5 flex items-center gap-1">
                          <Sparkles className="w-3 h-3 inline" /> AI Assistant
                        </div>
                      )}
                      <p className="leading-relaxed">
                        {activeScript.messages[currentMsgIndex].text.slice(0, typedCharCount)}
                        <span className="inline-block w-1.5 h-3.5 bg-[#DF4601] ml-0.5 animate-pulse align-middle" />
                      </p>
                    </div>
                  </div>
                )}

                {/* Orange Confirmation Line when Finished */}
                {isFinished && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="pt-2 flex justify-center"
                  >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#DF4601]/20 border border-[#DF4601] text-[#DF4601] text-xs font-extrabold shadow-md">
                      <Check className="w-4 h-4 text-[#DF4601]" />
                      <span>{activeScript.confirmationText}</span>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Phone Footer Bar */}
              <div className="bg-slate-900 px-4 py-2 border-t border-slate-800 text-center">
                <div className="w-24 h-1 bg-slate-700 rounded-full mx-auto" />
              </div>
            </motion.div>

            {/* Small text under window */}
            <p className="mt-3 text-xs text-slate-400 text-center font-normal">
              Scripted demo. Your assistant is set up around your business.
            </p>
          </div>

        </div>

        {/* BOTTOM SECTION CLOSING CALLOUT */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          animate={isInView || shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="pt-8 border-t border-slate-800 text-center flex flex-col items-center justify-center space-y-5"
        >
          <h3 className="text-xl sm:text-2xl font-extrabold text-white max-w-xl leading-snug">
            Every AI setup is built around your business. Let's talk it through.
          </h3>

          <a
            href="tel:8654454065"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#DF4601] hover:bg-[#c63d01] text-white font-extrabold text-sm sm:text-base shadow-lg shadow-orange-600/30 hover:scale-105 transition-all duration-200"
          >
            <Phone className="w-4 h-4" />
            <span>Call (865) 445-4065</span>
          </a>
        </motion.div>

      </div>
    </section>
  );
}
