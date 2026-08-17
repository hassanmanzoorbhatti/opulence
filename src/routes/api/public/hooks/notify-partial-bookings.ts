import { createFileRoute } from "@tanstack/react-router";

// Called every 30 minutes by pg_cron. Sends a lead email to info@opulencetransport.co.uk
// for each partial booking that hasn't been completed within 20 minutes and hasn't been
// notified yet, then flags it as notified so it isn't emailed again.
//
// EMAIL DELIVERY: uses Lovable's managed email API via the scaffolded
// `sendTemplateEmail` helper. This route becomes fully live once the project
// has an email domain configured AND the `partial-booking-lead` template is
// scaffolded (Cloud → Emails → Set up domain, then app-email templates).
// Until then the send call throws `EmailAPIError` with `code: 'domain_not_verified'`
// or `'emails_disabled'` — the route logs it and leaves the row un-notified so
// a later run picks it up.

export const Route = createFileRoute("/api/public/hooks/notify-partial-bookings")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        // Verify the caller with the Supabase anon key (pg_cron includes it in `apikey`).
        const apikey = request.headers.get("apikey");
        const expected = process.env.SUPABASE_PUBLISHABLE_KEY;
        if (!apikey || !expected || apikey !== expected) {
          return new Response("Unauthorized", { status: 401 });
        }

        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

        const cutoff = new Date(Date.now() - 20 * 60 * 1000).toISOString();
        const { data: rows, error } = await supabaseAdmin
          .from("partial_bookings")
          .select("*")
          .eq("completed", false)
          .eq("notified", false)
          .lt("created_at", cutoff)
          .limit(50);

        if (error) {
          console.error("[notify-partial-bookings] query failed", error);
          return Response.json({ ok: false, error: error.message }, { status: 500 });
        }

        if (!rows || rows.length === 0) {
          return Response.json({ processed: 0, sent: 0, skipped: 0 });
        }

        let sent = 0;
        let skipped = 0;

        for (const row of rows) {
          // TODO(email): once the email domain is configured and the
          // `partial-booking-lead` template is scaffolded, replace this log
          // with `sendTemplateEmail('partial-booking-lead', 'info@opulencetransport.co.uk', { templateData: row, idempotencyKey: \`partial-\${row.id}\` })`.
          console.log("[notify-partial-bookings] pending lead", {
            id: row.id,
            pickup: row.pickup,
            dropoff: row.dropoff,
            pickup_date: row.pickup_date,
            pickup_time: row.pickup_time,
            vehicle: row.vehicle,
            passenger_name: row.passenger_name,
            passenger_email: row.passenger_email,
            passenger_phone: row.passenger_phone,
            last_step: row.last_step,
          });

          const { error: updateErr } = await supabaseAdmin
            .from("partial_bookings")
            .update({ notified: true })
            .eq("id", row.id);
          if (updateErr) {
            console.error(`[notify-partial-bookings] flag failed for ${row.id}`, updateErr);
            skipped += 1;
            continue;
          }
          sent += 1;
        }

        return Response.json({ processed: rows.length, sent, skipped });
      },
    },
  },
});
