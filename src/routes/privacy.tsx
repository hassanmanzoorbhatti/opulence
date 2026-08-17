import { createFileRoute } from "@tanstack/react-router";
import { LegalLayout } from "@/components/site/LegalLayout";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Opulence Transport" },
      { name: "description", content: "How Opulence Transport collects, uses and protects your personal data when you book a chauffeur or contact us." },
      { property: "og:title", content: "Privacy Policy — Opulence Transport" },
      { property: "og:description", content: "Data collection, use of Google Maps and analytics, retention and your rights under UK GDPR." },
      { property: "og:url", content: "/privacy" },
      { property: "og:image", content: "/og-cover.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "/og-cover.jpg" },
      { name: "robots", content: "index, follow" },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy" updated="July 2026">
      <p>
        This Privacy Policy explains how Opulence Transport ("we", "us") collects, uses and protects
        the personal information of visitors to our website and clients of our chauffeur service.
        We are the data controller for the personal data we hold about you and are registered with
        the Information Commissioner's Office in the United Kingdom.
      </p>

      <h2>1. Information we collect</h2>
      <ul>
        <li><strong>Booking data:</strong> name, email address, phone number, pick-up and drop-off addresses, date and time of travel, passenger and luggage counts, flight number where applicable, and any special requests you tell us about.</li>
        <li><strong>Payment data:</strong> processed by our payment provider — we do not store full card details on our servers.</li>
        <li><strong>Contact data:</strong> messages you send through our contact form or by email.</li>
        <li><strong>Technical data:</strong> IP address, browser type, device type and pages visited, collected via cookies and analytics tools.</li>
      </ul>

      <h2>2. How we use your information</h2>
      <ul>
        <li>To provide and complete your chauffeur booking, including passing your pick-up details to your assigned driver.</li>
        <li>To contact you about your booking or changes to it.</li>
        <li>To take payment for the service.</li>
        <li>To comply with our legal and regulatory obligations as a licensed private hire operator.</li>
        <li>To improve our website and services through anonymised analytics.</li>
      </ul>

      <h2>3. Legal basis</h2>
      <p>
        We process personal data on the basis of (a) performance of a contract (fulfilling your booking),
        (b) legitimate interests (running our business, responding to enquiries, preventing fraud),
        (c) legal obligation (private hire licensing, tax and accounting), and (d) consent (marketing
        communications, non-essential cookies).
      </p>

      <h2>4. Third parties and Google Maps</h2>
      <p>
        We share the minimum necessary data with third parties to deliver the service. This includes
        our payment processor, our booking and dispatch platform, and — where applicable — our
        chauffeur partners. Our website uses Google Maps for route display and address lookup, which
        is subject to Google's own privacy policy.
      </p>

      <h2>5. Analytics</h2>
      <p>
        We use privacy-respecting analytics to understand how visitors use our site. Where required,
        we ask for your consent before setting analytics cookies.
      </p>

      <h2>6. Data retention</h2>
      <p>
        We retain booking and financial records for the period required by UK law (currently six years).
        Contact form messages are retained for up to two years unless they form part of an ongoing
        relationship. Marketing preferences are held until you withdraw consent.
      </p>

      <h2>7. Your rights</h2>
      <p>
        Under UK GDPR you have the right to access, correct, delete, restrict or object to our
        processing of your data, and to data portability. To exercise any of these rights, email
        us at <a href="mailto:privacy@opulencetransport.co.uk" className="text-gold underline">privacy@opulencetransport.co.uk</a>.
      </p>

      <h2>8. Complaints</h2>
      <p>
        If you're unhappy with how we've handled your data, please contact us first so we can put it
        right. You also have the right to complain to the Information Commissioner's Office (ico.org.uk).
      </p>

      <h2>9. Contact</h2>
      <p>
        Opulence Transport — Manchester and Liverpool. Data Protection Officer:{" "}
        <a href="mailto:privacy@opulencetransport.co.uk" className="text-gold underline">privacy@opulencetransport.co.uk</a>.
      </p>
    </LegalLayout>
  );
}
