import ServicePageTemplate from "@/components/ServicePageTemplate";

export default function ForCarDealersPage() {
  return (
    <ServicePageTemplate
      badge="Industry Solution"
      title="DigiSuite 2027 For Car Dealers"
      subtitle="Test drive scheduling funnels & inventory lead acquisition."
      description="Turn online vehicle shoppers into scheduled showroom appointments. High-speed mobile inventory showcases, instant test drive booking forms, Meta car ad campaigns, and automated SMS follow-up."
      includedItems={[
        "Phone-first vehicle showcase & trade-in valuation forms",
        "Meta & Google Search ad campaigns targeting local car buyers",
        "Automated instant SMS test-drive appointment confirmation",
        "Google Business Profile optimization for dealership map searches",
        "Outbound sales cold calling for commercial & fleet inquiries",
        "Automated buyer review collection post-purchase",
      ]}
      whyItMattersTitle="Why Modern Dealerships Need Instant Appointment Tech"
      whyItMattersBody="Car buyers research online on their phones before driving to a showroom. Providing 1-tap test drive scheduling locks in buyers before they visit competitors."
      highlights={[
        {
          title: "Showroom Foot Traffic",
          desc: "Shift from casual web browsers to confirmed test drive appointments scheduled directly on your sales calendar.",
        },
        {
          title: "Trade-In Lead Capture",
          desc: "Collect prospective vehicle trade-in details automatically with instant quote request forms.",
        },
        {
          title: "Hyper-Local Radius Ads",
          desc: "Target local car buyers within a 25-mile radius actively searching for pre-owned or new vehicles.",
        },
      ]}
      faqs={[
        {
          question: "Can this system handle pre-owned and new vehicle inventory promotion?",
          answer: "Yes! We build campaign funnels targeting both pre-owned buyers, trade-in sellers, and new car shoppers.",
        },
        {
          question: "How do test drive appointments get routed to our sales desk?",
          answer: "Appointments send instant SMS and email alerts directly to your sales managers or CRM desk the second a buyer books.",
        },
        {
          question: "How do we get started for our dealership?",
          answer: "Click 'Message Us to Start' or call (865) 445-4065. We will customize your vehicle acquisition system right away.",
        },
      ]}
    />
  );
}
