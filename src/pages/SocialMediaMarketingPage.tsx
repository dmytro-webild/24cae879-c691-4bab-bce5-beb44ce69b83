import ServicePageTemplate from "@/components/ServicePageTemplate";

export default function SocialMediaMarketingPage() {
  return (
    <ServicePageTemplate
      badge="Core Service"
      title="Social Media Marketing"
      subtitle="Engage real local customers where they spend their day."
      description="Stop posting aimlessly. We manage your Facebook, Instagram, and LinkedIn accounts with targeted graphics, customer messaging, and active audience building tailored for small business growth."
      includedItems={[
        "Custom content calendar & graphics design",
        "Weekly brand posts across primary platforms",
        "Direct message & comment management",
        "Targeted local audience engagement",
        "Monthly performance performance report",
        "Dedicated social media strategist",
      ]}
      whyItMattersTitle="Why Modern Social Media Matters for Your Business"
      whyItMattersBody="Potential customers look up your social profiles before making a decision. Active, polished social channels show trust, activity, and professionalism."
      highlights={[
        {
          title: "Consistent Brand Presence",
          desc: "Never let your profiles go dark. We keep fresh content flowing so visitors know your business is active and thriving.",
        },
        {
          title: "Direct Lead Capture",
          desc: "Turn comments and direct messages into warm phone calls and scheduled service inquiries for your sales team.",
        },
        {
          title: "Local Trust Building",
          desc: "Showcase your real work, customer announcements, and business updates directly to people in your immediate market.",
        },
      ]}
      faqs={[
        {
          question: "Which social media platforms do you manage?",
          answer: "We manage Facebook, Instagram, LinkedIn, and Google Updates depending on where your specific business customers spend their time.",
        },
        {
          question: "Do I need to provide photos or video?",
          answer: "If you have project photos or team updates, we love including them! If not, our design team builds polished custom graphics and promotional assets for you.",
        },
        {
          question: "How do we get started with social media management?",
          answer: "Simply click 'Message Us to Start' or call (865) 445-4065. We will align on your business goals and begin your strategy within 48 hours.",
        },
      ]}
    />
  );
}
