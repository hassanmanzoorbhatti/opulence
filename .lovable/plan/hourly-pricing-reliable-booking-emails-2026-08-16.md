# Hourly pricing + reliable booking emails

## 1. Stop quoting distance and a total price

Right now the site guesses the mileage between two places from a short keyword list (Manchester, Liverpool, a few airports). Anything outside that list silently falls back to 12 miles, so a Birmingham run gets priced like a city hop. That's worse than showing no price.

New behaviour: every price on the site becomes an **hourly rate** for the vehicle, and the total is confirmed by your team after the booking comes in.

- Fleet cards, vehicle pages, area pages and the booking step 2 chooser show **"From £45 per hour"** (E-Class £45, V-Class £55, S-Class £60, Range Rover Vogue £90 — the numbers already on the site, now labelled per hour). No minimum-hire line.
- Booking step 2 no longer computes a per-journey price; each vehicle shows its hourly rate plus seats/luggage so the customer still picks on capacity.
- Booking step 4 summary drops the big "£X" figure and the distance, replaced by the chosen vehicle's hourly rate and a line: "Your final fare is confirmed by our team once we've reviewed your journey."
- The confirmation screen drops the price figure too.
- Wording that promises "instant fixed price" / "a price in seconds" (home hero band, book page intro, areas pages, page descriptions) is rewritten to "instant response" / "a fixed quote confirmed within the hour".
- The pricing helper keeps only the airport detection used to show the flight-number field; the mileage guessing and per-mile total are removed.
- Emails and the saved booking record no longer carry an estimated price or distance; the emails show the vehicle and its hourly rate instead.
- Structured data on vehicle pages is updated to advertise an hourly unit price rather than a flat fare.

## 2. Why the later booking emails stopped

Four bookings were submitted after the one that emailed successfully, and all four are recorded in the database — so the form is working; only the email step is failing, silently.

Two problems in the send path:

- **Both emails fire at the same instant.** Resend allows two requests per second per account; firing the admin and customer messages together sits exactly on that limit and the second one gets rejected with a rate-limit error on repeat submissions. Rapid consecutive test bookings make this much more likely — which matches what happened.
- **Failures are invisible.** If a send is rejected, the code writes a line to the server console and returns success anyway. Nothing is recorded against the booking, so there's no way to see which bookings failed or to re-send them.

### The fix

- Send the two emails **one after the other**, with a short gap, and retry once on a rate-limit rejection (honouring the wait time Resend asks for). This alone removes the cause.
- Record the outcome on the booking row: `emails_sent` is set to true only when both messages are accepted, and the failure reason is stored so failed sends are visible in the database rather than lost in a log.
- Keep the existing retry entry point working, so a booking whose emails failed can be re-sent without creating a duplicate.
- Verify by submitting a test booking end to end and confirming both messages are accepted, then checking the row is flagged.

## Technical notes

- `src/lib/pricing.ts`: keep `isAirport`; remove `estimateMiles`, `estimatePrice` and the anchor table. Add `hourlyRate` derived from the fleet's existing `from` values (renamed to `perHour` in `src/lib/fleet.ts`).
- `src/routes/book.tsx`, `fleet.index.tsx`, `fleet.$slug.tsx`, `areas.$slug.tsx`, `index.tsx`, `contact.tsx`, `components/site/QuoteTeaserForm.tsx`: swap price display for the hourly rate and update copy.
- `src/lib/bookings.functions.ts`: stop recomputing a price; write `estimated_price_gbp`/`distance_miles` as null. Requires a small migration making `estimated_price_gbp` nullable (it's currently NOT NULL) and adding a nullable `email_error` text column.
- `src/lib/booking-emails.server.ts`: sequential sends with a 600ms spacing and one 429-aware retry; `sendBookingEmailsForBooking` returns a detailed result; `createBooking` persists `emails_sent` / `email_error` via the public client is not possible (insert-only), so the flag update moves into the server function using the same insert payload — the row is inserted once, after the emails resolve, with the final flag values. Booking data is unchanged for the customer either way.
- Journey rows in both email templates lose "Distance" and "Estimated price" and gain "Hourly rate".
