import { createFileRoute } from '@tanstack/react-router'
import { useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Mail,
  MapPin,
  Phone,
  Plane,
  ShieldCheck,
  Sparkles,
  UserRound,
  UsersRound,
} from 'lucide-react'
import { submitBooking, type BookingInput } from '@/server/booking.functions'
import { SiteHeader } from '@/components/site/SiteHeader'
import { SiteFooter } from '@/components/site/SiteFooter'

type BookingSearch = {
  pickup?: string
  dropoff?: string
  date?: string
  time?: string
  pax?: string
}

export const Route = createFileRoute('/book')({
  validateSearch: (search: Record<string, unknown>): BookingSearch => ({
    pickup: typeof search.pickup === 'string' ? search.pickup : undefined,
    dropoff: typeof search.dropoff === 'string' ? search.dropoff : undefined,
    date: typeof search.date === 'string' ? search.date : undefined,
    time: typeof search.time === 'string' ? search.time : undefined,
    pax: typeof search.pax === 'string' ? search.pax : undefined,
  }),
  component: BookingPage,
})

type FormState = BookingInput

type Fleet = {
  name: string
  label: string
  passengers: number
  luggage: number
  description: string
}

const fleets: Fleet[] = [
  {
    name: 'Mercedes E-Class',
    label: 'Business',
    passengers: 3,
    luggage: 2,
    description: 'Refined comfort for airport transfers and executive travel.',
  },
  {
    name: 'Mercedes S-Class',
    label: 'Premium',
    passengers: 3,
    luggage: 2,
    description: 'A more elevated cabin for discreet, effortless journeys.',
  },
  {
    name: 'Range Rover Vogue',
    label: 'Signature',
    passengers: 3,
    luggage: 2,
    description: 'Commanding comfort and presence for premium journeys and special occasions.',
  },
  {
    name: 'Mercedes V-Class',
    label: 'Group',
    passengers: 7,
    luggage: 6,
    description: 'Generous space for families, groups and extra luggage.',
  },
]

const initialForm: FormState = {
  tripType: 'one-way',
  pickup: '',
  destination: '',
  pickupDate: '',
  pickupTime: '',
  returnDate: '',
  returnTime: '',
  passengers: 1,
  luggage: 1,
  flightNumber: '',
  notes: '',
  vehicle: 'Mercedes E-Class',
  fullName: '',
  email: '',
  phone: '',
  website: '',
}

const steps = ['Journey', 'Details', 'Vehicle', 'Contact', 'Review']

function BookingPage() {
  const search = Route.useSearch()
  const [step, setStep] = useState(0)
  const [form, setForm] = useState<FormState>(() => ({
    ...initialForm,
    pickup: search.pickup ?? '',
    destination: search.dropoff ?? '',
    pickupDate: search.date ?? '',
    pickupTime: search.time ?? '',
    passengers: Math.min(8, Math.max(1, Number.parseInt(search.pax ?? '1', 10) || 1)),
  }))
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [reference, setReference] = useState('')

  const selectedFleet = useMemo(
    () => fleets.find((fleet) => fleet.name === form.vehicle) ?? fleets[0],
    [form.vehicle],
  )

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((current) => ({ ...current, [key]: value }))
    setError('')
  }

  const validateStep = () => {
    if (step === 0) {
      if (!form.pickup.trim() || !form.destination.trim() || !form.pickupDate || !form.pickupTime) {
        return 'Please complete your pickup, destination, date and time.'
      }
      if (form.tripType === 'return' && (!form.returnDate || !form.returnTime)) {
        return 'Please add your return date and time.'
      }
    }
    if (step === 2 && !form.vehicle) return 'Please select a vehicle.'
    if (step === 3) {
      if (!form.fullName.trim() || !form.email.trim() || !form.phone.trim()) {
        return 'Please complete your contact information.'
      }
      if (!/^\S+@\S+\.\S+$/.test(form.email)) return 'Please enter a valid email address.'
    }
    return ''
  }

  const next = () => {
    const validationError = validateStep()
    if (validationError) {
      setError(validationError)
      return
    }
    setStep((current) => Math.min(current + 1, steps.length - 1))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const back = () => {
    setError('')
    setStep((current) => Math.max(current - 1, 0))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const submit = async () => {
    const validationError = validateStep()
    if (validationError) {
      setError(validationError)
      return
    }

    setSubmitting(true)
    setError('')
    try {
      const result = await submitBooking({ data: form })
      if (result.success) setReference(result.reference)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (reference) {
    return (
      <main className="site-shell success-page">
        <SiteHeader variant="solid" />
        <section className="success-card glass-card">
          <div className="success-icon"><CheckCircle2 size={26} /></div>
          <p className="eyebrow">Request received</p>
          <h1>Your journey starts here.</h1>
          <p className="lead">Thank you, {form.fullName}. We’ve received your chauffeur request and sent a confirmation to {form.email}.</p>
          <div className="reference-box">
            <span>Booking reference</span>
            <strong>{reference}</strong>
          </div>
          <p className="success-note">Our team will review your journey and contact you shortly to confirm availability and pricing.</p>
          <button className="button button-primary" onClick={() => { setForm(initialForm); setStep(0); setReference('') }}>
            Make another request <ArrowRight size={17} />
          </button>
        </section>
        <SiteFooter />
      </main>
    )
  }

  return (
    <main className="site-shell">
      <SiteHeader variant="solid" />

      <section className="booking-layout">
        <aside className="intro-panel">
          <div>
            <p className="eyebrow">Private chauffeur service</p>
            <h1>Travel beautifully.<br /><span>Arrive effortlessly.</span></h1>
            <p className="intro-copy">Share the journey once. We’ll organise the right car, timing and chauffeur around you — without the usual back-and-forth.</p>
          </div>

          <div className="trust-list">
            <div><ShieldCheck size={17} /><span>Professional chauffeurs</span></div>
            <div><Clock3 size={17} /><span>24/7 booking requests</span></div>
            <div><Sparkles size={17} /><span>Premium fleet</span></div>
          </div>
        </aside>

        <section className="booking-panel glass-card">
          <Progress step={step} />

          <div className="form-body">
            {step === 0 && <JourneyStep form={form} update={update} />}
            {step === 1 && <DetailsStep form={form} update={update} />}
            {step === 2 && <VehicleStep form={form} update={update} />}
            {step === 3 && <ContactStep form={form} update={update} />}
            {step === 4 && <ReviewStep form={form} fleet={selectedFleet} />}
          </div>

          {error && <div className="form-error" role="alert">{error}</div>}

          <div className="form-actions">
            {step > 0 ? (
              <button type="button" className="button button-ghost" onClick={back} disabled={submitting}>
                <ArrowLeft size={17} /> Back
              </button>
            ) : <div />}

            {step < steps.length - 1 ? (
              <button type="button" className="button button-primary" onClick={next}>
                Continue <ArrowRight size={17} />
              </button>
            ) : (
              <button type="button" className="button button-primary" onClick={submit} disabled={submitting}>
                {submitting ? <span className="spinner" /> : <Check size={17} />}
                {submitting ? 'Sending request…' : 'Submit booking request'}
              </button>
            )}
          </div>
        </section>
      </section>

      <SiteFooter />
    </main>
  )
}

function Progress({ step }: { step: number }) {
  return (
    <div className="progress-wrap">
      <div className="progress-meta"><span>Step {step + 1} of {steps.length}</span><strong>{steps[step]}</strong></div>
      <div className="progress-track"><span style={{ width: `${((step + 1) / steps.length) * 100}%` }} /></div>
      <div className="progress-labels">
        {steps.map((item, index) => <span key={item} className={index <= step ? 'active' : ''}>{index + 1}</span>)}
      </div>
    </div>
  )
}

function SectionHeading({ kicker, title, description }: { kicker: string; title: string; description: string }) {
  return (
    <div className="section-heading">
      <p>{kicker}</p>
      <h2>{title}</h2>
      <span>{description}</span>
    </div>
  )
}

function JourneyStep({ form, update }: StepProps) {
  return (
    <>
      <SectionHeading kicker="Your journey" title="Where can we take you?" description="Share the essentials first. You can review everything before submitting." />

      <div className="segmented">
        <button className={form.tripType === 'one-way' ? 'active' : ''} onClick={() => update('tripType', 'one-way')} type="button">One way</button>
        <button className={form.tripType === 'return' ? 'active' : ''} onClick={() => update('tripType', 'return')} type="button">Return</button>
      </div>

      <div className="field-grid">
        <Field label="Pickup address" icon={<MapPin size={17} />} className="full">
          <input value={form.pickup} onChange={(e) => update('pickup', e.target.value)} placeholder="Enter pickup location" autoComplete="street-address" />
        </Field>
        <Field label="Destination" icon={<MapPin size={17} />} className="full">
          <input value={form.destination} onChange={(e) => update('destination', e.target.value)} placeholder="Enter destination" />
        </Field>
        <Field label="Pickup date" icon={<CalendarDays size={17} />}>
          <input type="date" value={form.pickupDate} min={new Date().toISOString().split('T')[0]} onChange={(e) => update('pickupDate', e.target.value)} />
        </Field>
        <Field label="Pickup time" icon={<Clock3 size={17} />}>
          <input type="time" value={form.pickupTime} onChange={(e) => update('pickupTime', e.target.value)} />
        </Field>

        {form.tripType === 'return' && (
          <>
            <Field label="Return date" icon={<CalendarDays size={17} />}>
              <input type="date" value={form.returnDate} min={form.pickupDate || new Date().toISOString().split('T')[0]} onChange={(e) => update('returnDate', e.target.value)} />
            </Field>
            <Field label="Return time" icon={<Clock3 size={17} />}>
              <input type="time" value={form.returnTime} onChange={(e) => update('returnTime', e.target.value)} />
            </Field>
          </>
        )}
      </div>
    </>
  )
}

function DetailsStep({ form, update }: StepProps) {
  return (
    <>
      <SectionHeading kicker="Journey details" title="A little more context." description="This helps us recommend the right chauffeur and vehicle for your journey." />
      <div className="field-grid">
        <Field label="Passengers" icon={<UsersRound size={17} />}>
          <NumberSelect value={form.passengers} max={16} onChange={(value) => update('passengers', value)} />
        </Field>
        <Field label="Luggage" icon={<BriefcaseBusiness size={17} />}>
          <NumberSelect value={form.luggage} max={20} min={0} onChange={(value) => update('luggage', value)} />
        </Field>
        <Field label="Flight number" icon={<Plane size={17} />} hint="Optional" className="full">
          <input value={form.flightNumber} onChange={(e) => update('flightNumber', e.target.value)} placeholder="e.g. BA281" />
        </Field>
        <Field label="Special requests" hint="Optional" className="full">
          <textarea value={form.notes} onChange={(e) => update('notes', e.target.value)} placeholder="Child seat, meet & greet, extra stops or anything else we should know…" rows={4} />
        </Field>
      </div>
    </>
  )
}

function VehicleStep({ form, update }: StepProps) {
  return (
    <>
      <SectionHeading kicker="Choose your class" title="Travel your way." description="Select the vehicle class you prefer. Final vehicle allocation is subject to availability." />
      <div className="fleet-grid">
        {fleets.map((fleet) => {
          const active = form.vehicle === fleet.name
          return (
            <button type="button" className={`fleet-card ${active ? 'active' : ''}`} key={fleet.name} onClick={() => update('vehicle', fleet.name)}>
              <div className="fleet-top"><span>{fleet.label}</span>{active && <div className="check-badge"><Check size={13} /></div>}</div>
              <div className="car-line" aria-hidden="true"><span /><i /></div>
              <h3>{fleet.name}</h3>
              <p>{fleet.description}</p>
              <div className="fleet-meta"><span><UsersRound size={14} /> {fleet.passengers}</span><span><BriefcaseBusiness size={14} /> {fleet.luggage}</span></div>
            </button>
          )
        })}
      </div>
    </>
  )
}

function ContactStep({ form, update }: StepProps) {
  return (
    <>
      <SectionHeading kicker="Your details" title="How should we reach you?" description="We’ll only use these details to respond to your chauffeur request." />
      <div className="field-grid">
        <Field label="Full name" icon={<UserRound size={17} />} className="full">
          <input value={form.fullName} onChange={(e) => update('fullName', e.target.value)} placeholder="Your full name" autoComplete="name" />
        </Field>
        <Field label="Email address" icon={<Mail size={17} />} className="full">
          <input type="email" value={form.email} onChange={(e) => update('email', e.target.value)} placeholder="you@example.com" autoComplete="email" />
        </Field>
        <Field label="Phone number" icon={<Phone size={17} />} className="full">
          <input type="tel" value={form.phone} onChange={(e) => update('phone', e.target.value)} placeholder="+44 …" autoComplete="tel" />
        </Field>
        <div className="honeypot" aria-hidden="true">
          <label>Website<input tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => update('website', e.target.value)} /></label>
        </div>
      </div>
      <div className="privacy-note"><ShieldCheck size={16} /><span>Your information is sent securely to Opulence Transport and is not displayed publicly.</span></div>
    </>
  )
}

function ReviewStep({ form, fleet }: { form: FormState; fleet: Fleet }) {
  return (
    <>
      <SectionHeading kicker="Final review" title="Everything look right?" description="Review your request. Submission does not charge you or create a confirmed reservation." />
      <div className="review-stack">
        <ReviewCard title="Journey">
          <ReviewRow label="Trip" value={form.tripType === 'return' ? 'Return' : 'One way'} />
          <ReviewRow label="From" value={form.pickup} />
          <ReviewRow label="To" value={form.destination} />
          <ReviewRow label="Pickup" value={`${form.pickupDate} · ${form.pickupTime}`} />
          {form.tripType === 'return' && <ReviewRow label="Return" value={`${form.returnDate} · ${form.returnTime}`} />}
        </ReviewCard>
        <div className="review-two">
          <ReviewCard title="Vehicle">
            <ReviewRow label="Class" value={fleet.name} />
            <ReviewRow label="Passengers" value={String(form.passengers)} />
            <ReviewRow label="Luggage" value={String(form.luggage)} />
          </ReviewCard>
          <ReviewCard title="Contact">
            <ReviewRow label="Name" value={form.fullName} />
            <ReviewRow label="Email" value={form.email} />
            <ReviewRow label="Phone" value={form.phone} />
          </ReviewCard>
        </div>
        {(form.flightNumber || form.notes) && <ReviewCard title="Additional details">
          {form.flightNumber && <ReviewRow label="Flight" value={form.flightNumber} />}
          {form.notes && <ReviewRow label="Notes" value={form.notes} />}
        </ReviewCard>}
      </div>
      <p className="terms-note">By submitting, you’re asking Opulence Transport to contact you about this journey. Your booking is only confirmed after availability and price are agreed.</p>
    </>
  )
}

type StepProps = { form: FormState; update: <K extends keyof FormState>(key: K, value: FormState[K]) => void }

function Field({ label, icon, hint, className = '', children }: { label: string; icon?: React.ReactNode; hint?: string; className?: string; children: React.ReactNode }) {
  return (
    <label className={`field ${className}`}>
      <span className="field-label"><span>{label}</span>{hint && <small>{hint}</small>}</span>
      <span className="control-wrap">{icon && <span className="control-icon">{icon}</span>}{children}</span>
    </label>
  )
}

function NumberSelect({ value, onChange, min = 1, max }: { value: number; onChange: (value: number) => void; min?: number; max: number }) {
  return (
    <span className="select-wrap">
      <select value={value} onChange={(e) => onChange(Number(e.target.value))}>
        {Array.from({ length: max - min + 1 }, (_, index) => index + min).map((item) => <option key={item} value={item}>{item}</option>)}
      </select>
      <ChevronDown size={16} />
    </span>
  )
}

function ReviewCard({ title, children }: { title: string; children: React.ReactNode }) {
  return <div className="review-card"><h3>{title}</h3><div>{children}</div></div>
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  return <div className="review-row"><span>{label}</span><strong>{value}</strong></div>
}
