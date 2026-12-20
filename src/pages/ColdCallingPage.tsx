import ServicePageTemplate from "@/components/ServicePageTemplate";

export default function ColdCallingPage() {
  return (
    <ServicePageTemplate
      badge="Core Service"
      title="Cold Calling"
      subtitle="Direct outbound appointment setting and sales prospecting."
      description="Fill your calendar with qualified sales appointments. Our professional outbound sales reps reach out directly to target businesses and decision-makers on your behalf with structured scripts."
      includedItems={[
        "Targeted B2B prospect list sourcing",
        "Custom sales script creation & testing",
        "Dedicated phone outreach specialists",
        "Live call transfer & calendar booking",
        "Call recordings & detailed lead notes",
        "Objection handling & follow-up cadence",
      ]}
      whyItMattersTitle="Why Outbound Cold Calling Accelerates Growth"
      whyItMattersBody="Waiting for inbound leads isn't enough. Cold calling actively inserts your business into conversations with key decision-makers who need your services today."
      highlights={[
        {
          title: "Direct Pipeline Growth",
          desc: "Bypass ad algorithms and place your offer directly in front of targeted decision-makers in your territory.",
        },
        {
          title: "Pre-Qualified Leads",
          desc: "Every appointment booked is screened against your strict qualification criteria so you only talk to real buyers.",
        },
        {
          title: "Transparent Reporting",
          desc: "Access call logs, conversion metrics, and appointment notifications directly so you stay fully informed.",
        },
      ]}
      faqs={[
        {
          question: "How are prospects qualified during cold calls?",
          answer: "We develop custom qualification questions with you beforehand. Calls are only booked when prospects meet your budget, location, and service requirements.",
        },
        {
          question: "Who conducts the outbound calling?",
          answer: "Trained, professional sales representatives call on behalf of your brand, presenting themselves seamlessly as part of your team.",
        },
        {
          question: "How do I receive booked appointments?",
          answer: "Appointments are scheduled directly onto your online calendar (Google Calendar, Outlook, Calendly, etc.) with lead contact info and notes attached.",
        },
      ]}
    />
  );
}
