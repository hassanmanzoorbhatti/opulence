import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const payload = z.object({ id: z.string().uuid() });

/**
 * Retry entry point for booking emails. `createBooking` already sends them
 * inline; this exists so a send can be re-attempted for an existing booking.
 * The `emails_sent` flag makes repeat calls a no-op.
 */
export const sendBookingEmails = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => payload.parse(input))
  .handler(async ({ data }) => {
    const { sendBookingEmailsForId } = await import("./booking-emails.server");
    return sendBookingEmailsForId(data.id);
  });
