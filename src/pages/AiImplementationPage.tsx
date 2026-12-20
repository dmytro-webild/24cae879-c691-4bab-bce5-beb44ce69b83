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
      whyItMattersTitle="Why AI Automation Saves Time and Capital"
      whyItMattersBody="Speed to lead wins deals. When a customer reaches out, responding in 30 seconds with an intelligent AI workflow secures the business before competitors even open the email."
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
