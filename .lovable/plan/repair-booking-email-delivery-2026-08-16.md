# Repair booking email delivery

## Confirmed current state

- Booking submission itself works: the six newest bookings are present in the database.
- None of those six bookings is marked as emailed, and none contains an error reason.
- The current booking handler catches email failures and still returns success to the browser, then separately attempts a privileged database update inside another swallowed `try/catch`. This explains why customers see confirmation while both email delivery and diagnostics can fail invisibly.
- The project currently sends directly through the explicitly requested Resend integration; no Lovable-managed sender domain is configured. This repair will keep Resend rather than switching providers.

## Implementation

1. **Make one server-side workflow authoritative**
   - Move booking creation, both email sends, and the final database insert into a server-only workflow.
   - Validate the Resend response for each recipient and retain the provider's exact status/error.
   - Send admin and customer messages sequentially, keeping bounded retry/backoff only for rate limits and temporary provider errors.

2. **Persist the real outcome without a fragile follow-up update**
   - Insert the booking once with `emails_sent` and `email_error` already set from the completed send attempt.
   - Remove the current privileged post-insert status update that can fail independently.
   - Keep a booking even when email delivery fails, so no customer request is lost.

3. **Expose failure instead of reporting a false success**
   - Return the email outcome with the booking reference.
   - Keep the booking confirmation screen, but clearly tell the customer when the automated confirmation could not be sent and provide the team contact details.
   - Add structured server logging for the booking reference, recipient type, provider status, and safe error message—never the API key.

4. **Repair retry behavior**
   - Keep the existing retry entry point for rows where `emails_sent = false`.
   - Claim retries safely, send only for the requested stored booking, and persist either success or the exact failure reason.
   - Do not automatically resend old failed bookings during page load or loop over recipients.

5. **Verify end to end**
   - Verify the configured Resend credential and verified sender address from the server runtime.
   - Submit one controlled booking and confirm: the booking reaches the confirmation screen, both Resend requests are accepted, and the database row is marked `emails_sent: true`.
   - If Resend rejects the sender, domain, credential, or recipient, confirm the precise provider response is stored in `email_error` and shown in server diagnostics rather than disappearing.

## Technical scope

- Refactor `src/lib/bookings.functions.ts` into a thin server-function wrapper backed by a server-only booking workflow.
- Update `src/lib/booking-emails.server.ts` to return structured per-recipient results and make retry status persistence reliable.
- Update `src/routes/book.tsx` only for the honest confirmation-email outcome message.
- No email queue, cron job, bulk sender, or new email database table.