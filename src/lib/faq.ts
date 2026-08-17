export interface FaqItem { q: string; a: string; }
export interface FaqGroup { title: string; items: FaqItem[]; }

export const FAQ_GROUPS: FaqGroup[] = [
  {
    title: "Booking",
    items: [
      { q: "How do I book?", a: "Use the Book Now form — you'll see the hourly rate for the vehicle you choose, then our team confirms your fare within the hour. You can also call or WhatsApp us if you'd rather talk it through." },
      { q: "How far in advance do I need to book?", a: "For a specific vehicle at a specific time we prefer 24 hours' notice, and 48 hours for weekends and match days. That said, we take same-day and short-notice bookings all the time — call us and we'll tell you honestly what's available." },
      { q: "Can I book on behalf of someone else?", a: "Yes. When you book there's a toggle for 'booking for someone else' — add their name and mobile and we contact them directly for the pick-up." },
      { q: "Do you offer corporate accounts?", a: "Yes. We run monthly-invoiced accounts for firms across Manchester and Liverpool. Get in touch via the Contact page and we'll set one up." },
      { q: "Which areas do you cover?", a: "Manchester, Liverpool and the wider North West by default. Long-distance jobs across the UK — London, Birmingham, Edinburgh — on request and quoted individually." },
    ],
  },
  {
    title: "Pricing",
    items: [
      { q: "Is the price on the website the final price?", a: "Yes. The quote you see includes VAT, the vehicle, the chauffeur, and the standard included extras (water, chargers, meet & greet on airport jobs). No hidden fees, no surge pricing." },
      { q: "How is the price calculated?", a: "Fixed fares on our common routes — city-to-city, airport transfers, stadium runs. Everything else is priced per mile from the pick-up postcode, with a minimum fare per vehicle." },
      { q: "Do you charge extra for late-night or bank-holiday work?", a: "Not for standard evenings or weekends. Christmas Day, Boxing Day, New Year's Eve and New Year's Day carry a surcharge, which we quote clearly at the time of booking." },
      { q: "How do I pay?", a: "Card at the point of booking or on account for corporate clients. We don't take cash in the vehicle." },
      { q: "Do I tip the driver?", a: "Tips are appreciated but never expected — the price you pay is the full price, and our chauffeurs are paid properly regardless." },
    ],
  },
  {
    title: "Airport Transfers",
    items: [
      { q: "Do you track flights?", a: "Yes, every arrival. If your flight is early or late we adjust the pick-up automatically — you'll never turn up to an empty pick-up lane." },
      { q: "How long is the free wait after landing?", a: "30 minutes from wheels-down. That covers immigration, baggage and a normal walk to arrivals." },
      { q: "Where do you meet me at the airport?", a: "Inside the terminal at arrivals with a name board — not out in the drop-off lane. From there your driver walks you and your luggage to the car." },
      { q: "Which airports do you cover?", a: "Manchester Airport (all terminals) and Liverpool John Lennon are our two home airports. Heathrow, Gatwick, Birmingham, Leeds Bradford and Newcastle are all quoted on request." },
      { q: "Can you handle child seats?", a: "Yes. Rear-facing infant, forward-facing toddler and booster — all available on request when you book, no extra charge." },
    ],
  },
  {
    title: "Fleet & Chauffeurs",
    items: [
      { q: "What cars do you run?", a: "Mercedes E-Class, Mercedes V-Class, Mercedes S-Class and Range Rover Vogue — all black, all under three years old, all owned and maintained by us." },
      { q: "Are your chauffeurs background-checked?", a: "Every driver holds an enhanced DBS check, a full private-hire licence, and passes our own driving and customer-service assessment before they're allowed a booking." },
      { q: "Do you use subcontractors?", a: "As a rule, no. If we ever need to sub a job — usually a same-day double-booking — we tell you before we do it, and only use operators we know personally." },
      { q: "What's included in the car?", a: "Bottled still and sparkling water, USB-C and Lightning chargers, climate control, and — on request — daily papers, an umbrella, or a specific playlist." },
      { q: "Do the chauffeurs speak on the journey?", a: "As much or as little as you want. Say the word and it's a silent ride." },
    ],
  },
  {
    title: "Cancellations",
    items: [
      { q: "What's your cancellation policy?", a: "Free cancellation up to 24 hours before pick-up. Inside 24 hours we charge 50% of the fare; inside 3 hours or on no-shows the full fare applies." },
      { q: "What if my flight is cancelled?", a: "If your inbound flight is cancelled by the airline we don't charge, provided you let us know as soon as you know. We track arrivals, so we usually see it before you tell us." },
      { q: "Can I change my booking?", a: "Yes — time, date, vehicle, drop-off — up to 3 hours before pick-up, subject to availability. Just reply to your confirmation or call us." },
      { q: "What happens if you're late?", a: "If our chauffeur is late through our fault — not traffic beyond forecast, not a road closure — we'll credit or refund the affected fare. It happens rarely; we plan for it not to." },
    ],
  },
];
