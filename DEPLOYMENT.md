# Deployment checklist

## 1. Security first
The Resend key that was shared in chat should be revoked/rotated. Do not reuse it.
Create a new Resend key with sending access only.

## 2. Environment variables
Set these on your server/hosting provider:

RESEND_API_KEY=your_new_key
RESEND_FROM=Opulence Transport <bookings@opulencetransport.co.uk>
BOOKING_OWNER_EMAIL=opulencetransportltd@gmail.com

`bookings@opulencetransport.co.uk` is used as the sender because the opulencetransport.co.uk domain is verified. The owner Gmail address remains the booking recipient and reply address.

## 3. Install and run
npm install
npm run dev

Production build:
npm run build

## 4. Hosting requirement
This is not a static-only site because Resend must run server-side. Deploy the TanStack Start server output to a compatible Node/serverless host. Do not upload only browser files to static hosting, otherwise email submission cannot work.

## 5. Test before launch
- Submit one-way journey
- Submit return journey
- Confirm owner receives booking details
- Confirm customer receives acknowledgement
- Confirm reply-to on owner email points to customer
- Test mobile layout
- Test missing/invalid fields
