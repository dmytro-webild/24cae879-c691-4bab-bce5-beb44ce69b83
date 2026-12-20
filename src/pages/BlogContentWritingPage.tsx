import ServicePageTemplate from "@/components/ServicePageTemplate";

export default function BlogContentWritingPage() {
  return (
    <ServicePageTemplate
      badge="Supporting Service"
      title="Blog & Content Writing"
      subtitle="SEO-optimized article writing & industry thought leadership."
      description="Rank for long-tail search queries and educate your prospects. Professional content writers craft high-value blog posts, service guides, and industry articles tailored to your business."
      includedItems={[
        "Search-intent topic research & outline creation",
        "100% original, human-reviewed article writing",
        "On-page keyword integration & internal linking",
        "Custom royalty-free graphic pairing",
        "Direct CMS publishing & formatting",
        "Social media snippet generation for sharing",
      ]}
      whyItMattersTitle="Why High-Quality Content Fuels Search Authority"
      whyItMattersBody="Google rewards websites that publish detailed, authoritative answers. Useful articles build organic traffic and position your team as industry experts."
      highlights={[
        {
          title: "Long-Tail Traffic",
          desc: "Target specific questions your customers search before buying, capturing leads early in their decision process.",
        },
        {
          title: "Domain Authority",
          desc: "Consistent content updates build search engine trust, boosting your main service page rankings as well.",
        },
        {
          title: "Reusable Sales Assets",
          desc: "Share published articles in sales calls, email sequences, and social media posts to demonstrate expertise.",
        },
      ]}
      faqs={[
        {
          question: "Who writes the content for my blog?",
          answer: "Professional U.S. writers with experience in business copywriting write your articles, ensuring clear, plain-spoken accuracy.",
        },
        {
          question: "Do I get to review and approve articles before they go live?",
          answer: "Yes! You receive draft copies to review and request any edits prior to publishing.",
        },
        {
          question: "How do we get started with content writing?",
          answer: "Message us or call (865) 445-4065. We will build a topic calendar based on customer search demand in your industry.",
        },
      ]}
    />
  );
}
