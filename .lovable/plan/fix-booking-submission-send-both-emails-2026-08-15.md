# Fix booking submission + send both emails

## What's wrong

The booking form's final step never completes because the submit call asks the database to hand back the new booking's ID right after saving it.

The `bookings` table is deliberately locked down: the public can add a booking, but nobody on the public side can read bookings back (there is no read rule). So the save succeeds, then the "give me the ID back" part is refused, the code treats the whole thing as a failure, no confirmation screen shows, and the email step is skipped — the button just returns to its ready state.

## The fix

Move the booking save off the browser and onto the server, where it can safely read back the new record.

1. **New server function `createBooking`** in `src/lib/bookings.functions.ts`
   - Validates the whole booking payload with Zod (trip details, dates, passengers, vehicle, contact details, terms) so nothing malformed reaches the database.
   - Recomputes the estimated price and distance server-side from the shared pricing rules instead of trusting the browser's numbers.
   - Inserts the row with the privileged server client and returns `{ id }`.
   - Immediately triggers the two emails and awaits them briefly, so delivery isn't dependent on the browser staying open.

2. **Booking page (`src/routes/book.tsx`)**
   - Replaces the direct database insert with a call to `createBooking`.
   - On success: shows the confirmation screen as before, and marks the abandoned-booking record complete.
   - On failure: shows the specific reason in the error toast and logs it, instead of a generic message, so a future problem is diagnosable.

3. **Emails** — keeps the existing setup (admin notification to `opulencetransportltd@gmail.com` with reply-to the customer, plus the branded customer thank-you from `bookings@opulencetransport.co.uk`), now reliably reached because the save step finally succeeds. The one-time `emails_sent` flag stays, so retries never double-send.

4. **Verification**
   - Run the booking flow end to end in a browser against the preview, all four steps, and confirm the confirmation screen appears.
   - Check the server logs for the send result, and confirm the email provider accepted both messages.

## Technical notes

- No database migration needed: the table keeps insert-only public access, and the server function uses the service-role client, which bypasses those restrictions.
- `sendBookingEmails` stays as its own server function (called internally by `createBooking`) so it can still be retried independently.
- Price is derived server-side via `estimatePrice` from `src/lib/pricing.ts`; the client-supplied figure is ignored, closing the current gap where a browser could post any price.
