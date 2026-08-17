import { createServerFn } from '@tanstack/react-start'
import { Resend } from 'resend'
import { z } from 'zod'

const schema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(180),
  phone: z.string().trim().max(40).optional(),
  message: z.string().trim().min(10).max(2000),
})
const esc=(v:string)=>v.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#039;')
export const submitContact = createServerFn({ method:'POST' }).validator((input:unknown)=>schema.parse(input)).handler(async({data})=>{
  const apiKey=process.env.RESEND_API_KEY
  const from=process.env.RESEND_FROM
  const ownerEmail=process.env.BOOKING_OWNER_EMAIL || 'opulencetransportltd@gmail.com'
  if(!apiKey||!from) throw new Error('Email service is not configured yet.')
  const resend=new Resend(apiKey)
  const {error}=await resend.emails.send({
    from,
    to:[ownerEmail],
    replyTo:data.email,
    subject:`Website enquiry · ${data.name}`,
    html:`<div style="font-family:Arial,sans-serif;max-width:640px;margin:auto;padding:32px;color:#111"><div style="font-size:11px;letter-spacing:2px;color:#b68b40;text-transform:uppercase">Opulence Transport</div><h1 style="font-size:28px;margin:12px 0 20px">New website enquiry</h1><p><strong>Name:</strong> ${esc(data.name)}</p><p><strong>Email:</strong> ${esc(data.email)}</p>${data.phone?`<p><strong>Phone:</strong> ${esc(data.phone)}</p>`:''}<div style="margin-top:24px;padding:20px;background:#f7f7f7;border-radius:12px;line-height:1.7">${esc(data.message).replaceAll('\n','<br>')}</div></div>`
  })
  if(error) throw new Error('We could not send your message. Please try again.')
  return {success:true}
})
