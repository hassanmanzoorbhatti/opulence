# Fix the stuck "Confirm booking" button

## What I verified

- Bookings **are** being saved. The eight most recent rows include several from this morning, and the newest (10:58 UTC) is stored with both emails sent successfully.
- The server log for that same booking shows both messages accepted by the email provider and the workflow logging `completed`.
- So the server side finishes its work while the browser stays on the confirm step and shows no error. The failure is on the response/handling path between the server and the page, not in saving or emailing.
- Several earlier rows are stored with `emails_sent = false` and **no** recorded reason, so failures on that path are still invisible.

The exact break between "server finished" and "browser never advanced" is not yet proven, so step 1 is to prove it rather than guess.

## Plan

1. **Reproduce and capture the real response**
   - Drive the booking form end to end in a real browser against the preview.
   - Record the submit request's HTTP status, response body, and any console error.
   - This tells us definitively whether the browser gets a 500/HTML error page, a response it cannot parse, or no response at all (request still pending when the user gives up).

2. **Make submission fast and independent of email**
   - Save the booking first and return the reference to the browser immediately.
   - Send the two emails after the booking is safely stored, so provider slowness, rate-limit waits, or a provider outage can never hold the confirm button or fail the submission.
   - Record the real send outcome (success or the exact provider error) on the booking row so nothing fails silently again.

3. **Never leave the button silently doing nothing**
   - Remove the early return that quietly aborts submission when no vehicle is resolved; show a clear message instead.
   - Add a timeout so a hung request surfaces a visible retry message rather than an endless spinner.
   - Show the booking reference and a "we couldn't email you automatically" note when email delivery did not succeed, instead of blocking the confirmation screen.

4. **Verify**
   - Run one controlled booking through the browser and confirm: the confirmation screen appears, the row is stored, the row records the true email outcome, and both inboxes receive the message.
   - Confirm the same behaviour in a production build so the deployed site matches the preview.

## Technical scope

- `src/lib/booking-workflow.server.ts` — insert first, then email; persist the true per-recipient outcome.
- `src/lib/booking-emails.server.ts` — return structured results already in place; adjust status persistence for the new order.
- `src/routes/book.tsx` — remove the silent early return, add a submit timeout with a visible error, keep the confirmation screen honest about email status.
- No schema change, no new table, no email queue.
