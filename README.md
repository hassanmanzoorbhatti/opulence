# Opulence Transport — Chauffeur Booking Form

Premium multi-step chauffeur booking form built with React + TanStack Start + TypeScript and Resend.

## Setup

1. Rotate the Resend API key previously shared and create a fresh sending-only key.
2. Copy `.env.example` to `.env`.
3. Put the new key in `RESEND_API_KEY`.
4. Set `RESEND_FROM` to an address on your verified Resend domain.
5. Run:

```bash
npm install
npm run dev
```

## Email flow

When a customer submits a valid booking request:
- Opulence Transport receives the complete journey details.
- The customer receives a confirmation email.
- The browser receives only a success/error result; the Resend API key never reaches frontend JavaScript.

## Fleet placeholders

The four vehicle classes are editable in `src/routes/index.tsx`.
