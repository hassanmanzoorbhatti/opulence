import { createServerFn } from '@tanstack/react-start'
import { Resend } from 'resend'
import { z } from 'zod'

const bookingSchema = z.object({
  tripType: z.enum(['one-way', 'return']),
  pickup: z.string().trim().min(3).max(180),
  destination: z.string().trim().min(3).max(180),
  pickupDate: z.string().min(1),
  pickupTime: z.string().min(1),
  returnDate: z.string().optional(),
  returnTime: z.string().optional(),
  passengers: z.number().int().min(1).max(16),
  luggage: z.number().int().min(0).max(20),
  flightNumber: z.string().trim().max(30).optional(),
  notes: z.string().trim().max(1000).optional(),
  vehicle: z.string().trim().min(1).max(80),
  fullName: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(180),
  phone: z.string().trim().min(6).max(40),
  website: z.string().max(0).optional(),
})

export type BookingInput = z.infer<typeof bookingSchema>

const esc = (value?: string | number) =>
  String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;')

function bookingReference() {
  const now = new Date()
  const stamp = now.toISOString().slice(0, 10).replaceAll('-', '')
  const random = Math.random().toString(36).slice(2, 7).toUpperCase()
  return `OP-${stamp}-${random}`
}

function detailRow(label: string, value?: string | number) {
  if (value === undefined || value === null || value === '') return ''
  return `<tr><td style="padding:10px 0;color:#777777;font-size:13px;width:38%;vertical-align:top">${esc(label)}</td><td style="padding:10px 0;color:#171717;font-size:14px;font-weight:600;vertical-align:top">${esc(value)}</td></tr>`
}

function emailShell(content: string) {
  return `<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,Helvetica,sans-serif;color:#171717"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f4f4f4;padding:30px 12px"><tr><td align="center"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;background:#ffffff;border:1px solid #e8e8e8;border-radius:16px;overflow:hidden"><tr><td style="padding:27px 28px 18px;border-bottom:1px solid #eeeeee"><div style="font-size:11px;letter-spacing:3px;color:#ad8136;text-transform:uppercase">Opulence Transport</div></td></tr><tr><td style="padding:30px 28px">${content}</td></tr><tr><td style="padding:20px 28px;border-top:1px solid #eeeeee;color:#888;font-size:11px;line-height:1.6">Private chauffeur booking request · Opulence Transport</td></tr></table></td></tr></table></body></html>`
}

export const submitBooking = createServerFn({ method: 'POST' })
  .validator((input: unknown) => bookingSchema.parse(input))
  .handler(async ({ data }) => {
    // Honeypot: bots often fill hidden website fields.
    if (data.website) return { success: true, reference: bookingReference() }

    if (data.tripType === 'return' && (!data.returnDate || !data.returnTime)) {
      throw new Error('Please provide the return date and time.')
    }

    const apiKey = process.env.RESEND_API_KEY
    const from = process.env.RESEND_FROM
    const ownerEmail = process.env.BOOKING_OWNER_EMAIL || 'opulencetransportltd@gmail.com'

    if (!apiKey || !from) {
      console.error('Missing RESEND_API_KEY or RESEND_FROM environment variable')
      throw new Error('Email service is not configured yet.')
    }

    const reference = bookingReference()
    const resend = new Resend(apiKey)

    const rows = [
      detailRow('Booking reference', reference),
      detailRow('Journey', data.tripType === 'return' ? 'Return' : 'One way'),
      detailRow('Pickup', data.pickup),
      detailRow('Destination', data.destination),
      detailRow('Pickup date', data.pickupDate),
      detailRow('Pickup time', data.pickupTime),
      data.tripType === 'return' ? detailRow('Return date', data.returnDate) : '',
      data.tripType === 'return' ? detailRow('Return time', data.returnTime) : '',
      detailRow('Vehicle', data.vehicle),
      detailRow('Passengers', data.passengers),
      detailRow('Luggage', data.luggage),
      detailRow('Flight number', data.flightNumber),
      detailRow('Customer', data.fullName),
      detailRow('Email', data.email),
      detailRow('Phone', data.phone),
      detailRow('Notes', data.notes),
    ].join('')

    const ownerHtml = emailShell(`
      <div style="font-size:12px;color:#c9a85c;text-transform:uppercase;letter-spacing:2px;margin-bottom:10px">New booking request</div>
      <h1 style="font-size:28px;line-height:1.2;margin:0 0 12px;color:#171717">A new chauffeur journey has arrived.</h1>
      <p style="margin:0 0 24px;color:#666666;font-size:14px;line-height:1.7">Please review the journey details below and contact the passenger to confirm availability and pricing.</p>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-top:1px solid #eeeeee">${rows}</table>
    `)

    const customerHtml = emailShell(`
      <div style="font-size:12px;color:#c9a85c;text-transform:uppercase;letter-spacing:2px;margin-bottom:10px">Request received</div>
      <h1 style="font-size:28px;line-height:1.2;margin:0 0 12px;color:#171717">Thank you, ${esc(data.fullName)}.</h1>
      <p style="margin:0 0 20px;color:#666666;font-size:14px;line-height:1.7">We have received your chauffeur booking request. Our team will review the journey and contact you shortly to confirm availability and pricing.</p>
      <div style="padding:16px 18px;border:1px solid #eadfc8;background:#fffaf0;border-radius:12px;margin:22px 0"><div style="font-size:11px;color:#9a712c;text-transform:uppercase;letter-spacing:2px">Booking reference</div><div style="font-size:19px;color:#171717;font-weight:700;margin-top:6px">${esc(reference)}</div></div>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-top:1px solid #eeeeee">
        ${detailRow('Pickup', data.pickup)}
        ${detailRow('Destination', data.destination)}
        ${detailRow('Date', data.pickupDate)}
        ${detailRow('Time', data.pickupTime)}
        ${detailRow('Vehicle', data.vehicle)}
      </table>
      <p style="margin:24px 0 0;color:#777;font-size:12px;line-height:1.7">This is a request acknowledgement, not a final booking confirmation. Your journey is confirmed only after Opulence Transport contacts you.</p>
    `)

    const [{ error: ownerError }, { error: customerError }] = await Promise.all([
      resend.emails.send({
        from,
        to: [ownerEmail],
        replyTo: data.email,
        subject: `New Chauffeur Request · ${reference} · ${data.fullName}`,
        html: ownerHtml,
      }),
      resend.emails.send({
        from,
        to: [data.email],
        replyTo: ownerEmail,
        subject: `We received your booking request · ${reference}`,
        html: customerHtml,
      }),
    ])

    if (ownerError) {
      console.error('Owner email failed', ownerError)
      throw new Error('We could not submit your booking request. Please try again.')
    }

    if (customerError) {
      // The booking is still considered received if the critical owner notification succeeded.
      console.error('Customer confirmation email failed', customerError)
    }

    return { success: true, reference }
  })
