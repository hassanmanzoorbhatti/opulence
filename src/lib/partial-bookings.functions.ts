import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const savePayload = z.object({
  id: z.string().uuid().optional(),
  client_token: z.string().min(8).max(128),
  last_step: z.number().int().min(1).max(4),
  trip_type: z.string().max(20).nullish(),
  pickup: z.string().max(500).nullish(),
  dropoff: z.string().max(500).nullish(),
  stops: z.array(z.string().max(500)).max(10).default([]),
  pickup_date: z.string().max(20).nullish(),
  pickup_time: z.string().max(20).nullish(),
  return_date: z.string().max(20).nullish(),
  return_time: z.string().max(20).nullish(),
  passengers: z.number().int().min(0).max(20).nullish(),
  luggage: z.number().int().min(0).max(20).nullish(),
  vehicle: z.string().max(100).nullish(),
  estimated_price_gbp: z.number().nullish(),
  distance_miles: z.number().nullish(),
  passenger_name: z.string().max(200).nullish(),
  passenger_email: z.string().max(255).nullish(),
  passenger_phone: z.string().max(50).nullish(),
  flight_number: z.string().max(50).nullish(),
  booking_for_someone_else: z.boolean().optional(),
  guest_name: z.string().max(200).nullish(),
  guest_phone: z.string().max(50).nullish(),
  notes: z.string().max(2000).nullish(),
});

export const savePartialBooking = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => savePayload.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { id, client_token, ...fields } = data;

    if (id) {
      const { data: row, error: fetchErr } = await supabaseAdmin
        .from("partial_bookings")
        .select("id, client_token, completed")
        .eq("id", id)
        .maybeSingle();
      if (fetchErr) throw fetchErr;
      if (row && row.client_token === client_token && !row.completed) {
        const { error } = await supabaseAdmin
          .from("partial_bookings")
          .update(fields)
          .eq("id", id);
        if (error) throw error;
        return { id };
      }
    }

    const { data: inserted, error } = await supabaseAdmin
      .from("partial_bookings")
      .insert({ client_token, ...fields })
      .select("id")
      .single();
    if (error) throw error;
    return { id: inserted.id };
  });

const completePayload = z.object({
  id: z.string().uuid(),
  client_token: z.string().min(8).max(128),
});

export const markPartialBookingComplete = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => completePayload.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("partial_bookings")
      .update({ completed: true, notified: true })
      .eq("id", data.id)
      .eq("client_token", data.client_token);
    if (error) throw error;
    return { ok: true };
  });
