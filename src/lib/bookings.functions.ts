import { createServerFn } from "@tanstack/react-start";
import { bookingInputSchema } from "./booking-schema";

export const createBooking = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => bookingInputSchema.parse(input))
  .handler(async ({ data }) => {
    const { createBookingWorkflow } = await import("./booking-workflow.server");
    return createBookingWorkflow(data);
  });
