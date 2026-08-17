import { Star } from "lucide-react";

type Testimonial = { q: string; name: string; context: string };

const TESTIMONIALS: Testimonial[] = [
  {
    q: "Used Opulence for a week of client meetings across Manchester and Liverpool. Same chauffeur every day, always five minutes early, spotless car. Genuinely a relief.",
    name: "Rachel M.",
    context: "Corporate client, Spinningfields",
  },
  {
    q: "Booked the S-Class for our wedding car in Cheshire. Immaculate presentation, chauffeur in a proper suit, ribbon fitted. Photos came out incredible.",
    name: "James & Priya",
    context: "Wedding, September",
  },
  {
    q: "Flight landed at 1am delayed by two hours. Chauffeur was waiting at arrivals with my name, no fuss, no extra charge. Won't use anyone else now.",
    name: "David K.",
    context: "Manchester Airport transfer",
  },
  {
    q: "V-Class for eight of us to a match at the Etihad. Comfortable, on time, dropped us right at the gate and back after full-time. Faultless.",
    name: "Marcus H.",
    context: "Match day, Etihad",
  },
  {
    q: "We use Opulence for every executive visitor to our Liverpool office. Consistent, discreet, and the invoicing is painless. Never had a complaint.",
    name: "Sophie L.",
    context: "Corporate account, Liverpool",
  },
  {
    q: "Late-night arrival, driver was already there when we cleared customs. Range Rover was immaculate. This is how airport transfers should feel.",
    name: "Ahmed R.",
    context: "MAN Airport, T2 arrival",
  },
];

function Card({ t }: { t: Testimonial }) {
  return (
    <div className="flex h-full w-[320px] shrink-0 flex-col justify-between rounded-lg border border-border-gold bg-paper p-7 sm:w-[380px]">
      <div>
        <div className="flex gap-0.5 text-gold">
          {Array.from({ length: 5 }).map((_, s) => (
            <Star key={s} className="h-3.5 w-3.5 fill-current" />
          ))}
        </div>
        <p className="mt-4 font-display text-base italic leading-snug text-ink sm:text-lg">
          &ldquo;{t.q}&rdquo;
        </p>
      </div>
      <div className="mt-6 border-t border-border-gold pt-4">
        <div className="text-sm font-medium text-ink">{t.name}</div>
        <div className="text-xs text-muted-ink">{t.context}</div>
      </div>
    </div>
  );
}

export function TestimonialsMarquee() {
  const loop = [...TESTIMONIALS, ...TESTIMONIALS];
  return (
    <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div className="flex w-max gap-5 animate-marquee-x hover:[animation-play-state:paused]">
        {loop.map((t, i) => (
          <Card key={`${t.name}-${i}`} t={t} />
        ))}
      </div>
    </div>
  );
}
