import ServicePageTemplate from "@/components/ServicePageTemplate";

export default function FacebookInstagramAdsPage() {
  return (
    <ServicePageTemplate
      badge="Supporting Service"
      title="Facebook & Instagram Ads"
      subtitle="Visual ad creative & demographic lead generation funnels."
      description="Put your service directly in front of homeowners, property managers, and local buyers while they scroll. High-converting visual ads, direct lead forms, and instant CRM routing."
      includedItems={[
        "Custom graphic & video ad creative design",
        "Meta Pixel & Conversions API integration",
        "Demographic, interest & lookalike audience targeting",
        "Instant lead form generation setup",
        "Automated lead notification to phone/email",
        "A/B split testing of ad copy & visuals",
      ]}
      whyItMattersTitle="Why Meta Ads Build Brand & Demand Simultaneously"
      whyItMattersBody="Facebook and Instagram allow you to target local audiences by age, income, homeownership status, and specific interests before they even start searching."
      highlights={[
        {
          title: "Visual Proof",
          desc: "Showcase high-resolution project transformations, graphics, and video highlights to build instant emotional appeal.",
        },
        {
          title: "Instant Lead Forms",
          desc: "Prospects fill out pre-populated contact forms inside the app in 2 taps, producing quick lead submissions.",
        },
        {
          title: "Retargeting Magic",
          desc: "Automatically re-engage previous website visitors and social page engagers so your business stays top of mind.",
        },
      ]}
      faqs={[
        {
          question: "Do I need an existing Facebook Business Page?",
          answer: "Yes, or we can assist in creating and setting up a professional Meta Business Manager account for your business.",
        },
        {
          question: "How do I receive leads generated from Meta ads?",
          answer: "Leads are instantly routed to your email, phone via text, or CRM system the second a user submits the form.",
        },
        {
          question: "How do we get started?",
          answer: "Message us or call (865) 445-4065. We will develop your campaign strategy and visual creative right away.",
        },
      ]}
    />
  );
}
