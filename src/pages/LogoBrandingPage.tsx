import ServicePageTemplate from "@/components/ServicePageTemplate";

export default function LogoBrandingPage() {
  return (
    <ServicePageTemplate
      badge="Supporting Service"
      title="Logo & Branding"
      subtitle="Modern brand identity, vector logos & visual guidelines."
      description="Stand out with a crisp 2027 visual identity. We design memorable vector logos, cohesive color palettes, professional typography, and brand assets for all marketing touchpoints."
      includedItems={[
        "Custom vector logo design concepts & revisions",
        "Full high-res file package (SVG, PNG, EPS, PDF)",
        "Primary & secondary brand color palette definition",
        "Typography & font pairing guidelines",
        "Business card & letterhead mockup templates",
        "Social media avatar & banner asset package",
      ]}
      whyItMattersTitle="Why Clean Modern Branding Drives Immediate Trust"
      whyItMattersBody="First impressions matter. A modern logo and polished brand identity instill confidence in prospects before they ever speak with your team."
      highlights={[
        {
          title: "Memorable Visual Identity",
          desc: "Distinctive, professional logo marks designed to look clean on vehicle wraps, building signs, hats, and smartphone screens.",
        },
        {
          title: "Scalable Vector Assets",
          desc: "Receive complete vector source files so your branding scales effortlessly from business cards to giant highway billboards.",
        },
        {
          title: "Brand Consistency",
          desc: "Clear color and font guidelines keep your website, print materials, and digital ads aligned across every channel.",
        },
      ]}
      faqs={[
        {
          question: "How many logo concepts do I receive to choose from?",
          answer: "We deliver multiple distinct design concepts based on your business vision, then refine your chosen design with your feedback.",
        },
        {
          question: "Do I get full vector source files?",
          answer: "Yes! You receive all original vector files (SVG, EPS, AI) along with web-ready transparent PNG and JPG files.",
        },
        {
          question: "How do we get started on branding?",
          answer: "Message us to start or call (865) 445-4065. Tell us about your business style and vision to begin.",
        },
      ]}
    />
  );
}
