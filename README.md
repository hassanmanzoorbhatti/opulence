# Opulence Transport

{

  "phase": 1,

  "title": "Opulence Transport — Design System & Home Page",

  "objective": "Establish the full design system (colors, typography, spacing, components) and build a stunning, conversion-focused home page for a premium chauffeur service operating in Manchester and Liverpool.",

  "designSystem": {

    "colors": {

      "ink": "#0B0B0C",

      "paper": "#F7F5F0",

      "gold": "#C6A664",

      "charcoal": "#1C1C1E",

      "muted": "#8C8A85",

      "success": "#2F5D42",

      "border": "rgba(198,166,100,0.25)"

    },

    "typography": {

      "display": "Fraunces (Google Fonts) — headlines, hero text, section titles",

      "body": "Inter (Google Fonts) — body copy, forms, nav, buttons",

      "scale": "Large, confident hero type (clamp 40px-88px), generous line-height on body (1.6), wide letter-spacing on eyebrow labels (uppercase, 0.15em)"

    },

    "spacing": "Generous whitespace, 100-160px section padding on desktop, 64-80px on mobile",

    "buttons": {

      "primary": "gold fill, ink text, subtle scale-up on hover, pill or slight rounded corners",

      "secondary": "transparent with gold 1px border, gold text"

    },

    "motion": "Smooth scroll enabled site-wide. Fade + slide-up (16px) on scroll-into-view for section content. No animation on the booking form fields (keep those instant/responsive)."

  },

  "globalComponents": [

    "Sticky header: logo left, nav center (Services, Fleet, Areas, About), phone number + 'Book Now' gold button right. Transparent over hero, solid ink background on scroll.",

    "Mobile: hamburger opens full-screen dark drawer with large nav links, phone number, and a gold 'Get a Quote' button pinned at the bottom.",

    "Footer: dark ink background. Columns for Services, Fleet, Areas We Cover, Company, Contact (phone, email, WhatsApp). Licensing/registration line at the very bottom (operator licence numbers, company number — placeholder text 'Add licence details'). Social icons.",

    "Sticky mobile CTA bar: fixed bottom bar with 'Call' and 'Get a Quote' buttons, visible on scroll on mobile only."

  ],

  "homePage": {

    "sections": [

      {

        "section": "Hero",

        "layout": "Full-width, 100vh, video background (placeholder YouTube embed URL to be swapped later — use a dark luxury car / city driving loop, muted, autoplay, loop, with a dark gradient overlay from bottom for text legibility).",

        "content": {

          "eyebrow": "MANCHESTER & LIVERPOOL · CHAUFFEUR SERVICE",

          "heading": "Travel without compromise.",

          "subheading": "Private chauffeur service across Manchester and Liverpool — airport transfers, corporate travel, match days and events. Black Mercedes and Range Rover fleet, professional chauffeurs, fixed pricing.",

          "cta": "Get an instant quote",

          "position": "Bottom-left aligned text block, generous bottom padding, secondary muted line under the button: 'Or call 0161 XXX XXXX — available 7 days'"

        }

      },

      {

        "section": "Trust strip",

        "layout": "Thin horizontal band directly under hero, 3-4 icon+text items in a row (stack on mobile)",

        "items": [

          "Fixed, transparent pricing — no hidden fees",

          "Flight-tracked airport pickups, 60 min free wait",

          "Fully licensed, DBS-checked chauffeurs",

          "Manchester & Liverpool based, family-run"

        ]

      },

      {

        "section": "Intro / positioning",

        "layout": "Two-column: short editorial copy left, image of black fleet right",

        "content": "A short paragraph establishing the brand: precision, discretion, local knowledge of Manchester and Liverpool, own fleet and own chauffeurs (not a broker)."

      },

      {

        "section": "Services overview",

        "layout": "Grid of 6 cards (3x2 desktop, stacked mobile), each with icon, title, one-line description, 'Learn more' link",

        "items": [

          "Airport Transfers — Manchester & Liverpool Airport, flight-tracked",

          "Corporate Chauffeur — meetings, roadshows, client hosting",

          "Football & Stadium Transfers — City, United, Liverpool, Everton match days",

          "Concerts & Events — AO Arena and Co-Op Live",

          "Weddings — arrivals that make an entrance",

          "Hourly / As-Directed — flexible retained hire"

        ]

      },

      {

        "section": "Fleet preview",

        "layout": "Horizontal scroll / carousel of 4 vehicle cards on dark background",

        "content": "Each card: vehicle image (black), name, one-line positioning, passenger/luggage capacity, 'from £XX', 'View details' link. Pull straight from the fleet table in the plan (E-Class £45, V-Class £55, S-Class £60, Range Rover Vogue £90)."

      },

      {

        "section": "Instant quote teaser",

        "layout": "Full-width panel, paper background, embedded simplified quote form: Pickup / Drop-off / Date / Time / Passengers inputs with a 'Get my price' button that routes to the full Book Now page (full logic built in Phase 2 — for now this can submit to the booking page URL with query params).",

        "note": "This section visually should closely mirror the DM Airport Transfers step-1 form pattern the client referenced."

      },

      {

        "section": "Coverage map",

        "layout": "Two-column: static styled map or illustrated area graphic left, list of coverage points right",

        "content": "Manchester, Liverpool, Manchester Airport, Liverpool Airport, Etihad Stadium, Old Trafford, Anfield, Goodison Park/Hill Dickinson Stadium, AO Arena, Co-Op Live — each a small tag/pill linking to its future area page."

      },

      {

        "section": "Why chauffeur (comparison)",

        "layout": "Two-column comparison, 'Standard transport' vs 'Opulence' — muted/negative styling left, gold-accented/positive styling right",

        "content": "e.g. Variable driver & car / Same vetted chauffeurs & black fleet. Surge pricing / Fixed, agreed price. Reactive updates / Flight tracked, proactive communication."

      },

      {

        "section": "Testimonials",

        "layout": "3 review cards, 5-star rating, quote, name — placeholder content, structured for real Google reviews later"

      },

      {

        "section": "Final CTA",

        "layout": "Full-width dark band, centered content",

        "content": {

          "heading": "Your journey, arranged properly.",

          "subheading": "Tell us where and when — we'll confirm your chauffeur within the hour.",

          "cta": "Get an instant quote",

          "secondaryCta": "Call 0161 XXX XXXX"

        }

      }

    ]

  },

  "constraints": [

    "Use CSS variables for all colors so theme stays consistent across future phases",

    "All copy should be confident and specific, not generic 'luxury' filler — short sentences, real detail",

    "Fully responsive, mobile-first attention to the hero, quote teaser, and sticky CTA bar",

    "No placeholder Lorem Ipsum — write real draft copy for every section using the brand facts above"

  ]

}

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://opulance-transport.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/f18fe370-4132-40cd-8d34-ab426c1248bc).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
