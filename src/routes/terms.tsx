import { createFileRoute } from "@tanstack/react-router";
import { LegalLayout } from "@/components/site/LegalLayout";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions — Opulence Transport" },
      { name: "description", content: "Booking terms, cancellation policy, waiting time and liability for Opulence Transport chauffeur services in Manchester and Liverpool." },
      { property: "og:title", content: "Terms & Conditions — Opulence Transport" },
      { property: "og:description", content: "The terms that apply when you book a chauffeur with Opulence Transport." },
      { property: "og:url", content: "/terms" },
      { property: "og:image", content: "/og-cover.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "/og-cover.jpg" },
    ],
    links: [{ rel: "canonical", href: "/terms" }],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <LegalLayout title="Terms & Conditions" updated="July 2026">
      <p>
        These Terms &amp; Conditions govern the provision of chauffeur services by Opulence Transport
        ("we", "us") to you (the "Client"). By making a booking with us you accept these terms.
      </p>

      <h2>1. Bookings</h2>
      <p>
        A booking is confirmed only when we send you a written confirmation (email or SMS) with a
        booking reference. Prices quoted at the point of booking include the vehicle, chauffeur, VAT
        and the standard included extras listed on our website. Optional services (child seats,
        additional stops, extended waiting) are chargeable if requested.
      </p>

      <h2>2. Pricing and payment</h2>
      <p>
        Fares are quoted at the point of booking based on the pick-up, drop-off and any additional
        stops you provide. Payment is taken by card at the point of booking, or on invoice for
        approved corporate accounts. Additional charges may apply for waiting time beyond the
        included allowance, changes to the route, or additional stops requested on the day.
      </p>

      <h2>3. Waiting time</h2>
      <ul>
        <li><strong>Airport pick-ups:</strong> 60 minutes free from wheels-down.</li>
        <li><strong>Standard pick-ups:</strong> 15 minutes free from the scheduled pick-up time.</li>
        <li><strong>Beyond the included allowance:</strong> charged at the applicable per-vehicle hourly rate, pro-rated in 15-minute blocks.</li>
      </ul>

      <h2>4. Cancellations and no-shows</h2>
      <ul>
        <li>More than 24 hours before pick-up: free cancellation.</li>
        <li>Within 24 hours: 50% of the fare.</li>
        <li>Within 3 hours, or no-show: 100% of the fare.</li>
        <li>Cancellations caused by airline-cancelled inbound flights are not charged provided you notify us as soon as reasonably possible.</li>
      </ul>

      <h2>5. Conduct in the vehicle</h2>
      <p>
        Smoking and vaping are not permitted in any of our vehicles. Consumption of food or alcohol
        requires prior agreement. Where a passenger causes damage to the vehicle interior, or where
        soiling requires professional cleaning, a cleaning charge (currently £150) will apply. Our
        chauffeurs may refuse to continue a journey where a passenger's conduct poses a safety risk
        or is unlawful.
      </p>

      <h2>6. Delays and force majeure</h2>
      <p>
        We plan every journey with a buffer for normal traffic. We are not liable for delays or
        cancellations caused by events outside our reasonable control, including severe weather,
        road closures, accidents, industrial action or acts of a public authority. Where a delay is
        caused by our fault, we may issue a partial or full refund at our discretion.
      </p>

      <h2>7. Property left in the vehicle</h2>
      <p>
        Please check the vehicle before leaving. We hold items handed in for 30 days; return by
        courier is available at cost.
      </p>

      <h2>8. Liability</h2>
      <p>
        We hold private hire operator insurance in line with UK regulatory requirements. Our
        liability is limited to the value of the affected fare, except where liability cannot be
        limited under applicable law (including for death or personal injury caused by our
        negligence).
      </p>

      <h2>9. Licensing</h2>
      <p>
        Opulence Transport operates under a UK private hire operator licence. Licence numbers,
        company registration and VAT details are available on request and will be listed in the
        footer of this website once confirmed.
      </p>

      <h2>10. Governing law</h2>
      <p>
        These terms are governed by the laws of England and Wales, and any disputes are subject
        to the exclusive jurisdiction of the courts of England and Wales.
      </p>
    </LegalLayout>
  );
}
