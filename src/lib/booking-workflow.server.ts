import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import type { BookingInput } from "./booking-schema";
import { FLEET } from "./fleet";
import { sendBookingEmailsForBooking } from "./booking-emails.server";

function createPublicServerClient() {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"] ?? process.env["SUPABASE_ANON_KEY"];
  if (!url || !key) throw new Error("Booking service is not configured.");

  return createClient<Database>(url, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) {
          headers.delete("Authorization");
        }
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
}

export async function createBookingWorkflow(data: BookingInput) {
  const vehicle = FLEET.find((item) => item.key === data.vehicle);
  if (!vehicle) throw new Error("Unknown vehicle selected.");

  const id = crypto.randomUUID();
  const hourlyRate = vehicle.from;
  const booking = {
    id,
    created_at: new Date().toISOString(),
    trip_type: data.trip_type,
    pickup: data.pickup,
    dropoff: data.dropoff,
    stops: data.stops,
    pickup_date: data.pickup_date,
    pickup_time: data.pickup_time,
    return_date: data.trip_type === "return" ? data.return_date ?? null : null,
    return_time: data.trip_type === "return" ? data.return_time ?? null : null,
    passengers: data.passengers,
    luggage: data.luggage,
    vehicle: vehicle.name,
    estimated_price_gbp: hourlyRate,
    distance_miles: null,
    passenger_name: data.passenger_name,
    passenger_email: data.passenger_email,
    passenger_phone: data.passenger_phone,
    flight_number: data.flight_number ?? null,
    booking_for_someone_else: data.booking_for_someone_else,
    guest_name: data.booking_for_someone_else ? data.guest_name ?? null : null,
    guest_phone: data.booking_for_someone_else ? data.guest_phone ?? null : null,
    notes: data.notes ?? null,
  };

  // 1. Save the booking first so a slow or failing email provider can never
  //    lose a customer request.
  const { error } = await createPublicServerClient().from("bookings").insert({
    ...booking,
    emails_sent: false,
    email_error: null,
  });

  if (error) {
    console.error("[create-booking] insert failed", { reference: id, message: error.message });
    throw new Error(error.message || "Could not save the booking.");
  }

  // 2. Send the notifications, bounded so the browser is never left waiting.
  let emailResult: Awaited<ReturnType<typeof sendBookingEmailsForBooking>>;
  try {
    emailResult = await withTimeout(
      sendBookingEmailsForBooking({ ...booking, hourly_rate_gbp: hourlyRate }),
      20_000,
    );
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    console.error("[create-booking] email step failed", { reference: id, message });
    emailResult = { sent: false, reason: "failed", error: message };
  }

  // 3. Record the real outcome (best effort — never block the confirmation).
  await recordEmailOutcome(id, emailResult);

  console.info("[create-booking] completed", {
    reference: id,
    emailsSent: emailResult.sent,
    emailReason: emailResult.reason,
  });

  return {
    id,
    hourlyRate,
    emailed: emailResult.sent,
  };
}
function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error(`Email provider timed out after ${ms}ms`)), ms),
    ),
  ]);
}

async function recordEmailOutcome(
  id: string,
  result: { sent: boolean; reason: string; error?: string },
): Promise<void> {
  try {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("bookings")
      .update({
        emails_sent: result.sent,
        email_error: result.sent ? null : result.error ?? result.reason,
      })
      .eq("id", id);
    if (error) throw new Error(error.message);
  } catch (e) {
    // Status tracking is diagnostic only — the booking is already saved.
    console.error("[create-booking] could not record email status", {
      reference: id,
      emailsSent: result.sent,
      emailReason: result.reason,
      emailError: result.error,
      message: e instanceof Error ? e.message : String(e),
    });
  }
}
