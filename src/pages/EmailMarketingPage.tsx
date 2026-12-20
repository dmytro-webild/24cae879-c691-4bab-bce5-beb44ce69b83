import ServicePageTemplate from "@/components/ServicePageTemplate";

export default function EmailMarketingPage() {
  return (
    <ServicePageTemplate
      badge="Supporting Service"
      title="Email Marketing"
      subtitle="Automated email campaigns & repeat customer reactivations."
      description="Turn past leads and existing customers into repeat sales. We design clean, responsive email newsletters, automated welcome sequences, and promotional broadcasts that get opened."
      includedItems={[
        "Custom email template design matching your brand",
        "Automated lead welcome & nurture sequences",
        "Reactivation campaigns for old database contacts",
        "SPF, DKIM & DMARC domain deliverability setup",
        "List segmentation & clean database management",
        "Open rate, click-through & reply tracking",
      ]}
      whyItMattersTitle="Why Email Marketing Consistently Drives High Profits"
      whyItMattersBody="Your customer database is an owned asset. Email marketing lets you speak directly to interested clients without paying ad platforms for every click."
      highlights={[
        {
          title: "Owned Audience",
          desc: "Algorithms change every day, but your email list remains 100% under your direct business control.",
        },
        {
          title: "Database Reactivation",
          desc: "Unlock lost revenue hiding inside your past estimate requests and inactive client lists with targeted offer emails.",
        },
        {
          title: "Automated Nurturing",
          desc: "New leads automatically receive structured follow-up emails answering key questions and promoting your top services.",
        },
      ]}
      faqs={[
        {
          question: "Which email platforms do you work with?",
          answer: "We set up and manage Mailchimp, ActiveCampaign, Klaviyo, GoHighLevel, HubSpot, and standard SMTP systems.",
        },
        {
          question: "How do you ensure emails land in the primary inbox instead of spam?",
          answer: "We configure proper email authentication protocols (DKIM, SPF, DMARC) and maintain clean list hygiene to ensure high deliverability.",
        },
        {
          question: "How do we get started?",
          answer: "Message us or call (865) 445-4065. We will import your contact database and draft your first email sequence.",
        },
      ]}
    />
  );
}
