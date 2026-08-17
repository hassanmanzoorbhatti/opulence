# Opulence Transport — Premium Bright Redesign

This build combines the existing Opulence Transport website with the new multi-step TanStack Start booking system.

## Design direction
- Bright white / #f7f7f7 section rhythm
- Black typography with restrained gold accents
- Inter + Fraunces typography
- Desktop H1 capped around 45px; mobile around 33px
- 1300px maximum content width
- 15px mobile gutters
- 9–10px button/control radius
- Framer Motion reveal transitions with reduced-motion support
- Benefit-led copy and simplified navigation

## Booking flow
Journey → Details → Vehicle → Contact → Review → Confirmation

The home quick-quote form pre-fills pickup, destination, date, time and passenger count in the full booking form.

Two emails are sent through Resend:
1. Owner booking notification
2. Customer acknowledgement

Contact enquiries also use Resend server-side.

## Vercel environment variables
Add these in Vercel > Project > Settings > Environment Variables:

- `RESEND_API_KEY`
- `RESEND_FROM` (example: `Opulence Transport <bookings@opulencetransport.co.uk>`)
- `BOOKING_OWNER_EMAIL` (example: `opulencetransportltd@gmail.com`)

Do not commit a real `.env` file or Resend API key.

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

The project includes `vercel.json` and a Nitro/TanStack Start Vite setup for server functions.

## Images
The current build reuses the supplied website image library as replaceable placeholders. Images are imported locally, so you can replace assets later without changing the layout system.
