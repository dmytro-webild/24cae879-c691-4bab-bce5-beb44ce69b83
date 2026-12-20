import ServicePageTemplate from "@/components/ServicePageTemplate";

export default function GoogleBusinessProfilePage() {
  return (
    <ServicePageTemplate
      badge="Supporting Service"
      title="Google Business Profile Management"
      subtitle="Dominate local Google Map pack search rankings."
      description="Optimize and protect your Google Business Profile. We handle category mapping, photo uploads, review response strategies, and weekly updates so local callers see your business first."
      includedItems={[
        "Full Google Business Profile audit & verification",
        "Primary & secondary category optimization",
        "Weekly photo updates & business post publishing",
        "Spam listing removal & category monitoring",
        "Review reply protocol setup",
        "Monthly map call & driving direction analytics",
      ]}
      whyItMattersTitle="Why Google Maps Drives Immediate Local Calls"
      whyItMattersBody="When someone searches for a business near them, the Google Map Pack receives the vast majority of local clicks. Staying optimized keeps your phone ringing."
      highlights={[
        {
          title: "Top 3 Map Pack Positioning",
          desc: "Target high-value local search queries to place your business listing in front of immediate buyers.",
        },
        {
          title: "Active Listing Signals",
          desc: "Regular posts, updated service menus, and active photo additions signal to Google that your business is verified and authoritative.",
        },
        {
          title: "Direct Phone Call Conversion",
          desc: "Streamline mobile tap-to-call buttons and direct map navigation to turn map views into booked jobs.",
        },
      ]}
      faqs={[
        {
          question: "Can you help fix suspended or unverified Google profiles?",
          answer: "Yes! We assist with reinstatement documentation, location verification, and resolving Google profile suspensions.",
        },
        {
          question: "How often do you update my Google listing?",
          answer: "We publish fresh business updates, upload optimized photos, and monitor listing health on a weekly basis.",
        },
        {
          question: "Do I retain full ownership of my Google Business Profile?",
          answer: "100% yes! You maintain primary owner rights on your Google account at all times.",
        },
      ]}
    />
  );
}
