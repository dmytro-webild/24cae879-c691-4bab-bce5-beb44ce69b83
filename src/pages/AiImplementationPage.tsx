import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export default function AiImplementationPage() {
  return (
    <ServicePageTemplate
      badge="Core Service"
      title="AI Implementation"
      subtitle="Automate lead response, customer support, and appointment scheduling."
      description="Deploy 2027 artificial intelligence directly into your business. Smart customer reply assistants, automated SMS follow-up, lead qualification, and 24/7 instant appointment schedulers."
      includedItems={[
        "Custom AI customer assistant configuration",
        "Automated website lead triage & chat workflow",
        "Instant SMS & email response triggers",
        "Calendar & CRM integration",
        "Custom knowledge base training on your services",
        "Human escalation protocols & phone call routing",
      ]}
      extraSection={
        <section className="py-16 bg-slate-50 border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-6">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#182848] tracking-tight">
                We Help People Get AI Into Their Business
              </h2>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                Getting AI into your business means the repeat work stops eating your week. AI answers calls and messages after hours, texts new leads back in seconds, books appointments and sends reminders, follows up on estimates and old leads until someone answers, asks for reviews and drafts the replies, drafts your posts and emails, answers common questions on your website day and night, sorts documents and receipts, and turns your notes into clean documents. And with Claude for Small Business set up for you, it also chases unpaid invoices, gets payroll ready, and helps close the month. Most owners will never set any of this up alone, and they do not have to. We set it up, we keep it running, you run your business.
              </p>
              <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <Link
                  to="/contact"
                  className="btn-primary bg-[#DF4601] hover:bg-[#c33d01] text-white px-8 py-4 rounded-xl font-extrabold text-base shadow-lg transition-all text-center flex items-center justify-center gap-2"
                >
                  <span>Message Us to Start</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <a
                  href="tel:8654454065"
                  className="px-6 py-4 rounded-xl bg-white border border-slate-300 hover:border-[#182848] text-[#182848] font-bold text-base text-center flex items-center justify-center gap-2 shadow-sm transition-colors"
                >
                  <Phone className="w-5 h-5 text-[#DF4601]" />
                  <span>(865) 445-4065</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      }
      whyItMattersTitle="Why AI Automation Saves Time and Capital"
      whyItMattersBody="Speed to lead wins deals. When a customer reaches out, responding immediately with an intelligent AI workflow secures the business before competitors even open the email."
      highlights={[
        {
          title: "24/7 Lead Capture",
          desc: "Never miss a late-night or weekend inquiry. Your AI assistant answers questions and schedules appointments around the clock.",
        },
        {
          title: "Zero Manual Overhead",
          desc: "Eliminate administrative phone tag and data entry by letting AI handle instant customer qualification automatically.",
        },
        {
          title: "Seamless Human Handoff",
          desc: "Complex inquiries or high-value leads are instantly flagged and transferred directly to your phone or team inbox.",
        },
      ]}
      faqs={[
        {
          question: "Is AI difficult to integrate into my existing website?",
          answer: "Not at all! Our Baltimore team handles 100% of the technical setup, script writing, and integration. It works seamlessly out of the box.",
        },
        {
          question: "Does the AI sound natural to customers?",
          answer: "Yes. We train the AI using clear, helpful, customer-friendly phrasing tailored strictly to your specific services and company policies.",
        },
        {
          question: "What happens if a customer asks a complex question?",
          answer: "The AI smoothly collects their details, notifies you via text/email, and routes the lead directly to your human team for follow-up.",
        },
      ]}
    />
  );
}
