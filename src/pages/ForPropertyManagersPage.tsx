import ServicePageTemplate from "@/components/ServicePageTemplate";

export default function ForPropertyManagersPage() {
  return (
    <ServicePageTemplate
      badge="Industry Solution"
      title="DigiSuite 2027 For Property Managers"
      subtitle="Owner acquisition funnels & automated tenant communication."
      description="Attract property owners seeking management while streamlining tenant inquiries. High-converting landlord acquisition pages, Google local search campaigns, and 24/7 automated inquiry response."
      includedItems={[
        "Property owner acquisition landing page & fee structure presentation",
        "Google Ads campaign targeting local rental property investors",
        "Automated owner consultation scheduling workflow",
        "Tenant maintenance request AI triage & routing setup",
        "Google Map profile management for local office authority",
        "Automated email nurture sequence for prospective property owners",
      ]}
      whyItMattersTitle="Why Property Management Companies Need Modern Systems"
      whyItMattersBody="Real estate investors evaluate property management firms online. A sleek, responsive website and rapid inquiry response demonstrate professional management capabilities instantly."
      highlights={[
        {
          title: "Owner Unit Growth",
          desc: "Target local landlords and out-of-state real estate investors searching for property management services.",
        },
        {
          title: "Maintenance Triage",
          desc: "Automate tenant maintenance requests so urgent issues are flagged immediately while routine queries are categorized automatically.",
        },
        {
          title: "Professional Credibility",
          desc: "Present clear management packages, tenant portal links, and local market expertise on a clean modern platform.",
        },
      ]}
      faqs={[
        {
          question: "Does this system focus on owner acquisition or tenant leasing?",
          answer: "We structure the system primarily around acquiring new property management clients (landlords & investors) while providing clean portals for tenant communication.",
        },
        {
          question: "Can owner inquiry forms integrate with AppFolio, Buildium, or Rentvine?",
          answer: "Yes! We connect your lead forms directly into your property management software or CRM.",
        },
        {
          question: "How do we get started?",
          answer: "Message us to start or call (865) 445-4065. We will align on your management portfolio goals and build your tech stack.",
        },
      ]}
    />
  );
}
