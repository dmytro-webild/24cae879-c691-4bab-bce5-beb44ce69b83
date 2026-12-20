import ServicePageTemplate from "@/components/ServicePageTemplate";

export default function LandingPagesFunnelsPage() {
  return (
    <ServicePageTemplate
      badge="Supporting Service"
      title="Landing Pages & Funnels"
      subtitle="Single-offer high conversion lead generation funnels."
      description="Maximize ad campaign ROI. We build laser-focused landing pages and multi-step funnels designed around a single irresistible call-to-action with zero distractions."
      includedItems={[
        "Custom single-offer sales copy & headline design",
        "Mobile-optimized lead capture form layout",
        "Fast-loading video & graphic feature display",
        "CRM & instant phone notification routing",
        "A/B headline & button split testing setup",
        "Analytics & conversion tracking pixel integration",
      ]}
      whyItMattersTitle="Why Dedicated Landing Pages Outperform General Websites"
      whyItMattersBody="Sending paid ad traffic to a generic homepage dilutes attention. Dedicated landing pages remove navigational clutter and push visitors toward one goal: submitting a request."
      highlights={[
        {
          title: "Zero Distractions",
          desc: "Unnecessary menu links are stripped away, keeping the visitor focused entirely on your core offer.",
        },
        {
          title: "High Conversion Rates",
          desc: "Strategic headline positioning and prominent CTA buttons generate significantly higher lead conversion percentages.",
        },
        {
          title: "Instant Lead Alerts",
          desc: "Every form submission triggers an instant text or email notification to your sales team within seconds.",
        },
      ]}
      faqs={[
        {
          question: "Can landing pages be hosted on my existing domain?",
          answer: "Yes! We can publish landing pages directly on a subdomain or subfolder of your primary website domain.",
        },
        {
          question: "How long does it take to design and launch a custom lead funnel?",
          answer: "Most landing page funnels are built, tested, and ready to receive traffic within 3 to 5 business days.",
        },
        {
          question: "How do we get started?",
          answer: "Click 'Message Us to Start' or call (865) 445-4065. We will align on your core offer and build your high-converting funnel.",
        },
      ]}
    />
  );
}
