import ServicePageTemplate from "@/components/ServicePageTemplate";

export default function VirtualProfessionalsPage() {
  return (
    <ServicePageTemplate
      badge="Core Service"
      title="Virtual Professionals"
      subtitle="Dedicated administrative, customer service, and sales support."
      description="Scale your operational capacity without full-time local payroll taxes. Our trained virtual assistants handle inbox management, call dispatching, customer follow-up, and administrative tasks."
      includedItems={[
        "Dedicated virtual assistant matching & onboarding",
        "Phone answering & customer dispatch support",
        "CRM data entry & appointment scheduling",
        "Email inbox management & quote follow-ups",
        "Assistant hours at $15/hour, sold in 20-hour blocks",
        "Strict quality assurance & daily activity logs",
      ]}
      whyItMattersTitle="Why Virtual Assistants Transform Business Efficiency"
      whyItMattersBody="Owners waste hundreds of hours every month on administrative tasks. Delegating routine execution frees you to focus on high-value business growth."
      highlights={[
        {
          title: "Dedicated Talent",
          desc: "You get a consistent, trained professional who learns your specific business routines, software, and customer preferences.",
        },
        {
          title: "Massive Cost Savings",
          desc: "Reduce labor expenses dramatically compared to traditional full-time office staff while maintaining high operational quality.",
        },
        {
          title: "Immediate Availability",
          desc: "Skip long hiring cycles. Our virtual professionals step into active workflows quickly with structured supervision.",
        },
      ]}
      faqs={[
        {
          question: "What tasks can virtual professionals handle?",
          answer: "Virtual assistants can manage phone calls, schedule appointments, handle customer emails, update CRM records, send invoices, and manage social media.",
        },
        {
          question: "How do I communicate with my assigned virtual professional?",
          answer: "You communicate directly via phone, WhatsApp, Slack, Zoom, or email—whichever platform you prefer for your daily workflow.",
        },
        {
          question: "How do we start hiring a virtual professional?",
          answer: "Click 'Message Us to Start' or call (865) 445-4065. Tell us what tasks you need covered, and we will match you with a trained specialist.",
        },
      ]}
    />
  );
}
