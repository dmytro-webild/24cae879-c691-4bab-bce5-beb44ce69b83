import ServicePageTemplate from "@/components/ServicePageTemplate";

export default function ForCleaningCompaniesPage() {
  return (
    <ServicePageTemplate
      badge="Industry Solution"
      title="DigiSuite 2027 For Cleaning Companies"
      subtitle="Recurring residential & commercial cleaning contract pipelines."
      description="Build a predictable recurring revenue engine for your cleaning business. High-converting instant estimate calculators, Google local map optimization, Meta ad funnels, and automated review generation."
      includedItems={[
        "Custom cleaning company website with instant estimate booking form",
        "Google Business Profile optimization for local map pack dominance",
        "Targeted Google & Meta ads for residential & commercial office cleaning",
        "B2B cold calling outreach for commercial janitorial contracts",
        "Automated SMS booking reminders & recurring schedule alerts",
        "Automated 5-star Google review request flow after every clean",
      ]}
      whyItMattersTitle="Why Cleaning Businesses Need Recurring Systems"
      whyItMattersBody="One-time cleans pay the bills today, but recurring weekly and bi-weekly contracts build scalable business value. Our systems focus on locking in recurring clients."
      highlights={[
        {
          title: "Recurring Client Growth",
          desc: "Target homeowners and office managers actively looking for recurring weekly, bi-weekly, or monthly cleaning services.",
        },
        {
          title: "Commercial Janitorial Bids",
          desc: "Outbound B2B cold calling reaches local office managers, medical facilities, and commercial buildings for lucrative janitorial contracts.",
        },
        {
          title: "Instant Estimate Booking",
          desc: "Allow customers to select home size or office square footage to receive instant estimate consultations directly.",
        },
      ]}
      faqs={[
        {
          question: "Can we target both residential maid service and commercial office cleaning?",
          answer: "Yes! We build distinct campaign landing pages and ad targeting for both residential homeowners and commercial facility managers.",
        },
        {
          question: "How do review request automations work for cleaning clients?",
          answer: "After a job is marked completed in your schedule, an automated text message invites the homeowner to tap and leave a Google review.",
        },
        {
          question: "How do we get started for our cleaning business?",
          answer: "Message us to start or call (865) 445-4065. We will map out your custom cleaning acquisition funnel right away.",
        },
      ]}
    />
  );
}
