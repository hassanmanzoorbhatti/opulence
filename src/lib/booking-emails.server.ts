/**
 * Server-only email rendering + Resend delivery for booking submissions.
 * Never import this from client code — it reads RESEND_API_KEY.
 */

export const ADMIN_EMAIL = "opulencetransportltd@gmail.com";
export const FROM_ADDRESS = "Opulence Transport <bookings@opulencetransport.co.uk>";
const LOGO_URL =
  "https://opulance-transport.lovable.app/__l5e/assets-v1/90dbfc7f-ca3b-470c-b60e-bb29c577a812/opulence-logo-white.png";
const SITE_URL = "https://opulencetransport.co.uk";
const PHONE = "07522 354260";

export interface BookingRow {
  id: string;
  created_at: string;
  trip_type: string;
  pickup: string;
  dropoff: string;
  stops: unknown;
  pickup_date: string;
  pickup_time: string;
  return_date: string | null;
  return_time: string | null;
  passengers: number;
  luggage: number;
  vehicle: string;
  estimated_price_gbp?: number | string | null;
  distance_miles?: number | string | null;
  hourly_rate_gbp?: number | null;
  passenger_name: string;
  passenger_email: string;
  passenger_phone: string;
  flight_number: string | null;
  booking_for_someone_else: boolean;
  guest_name: string | null;
  guest_phone: string | null;
  notes: string | null;
}

const INK = "#0d0d0f";
const GOLD = "#c9a961";
const BORDER = "#e6e2d9";
const MUTED = "#6b6b70";

function esc(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function ref(id: string): string {
  return id.slice(0, 8).toUpperCase();
}

function money(value: number | string): string {
  const n = typeof value === "number" ? value : Number(value);
  return Number.isFinite(n) ? `£${n.toFixed(2)}` : String(value);
}

function stopsList(stops: unknown): string[] {
  if (Array.isArray(stops)) return stops.map((s) => String(s)).filter(Boolean);
  return [];
}

function formatDate(date: string, time: string): string {
  const parsed = new Date(`${date}T${(time || "00:00").slice(0, 5)}:00`);
  if (Number.isNaN(parsed.getTime())) return `${date} ${time}`.trim();
  return parsed.toLocaleString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/London",
  });
}

function rows(pairs: [string, string | null | undefined][]): string {
  return pairs
    .filter(([, v]) => v !== null && v !== undefined && String(v).trim() !== "")
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid ${BORDER};color:${MUTED};font-size:13px;width:42%;vertical-align:top;">${esc(label)}</td>
          <td style="padding:10px 0;border-bottom:1px solid ${BORDER};color:${INK};font-size:14px;font-weight:600;vertical-align:top;">${esc(value)}</td>
        </tr>`,
    )
    .join("");
}

function shell(opts: { preview: string; heading: string; intro: string; body: string; footerNote?: string }): string {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width,initial-scale=1" /><title>${esc(opts.heading)}</title></head>
<body style="margin:0;padding:0;background-color:#ffffff;font-family:Helvetica,Arial,sans-serif;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(opts.preview)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#ffffff;">
    <tr><td align="center" style="padding:24px 12px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;border:1px solid ${BORDER};border-radius:14px;overflow:hidden;">
        <tr><td style="background-color:${INK};padding:26px 28px;text-align:center;">
          <img src="${LOGO_URL}" alt="Opulence Transport" width="170" style="display:block;margin:0 auto;width:170px;max-width:70%;height:auto;" />
        </td></tr>
        <tr><td style="padding:30px 28px 8px 28px;">
          <h1 style="margin:0 0 12px 0;font-family:Georgia,'Times New Roman',serif;font-size:23px;line-height:1.3;color:${INK};font-weight:normal;">${esc(opts.heading)}</h1>
          <p style="margin:0 0 20px 0;font-size:15px;line-height:1.6;color:${MUTED};">${opts.intro}</p>
        </td></tr>
        <tr><td style="padding:0 28px 26px 28px;">${opts.body}</td></tr>
        <tr><td style="background-color:#faf8f4;padding:20px 28px;border-top:1px solid ${BORDER};text-align:center;">
          <p style="margin:0 0 6px 0;font-size:13px;color:${MUTED};">Opulence Transport · ${PHONE} · <a href="mailto:${ADMIN_EMAIL}" style="color:${GOLD};text-decoration:none;">${ADMIN_EMAIL}</a></p>
          <p style="margin:0;font-size:12px;color:${MUTED};"><a href="${SITE_URL}" style="color:${MUTED};text-decoration:underline;">opulencetransport.co.uk</a>${opts.footerNote ? ` · ${esc(opts.footerNote)}` : ""}</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`;
}

function journeyPairs(b: BookingRow): [string, string | null | undefined][] {
  const stops = stopsList(b.stops);
  return [
    ["Reference", ref(b.id)],
    ["Trip type", b.trip_type === "return" ? "Return" : "One way"],
    ["Pickup", b.pickup],
    ["Stops", stops.length ? stops.join(" → ") : null],
    ["Dropoff", b.dropoff],
    ["Date & time", formatDate(b.pickup_date, b.pickup_time)],
    ["Return", b.return_date ? formatDate(b.return_date, b.return_time || "00:00") : null],
    ["Vehicle", b.vehicle],
    ["Passengers", String(b.passengers)],
    ["Luggage", String(b.luggage)],
    ["Hourly rate", b.hourly_rate_gbp ? `${money(b.hourly_rate_gbp)} per hour` : null],
    ["Fare", "Confirmed by our team"],
    ["Flight number", b.flight_number],
  ];
}

export function adminEmail(b: BookingRow): { subject: string; html: string; text: string } {
  const subject = `New booking — ${b.passenger_name}, ${formatDate(b.pickup_date, b.pickup_time)} (${b.pickup})`;
  const contactRows = rows([
    ["Name", b.passenger_name],
    ["Email", b.passenger_email],
    ["Phone", b.passenger_phone],
    ["Booking for someone else", b.booking_for_someone_else ? "Yes" : "No"],
    ["Passenger name", b.guest_name],
    ["Passenger phone", b.guest_phone],
  ]);
  const body = `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows(journeyPairs(b))}</table>
    <h2 style="margin:26px 0 6px 0;font-family:Georgia,'Times New Roman',serif;font-size:17px;color:${INK};font-weight:normal;">Contact</h2>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${contactRows}</table>
    ${
      b.notes
        ? `<h2 style="margin:26px 0 6px 0;font-family:Georgia,'Times New Roman',serif;font-size:17px;color:${INK};font-weight:normal;">Notes</h2>
           <p style="margin:0;padding:14px 16px;background-color:#faf8f4;border-left:3px solid ${GOLD};font-size:14px;line-height:1.6;color:${INK};">${esc(b.notes)}</p>`
        : ""
    }
    <p style="margin:26px 0 0 0;">
      <a href="mailto:${esc(b.passenger_email)}" style="display:inline-block;background-color:${GOLD};color:${INK};font-size:14px;font-weight:600;text-decoration:none;padding:12px 22px;border-radius:999px;">Reply to ${esc(b.passenger_name.split(" ")[0] || "customer")}</a>
    </p>`;

  const text = [
    `New booking — ref ${ref(b.id)}`,
    ...journeyPairs(b).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`),
    `Name: ${b.passenger_name}`,
    `Email: ${b.passenger_email}`,
    `Phone: ${b.passenger_phone}`,
    b.booking_for_someone_else ? `Passenger: ${b.guest_name ?? ""} ${b.guest_phone ?? ""}` : "",
    b.notes ? `Notes: ${b.notes}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  return {
    subject,
    text,
    html: shell({
      preview: `${b.passenger_name} · ${b.pickup} → ${b.dropoff} · ${b.vehicle}`,
      heading: "New booking request",
      intro: `Submitted ${new Date(b.created_at).toLocaleString("en-GB", { timeZone: "Europe/London" })} · reference <strong style="color:${INK};">${esc(ref(b.id))}</strong>`,
      body,
      footerNote: "Internal booking notification",
    }),
  };
}

export function customerEmail(b: BookingRow): { subject: string; html: string; text: string } {
  const first = b.passenger_name.trim().split(" ")[0] || "there";
  const body = `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows(journeyPairs(b))}</table>
    <p style="margin:24px 0 0 0;padding:16px 18px;background-color:#faf8f4;border-left:3px solid ${GOLD};font-size:14px;line-height:1.6;color:${INK};">
      This is a confirmation that we've received your details — not a final confirmation of the journey. A member of our team will contact you shortly to confirm the vehicle, chauffeur and final price.
    </p>
    <p style="margin:24px 0 0 0;font-size:14px;line-height:1.6;color:${MUTED};">
      Need to change something or travelling sooner than expected? Call us on <a href="tel:07522354260" style="color:${GOLD};text-decoration:none;">${PHONE}</a> or simply reply to this email.
    </p>`;

  const text = [
    `Hi ${first},`,
    "",
    "Thank you — we've received your booking request. Our team will contact you shortly to confirm the details.",
    "",
    `Reference: ${ref(b.id)}`,
    ...journeyPairs(b).slice(1).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`),
    "",
    `Opulence Transport · ${PHONE} · ${ADMIN_EMAIL}`,
  ].join("\n");

  return {
    subject: `Thank you — we've received your booking (ref ${ref(b.id)})`,
    text,
    html: shell({
      preview: "We've received your booking request — our team will be in touch shortly.",
      heading: `Thank you, ${first}.`,
      intro: `We've received your booking request and our team will contact you shortly to confirm everything. Your reference is <strong style="color:${INK};">${esc(ref(b.id))}</strong>.`,
      body,
    }),
  };
}

interface SendArgs {
  to: string;
  subject: string;
  html: string;
  text: string;
  replyTo: string;
}

interface ResendAccepted {
  id?: string;
}

export async function sendViaResend({ to, subject, html, text, replyTo }: SendArgs): Promise<ResendAccepted> {
  const apiKey = process.env["RESEND_API_KEY"];
  if (!apiKey) throw new Error("RESEND_API_KEY is not configured");

  // Resend allows ~2 requests/second. One retry, honouring Retry-After, is
  // enough to absorb a burst without ever dropping a booking notification.
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({ from: FROM_ADDRESS, to: [to], subject, html, text, reply_to: replyTo }),
    });

    if (response.ok) {
      const accepted = (await response.json().catch(() => ({}))) as ResendAccepted;
      console.info("[booking-emails] provider accepted", { to, messageId: accepted.id ?? "unknown" });
      return accepted;
    }

    const errorBody = await response.text();
    const retryable = response.status === 429 || response.status >= 500;
    if (!retryable || attempt === 2) {
      throw new Error(`Resend request failed [${response.status}]: ${errorBody}`);
    }
    const retryAfter = Number(response.headers.get("retry-after"));
    const waitMs = Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter * 1000 : 1200 * (attempt + 1);
    console.warn(`[booking-emails] retrying after ${waitMs}ms (${response.status})`);
    await sleep(waitMs);
  }
  throw new Error("Resend request failed after all retry attempts.");
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function sendBookingEmailsForBooking(
  booking: BookingRow,
): Promise<{ sent: boolean; reason: "ok" | "partial_failure" | "failed"; error?: string }> {
  const admin = adminEmail(booking);
  const customer = customerEmail(booking);

  const jobs: [string, () => Promise<unknown>][] = [
    [
      "admin",
      () =>
        sendViaResend({
          to: ADMIN_EMAIL,
          subject: admin.subject,
          html: admin.html,
          text: admin.text,
          replyTo: booking.passenger_email,
        }),
    ],
    [
      "customer",
      () =>
        sendViaResend({
          to: booking.passenger_email,
          subject: customer.subject,
          html: customer.html,
          text: customer.text,
          replyTo: ADMIN_EMAIL,
        }),
    ],
  ];

  const failures: string[] = [];
  for (const [label, run] of jobs) {
    try {
      await run();
    } catch (e) {
      const message = e instanceof Error ? e.message : String(e);
      console.error("[booking-emails] send failed", { reference: booking.id, recipientType: label, message });
      failures.push(`${label}: ${message}`);
    }
    // Space the two sends so a single booking never trips the per-second limit.
    await sleep(700);
  }

  if (failures.length === 0) return { sent: true, reason: "ok" };
  return {
    sent: false,
    reason: failures.length === jobs.length ? "failed" : "partial_failure",
    error: failures.join(" | "),
  };
}

/**
 * Loads a booking, claims it (so retries can't double-send) and sends the
 * admin notification plus the customer thank-you.
 */
export async function sendBookingEmailsForId(
  id: string,
): Promise<{ sent: boolean; reason: "ok" | "not_found" | "lookup_failed" | "already_sent" | "partial_failure" }> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

  const { data: booking, error } = await supabaseAdmin
    .from("bookings")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    console.error("[booking-emails] lookup failed", error);
    return { sent: false, reason: "lookup_failed" };
  }
  if (!booking) return { sent: false, reason: "not_found" };
  if (booking.emails_sent) return { sent: false, reason: "already_sent" };

  const { data: claimed, error: claimErr } = await supabaseAdmin
    .from("bookings")
    .update({ emails_sent: true })
    .eq("id", booking.id)
    .eq("emails_sent", false)
    .select("id")
    .maybeSingle();
  if (claimErr) {
    console.error("[booking-emails] retry claim failed", { reference: id, message: claimErr.message });
    return { sent: false, reason: "lookup_failed" };
  }
  if (!claimed) return { sent: false, reason: "already_sent" };

  const result = await sendBookingEmailsForBooking({
    ...booking,
    hourly_rate_gbp: booking.estimated_price_gbp == null ? null : Number(booking.estimated_price_gbp),
  });
  if (!result.sent) {
    // Release the claim and record why, so it can be retried and seen.
    const { error: releaseError } = await supabaseAdmin
      .from("bookings")
      .update({ emails_sent: false, email_error: result.error ?? "unknown" })
      .eq("id", booking.id);
    if (releaseError) {
      console.error("[booking-emails] retry failure status not saved", {
        reference: id,
        message: releaseError.message,
      });
    }
    return { sent: false, reason: "partial_failure" };
  }

  const { error: completionError } = await supabaseAdmin
    .from("bookings")
    .update({ email_error: null })
    .eq("id", booking.id);
  if (completionError) {
    console.error("[booking-emails] retry success status not saved", {
      reference: id,
      message: completionError.message,
    });
  }
  return { sent: true, reason: "ok" };
}

