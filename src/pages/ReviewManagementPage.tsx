import ServicePageTemplate from "@/components/ServicePageTemplate";

export default function ReviewManagementPage() {
  return (
    <ServicePageTemplate
      badge="Supporting Service"
      title="Review Management"
      subtitle="Automated customer review request sequences & reputation monitoring."
      description="Turn happy customers into your strongest marketing asset. Automated post-service SMS and email review requests that generate 5-star Google reviews consistently."
      includedItems={[
        "Automated post-job SMS & email review invite triggers",
        "Direct Google Business Profile review link generator",
        "Review response dashboard & notification alerts",
        "Custom QR code review cards for technicians/invoices",
        "Review widget integration on your website",
        "Negative experience early intervention workflow",
      ]}
      whyItMattersTitle="Why Online Reviews Accelerate Conversion Rates"
      whyItMattersBody="Most buyers read online reviews before contacting a service provider. A steady stream of fresh, positive reviews builds unmatched local trust."
      highlights={[
        {
          title: "Automated Feedback Flow",
          desc: "Never forget to ask for a review again. SMS texts and emails go out automatically after every completed job.",
        },
        {
          title: "Higher Google Rankings",
          desc: "Google heavily factors review quantity, rating average, and review recency into local map pack rankings.",
        },
        {
          title: "Negative Review Protection",
          desc: "Unhappy feedback is routed directly to your management team first so issues can be resolved privately.",
        },
      ]}
      faqs={[
        {
          question: "How does the automated review invitation work?",
          answer: "When a job is completed in your CRM or dispatch software, an automated text message or email is triggered inviting the customer to leave a review.",
        },
        {
          question: "Can review request links be sent via text message?",
          answer: "Yes! Text messages achieve exceptionally high open rates, resulting in significantly more submitted Google reviews.",
        },
        {
          question: "How do we get started with Review Management?",
          answer: "Message us to start or call (865) 445-4065. We will integrate review automation into your workflow right away.",
        },
      ]}
    />
  );
}
