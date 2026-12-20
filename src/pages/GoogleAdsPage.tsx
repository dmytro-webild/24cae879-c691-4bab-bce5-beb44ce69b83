import ServicePageTemplate from "@/components/ServicePageTemplate";

export default function GoogleAdsPage() {
  return (
    <ServicePageTemplate
      badge="Supporting Service"
      title="Google Ads Management"
      subtitle="High-intent pay-per-click search campaign optimization."
      description="Capture active buyers searching for your exact services right now. We build, manage, and continuously optimize high-converting Google Search campaigns targeting local commercial keywords."
      includedItems={[
        "Negative keyword filtering & search term optimization",
        "High-conversion ad copy & extension setup",
        "Landing page alignment & quality score boost",
        "Call tracking & conversion measurement",
        "Geo-fencing & zip code radius targeting",
        "Weekly ad spend monitoring & bid management",
      ]}
      whyItMattersTitle="Why Google Ads Deliver Immediate Leads"
      whyItMattersBody="Google Ads put your business at the very top of search results instantly. You only pay when interested prospects actually click or call."
      highlights={[
        {
          title: "Immediate Traffic",
          desc: "Skip waiting months for organic growth. Start appearing at the top of Google within hours of campaign launch.",
        },
        {
          title: "Zero Wasted Spend",
          desc: "Rigorous negative keyword management ensures your ad budget is spent exclusively on high-intent buyer searches.",
        },
        {
          title: "Complete Transparency",
          desc: "You own your Google Ads ad account directly. Review impression, click, and phone call data anytime.",
        },
      ]}
      faqs={[
        {
          question: "Who pays Google directly for the ad spend?",
          answer: "You link your credit card directly inside your Google Ads manager account. You retain 100% ownership and control over your budget.",
        },
        {
          question: "How do we prevent fake or irrelevant clicks?",
          answer: "We use IP blocklists, tight location radius settings, exact-match negative keyword lists, and fraud monitoring to protect your spend.",
        },
        {
          question: "How do I start my Google Ads campaign?",
          answer: "Message us to start or call (865) 445-4065. We will structure your account, craft high-converting ad groups, and launch immediately.",
        },
      ]}
    />
  );
}
