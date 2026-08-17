# Booking confirmation emails via Resend

When someone completes the booking form, two emails go out:

- **You** (`opulencetransportltd@gmail.com`) get the full booking details.
- **The customer** gets a branded thank-you confirming we've received their booking and that the team will be in touch shortly.

Both sent from `bookings@opulencetransport.co.uk` through Resend.

## How it works

Today the form writes the booking straight into the database from the browser and shows the confirmation screen. Emailing can't happen there — an API key must never sit in browser code. So the send moves to a small server-side step:

1. Customer taps "Confirm booking" — the booking saves exactly as it does now.
2. The page then calls a server action with just the new booking's ID.
3. On the server, that action reads the booking row, builds both emails, and sends them through Resend.
4. The booking row is flagged as emailed, so a refresh or repeat call can never double-send.
5. Email failures are logged and never block the confirmation screen — the customer always sees their booking succeeded.

## Emails

**Admin email** — subject like `New booking — Jane Smith, 12 Sep 14:30 (Manchester Airport)`. Body: reference number, name, email, phone, trip type, pickup, stops, dropoff, date/time, return leg, passengers, luggage, vehicle, estimated price, distance, flight number, who it's for, and notes. Reply-to set to the customer so you can answer straight from the email.

**Customer email** — thank-you note confirming we've received the booking, a clean summary of what they submitted (journey, date/time, vehicle, estimate, reference), and a line that the team will contact them shortly to confirm. Reply-to set to your admin inbox.

Both use the site's look: dark ink header with the gold wordmark, serif headings, gold accents, white body for inbox compatibility — readable on mobile and in plain-text clients.

## Setup

- The Resend API key gets stored as a backend secret (you'll be prompted to paste it) — never in the code or the browser bundle.
- Sender: `bookings@opulencetransport.co.uk`, domain already verified in Resend.
- The logo is embedded via a public URL so it renders in email clients.

## Technical notes

- New server function `src/lib/booking-emails.functions.ts`, invoked from `src/routes/book.tsx` after a successful insert. It accepts only the booking UUID; it re-reads the row server-side, so nothing about the email content can be forged from the browser.
- Requires a small migration adding an `emails_sent boolean default false` column to `bookings`; the send is skipped when it's already true, which makes the endpoint safe to call repeatedly.
- Emails are rendered as inline-styled HTML strings (plus a plain-text alternative) and posted to Resend's `/emails` endpoint with the stored key. Errors log the provider's status and body for diagnosis.
- No change to booking validation, pricing, or the confirmation screen.
