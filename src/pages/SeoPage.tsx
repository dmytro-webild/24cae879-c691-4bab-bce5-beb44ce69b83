import ServicePageTemplate from "@/components/ServicePageTemplate";

export default function SeoPage() {
  return (
    <ServicePageTemplate
      badge="Core Service"
      title="Search Engine Optimization (SEO)"
      subtitle="Rank top of Google search results for high-intent customer searches."
      description="Dominate your local market and national search keywords. Our 2027 SEO strategy targets high-buyer-intent search phrases, technical website speed, schema markup, and local authority."
      includedItems={[
        "Targeted buyer keyword research",
        "On-page optimization & title tag overhaul",
        "Technical speed & mobile core web vitals",
        "Local citation & map pack optimization",
        "High-authority backlink building",
        "Monthly rank tracking & organic traffic analytics",
      ]}
      whyItMattersTitle="Why Organic Search SEO Generates the Best ROI"
      whyItMattersBody="When customers search Google for services in your area, ranking at the top captures the highest intent leads before your competitors even know they exist."
      highlights={[
        {
          title: "High Commercial Intent",
          desc: "We focus on search terms used by active buyers who are ready to hire, call, or request a quote immediately.",
        },
        {
          title: "Long-Term Asset Value",
          desc: "Unlike paid ads that stop when budget pauses, organic SEO rankings provide compounding organic traffic month after month.",
        },
        {
          title: "Local Map Dominance",
          desc: "Ensure your business shows up in the Google map section with verified address details and positive reviews.",
        },
      ]}
      faqs={[
        {
          question: "How long does it take to see SEO results?",
          answer: "While initial technical improvements take effect within weeks, significant organic keyword movements and call increases typically scale over time as search engines index your site.",
        },
        {
          question: "Do you focus on local SEO or national SEO?",
          answer: "We tailor the strategy to your business model. For local service providers, we prioritize local map rankings and city keywords; for national offers, we target national search volume.",
        },
        {
          question: "Do I get reports showing my keyword rankings?",
          answer: "Yes! You receive clear monthly rank tracking reports showing exact keyword positions, organic visitor growth, and phone call conversions.",
        },
      ]}
    />
  );
}
