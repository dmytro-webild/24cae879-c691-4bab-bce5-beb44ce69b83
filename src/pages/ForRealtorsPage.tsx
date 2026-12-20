import ServicePageTemplate from "@/components/ServicePageTemplate";

export default function ForRealtorsPage() {
  return (
    <ServicePageTemplate
      badge="Industry Solution"
      title="DigiSuite 2027 For Realtors"
      subtitle="Exclusive home seller valuation funnels & listing showpieces."
      description="Capture motivated home sellers and qualified buyers in your local real estate market. Custom home valuation landing pages, targeted Meta lead ads, high-speed listing showcases, and automated text follow-up."
      includedItems={[
        "Custom home valuation landing page with instant valuation request forms",
        "Targeted Meta & Google ad campaigns for local home sellers & buyers",
        "Phone-first listing showcase pages with instant tour scheduling",
        "Automated speed-to-lead SMS text response for buyer/seller leads",
        "CRM integration & lead pipeline tagging",
        "Automated review collection after closing",
      ]}
      whyItMattersTitle="Why Real Estate Agents Need Direct Seller Funnels"
      whyItMattersBody="Relying solely on open houses or referral networking limits your deal volume. Direct digital funnels put your brand in front of homeowners considering selling."
      highlights={[
        {
          title: "Exclusive Seller Leads",
          desc: "Target local homeowners requesting home value evaluations directly through your branded pages.",
        },
        {
          title: "Listing Showpieces",
          desc: "Highlight featured properties on fast, elegant mobile pages with 1-click private tour request buttons.",
        },
        {
          title: "Instant Lead Alerts",
          desc: "Receive instant text notifications the moment a prospective buyer or seller submits their contact details.",
        },
      ]}
      faqs={[
        {
          question: "How are home valuation leads delivered to me?",
          answer: "When a homeowner inputs their property address and contact info, you receive an instant text notification and email with complete lead details.",
        },
        {
          question: "Can these pages connect to my real estate CRM (Follow Up Boss, Lofty, KvCORE)?",
          answer: "Yes! We integrate lead forms directly into your real estate CRM so your auto-responders fire immediately.",
        },
        {
          question: "How do we get started for real estate growth?",
          answer: "Click 'Message Us to Start' or call (865) 445-4065. We will launch your local real estate tech stack right away.",
        },
      ]}
    />
  );
}
