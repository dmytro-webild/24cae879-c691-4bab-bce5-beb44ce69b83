import ServicePageTemplate from "@/components/ServicePageTemplate";

export default function TextMessageMarketingPage() {
  return (
    <ServicePageTemplate
      badge="Supporting Service"
      title="Text Message Marketing"
      subtitle="Instant SMS customer alerts, appointment reminders & promos."
      description="Connect directly with customers on the device they check constantly. High-open SMS marketing, automated booking confirmations, and 2-way conversational texting."
      includedItems={[
        "10-DLC business SMS registration & compliance",
        "Automated appointment booking text confirmations",
        "Speed-to-lead instant SMS auto-responders",
        "Broadcast SMS promotional campaign setup",
        "2-way customer conversation dashboard",
        "Opt-in lead capture form integration",
      ]}
      whyItMattersTitle="Why SMS Marketing Delivers Unmatched Engagement"
      whyItMattersBody="Text messaging reaches buyers instantly. Whether confirming an appointment or launching a flash promotion, SMS delivers immediate visibility."
      highlights={[
        {
          title: "High Open Rates",
          desc: "Nearly every text message sent is read almost immediately, making SMS the fastest direct communication channel.",
        },
        {
          title: "Zero Missed Appointments",
          desc: "Automated SMS reminders significantly reduce appointment no-shows for local service businesses.",
        },
        {
          title: "Instant Speed to Lead",
          desc: "When a prospect requests a quote, an automated SMS text greets them immediately to start the sales dialogue.",
        },
      ]}
      faqs={[
        {
          question: "Is SMS marketing compliant with carrier regulations?",
          answer: "Yes! We handle full A2P 10-DLC registration and ensure strict compliance with opt-in and STOP keyword rules.",
        },
        {
          question: "Can I send two-way text messages from my business phone number?",
          answer: "Yes! We configure your business phone number to send and receive text messages directly from a mobile app or web portal.",
        },
        {
          question: "How do we get started with SMS marketing?",
          answer: "Message us to start or call (865) 445-4065. We will handle registration and set up your initial text workflows.",
        },
      ]}
    />
  );
}
