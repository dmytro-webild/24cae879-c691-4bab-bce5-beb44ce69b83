import ServicePageTemplate from "@/components/ServicePageTemplate";

export default function BookingCrmSetupPage() {
  return (
    <ServicePageTemplate
      badge="Supporting Service"
      title="Booking & CRM Setup"
      subtitle="Centralized lead pipeline, calendar booking & pipeline automation."
      description="Never let a sales lead slip through the cracks. We configure your CRM software, online calendar booking widgets, deal pipeline stages, and automated lead notifications."
      includedItems={[
        "CRM account configuration & pipeline stage customization",
        "Online booking calendar widget integration on your website",
        "Automated lead assignment & text/email staff alerts",
        "Pipeline deal tracking & sales activity reporting",
        "Customer contact tag organization & history logs",
        "Staff calendar synchronization (Google, Outlook, Apple)",
      ]}
      whyItMattersTitle="Why Centralized CRM Infrastructure Wins More Deals"
      whyItMattersBody="Scattered sticky notes and unorganized inboxes lose sales. A centralized CRM ensures every lead is tracked, called, and followed up on until closed."
      highlights={[
        {
          title: "Instant Lead Visibility",
          desc: "Track every lead from initial contact to paid invoice in one clear visual pipeline view.",
        },
        {
          title: "Self-Service Scheduling",
          desc: "Allow prospects to select available times directly on your website calendar, eliminating phone tag.",
        },
        {
          title: "Automated Reminders",
          desc: "Send automated text and email confirmations to eliminate no-shows and keep your schedule full.",
        },
      ]}
      faqs={[
        {
          question: "Which CRM software platforms do you configure?",
          answer: "We work with GoHighLevel, HubSpot, Salesforce, Jobber, Housecall Pro, Calendly, and custom lead tracking portals.",
        },
        {
          question: "Will my team receive instant alerts when a new booking is made?",
          answer: "Yes! Instant notifications are sent via text message, push notification, and email to your designated team members.",
        },
        {
          question: "How do we get started with Booking & CRM Setup?",
          answer: "Message us or call (865) 445-4065. We will customize your pipeline stages and integrate your calendars.",
        },
      ]}
    />
  );
}
