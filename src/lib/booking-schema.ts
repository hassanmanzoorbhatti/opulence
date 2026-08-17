import { z } from "zod";

/** Shared validation for a submitted booking. Client-safe (no server imports). */
export const bookingInputSchema = z.object({
  trip_type: z.enum(["one_way", "return"]),
  pickup: z.string().trim().min(3).max(300),
  dropoff: z.string().trim().min(3).max(300),
  stops: z.array(z.string().trim().min(1).max(300)).max(6).default([]),
  pickup_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid pickup date"),
  pickup_time: z.string().regex(/^\d{2}:\d{2}$/, "Invalid pickup time"),
  return_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullish(),
  return_time: z.string().regex(/^\d{2}:\d{2}$/).nullish(),
  passengers: z.number().int().min(1).max(16),
  luggage: z.number().int().min(0).max(20),
  vehicle: z.string().min(1).max(60),
  passenger_name: z.string().trim().min(2).max(120),
  passenger_email: z.string().trim().email().max(200),
  passenger_phone: z.string().trim().min(7).max(40),
  flight_number: z.string().trim().max(20).nullish(),
  booking_for_someone_else: z.boolean().default(false),
  guest_name: z.string().trim().max(120).nullish(),
  guest_phone: z.string().trim().max(40).nullish(),
  notes: z.string().trim().max(2000).nullish(),
  terms_accepted: z.literal(true),
});

export type BookingInput = z.infer<typeof bookingInputSchema>;
