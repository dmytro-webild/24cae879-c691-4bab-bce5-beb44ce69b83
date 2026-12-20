import ServicePageTemplate from "@/components/ServicePageTemplate";

export default function OnlineStoresPage() {
  return (
    <ServicePageTemplate
      badge="Supporting Service"
      title="Online Stores"
      subtitle="Fast e-commerce storefront development & payment processing."
      description="Sell products or services online 24/7. We design high-converting e-commerce web stores with streamlined checkout, inventory sync, and mobile payment integration."
      includedItems={[
        "Custom e-commerce store layout & mobile optimization",
        "Product catalog organization & variant setup",
        "Stripe, PayPal & credit card checkout integration",
        "Automated order confirmation & tracking emails",
        "Tax calculation & shipping rate rules",
        "Inventory management & inventory alert triggers",
      ]}
      whyItMattersTitle="Why Modern E-Commerce Architecture Increases Sales"
      whyItMattersBody="Friction at checkout costs store owners sales. A mobile-optimized store with 1-click checkout options turns shoppers into paying buyers effortlessly."
      highlights={[
        {
          title: "Phone-First Shopping",
          desc: "Designed for frictionless smartphone shopping with Apple Pay, Google Pay, and instant credit card checkout.",
        },
        {
          title: "Fast Load Speeds",
          desc: "Optimized images and lightweight code ensure product pages load in under a second on mobile data connections.",
        },
        {
          title: "Full Merchant Control",
          desc: "Easily update products, pricing, and stock levels anytime using an intuitive administrative dashboard.",
        },
      ]}
      faqs={[
        {
          question: "Which platforms do you use to build online stores?",
          answer: "We build custom stores using Shopify, WooCommerce, or custom React e-commerce architectures depending on your product requirements.",
        },
        {
          question: "Can I manage my own product inventory after launch?",
          answer: "Yes! We provide complete administrative access and easy video walkthroughs so you can add products or update pricing anytime.",
        },
        {
          question: "How do we get started on our online store?",
          answer: "Message us to start or call (865) 445-4065. We will review your catalog and map out your store design.",
        },
      ]}
    />
  );
}
