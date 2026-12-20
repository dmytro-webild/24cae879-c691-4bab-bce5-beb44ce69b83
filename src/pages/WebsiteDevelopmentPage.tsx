import ServicePageTemplate from "@/components/ServicePageTemplate";

export default function WebsiteDevelopmentPage() {
  return (
    <ServicePageTemplate
      badge="Core Service"
      title="Website Development"
      subtitle="Phone-first 2027 custom websites engineered to convert."
      description="Replace slow, bloated websites with high-speed, modern 2027 web architecture. Custom built for phone screens, clean user navigation, and maximum inquiry conversions."
      includedItems={[
        "Custom responsive phone-first design",
        "Lightning-fast page load performance",
        "Integrated contact forms & phone click buttons",
        "SEO-friendly site structure & meta tags",
        "100% Client ownership of domain & site code",
        "SSL security certificate & analytics setup",
      ]}
      whyItMattersTitle="Why Your Website Needs 2027 Architecture"
      whyItMattersBody="Over 80% of small business buyers view your site on a mobile device. A slow or hard-to-read site costs you qualified customers every single day."
      highlights={[
        {
          title: "Mobile-First UX",
          desc: "Designed specifically for thumb scrolling, instant phone calling, and quick form completion on smartphones.",
        },
        {
          title: "Sub-Second Speed",
          desc: "Clean code structure ensures near-instantaneous page loads, reducing bounce rates and raising Google rankings.",
        },
        {
          title: "Conversion Architecture",
          desc: "Clear visual hierarchy and strategic call-to-action buttons guide visitors directly toward contacting your business.",
        },
      ]}
      faqs={[
        {
          question: "How long does a custom website build take?",
          answer: "Most custom websites are designed, approved, and ready to launch within 7 to 14 business days.",
        },
        {
          question: "Will my website work on all mobile phones and tablets?",
          answer: "Yes! Every site is tested across iOS, Android, tablets, and desktop displays to ensure flawless responsive presentation.",
        },
        {
          question: "Do I own my website and domain name?",
          answer: "100% yes! You own your domain name, code, and content completely. You are never trapped in a proprietary platform.",
        },
      ]}
    />
  );
}
