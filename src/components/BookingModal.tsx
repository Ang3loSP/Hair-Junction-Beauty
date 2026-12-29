import { useEffect, useRef, useState, useMemo } from 'react'
import LogoCrest from './LogoCrest'
import { SERVICES } from '../data/services'
import { salon } from '../data/salon'
import { formatAppointmentMessage, copyToClipboard } from '../utils/whatsapp'

interface BookingModalProps {
  isOpen: boolean
  onClose: () => void
  preselectService?: string | null
}

const TIME_SLOTS = [
  'Morning (8:30–11:30)',
  'Midday (11:30–14:30)',
  'Afternoon (14:30–17:30)',
] as const

export default function BookingModal({ isOpen, onClose, preselectService }: BookingModalProps) {
  const modalRef = useRef<HTMLDivElement>(null)
  const prevFocus = useRef<HTMLElement | null>(null)

  const [name, setName] = useState('')
  const [service, setService] = useState(() => preselectService ?? SERVICES[0].name)
  const [date, setDate] = useState('')
  const [time, setTime] = useState<typeof TIME_SLOTS[number]>(TIME_SLOTS[0])
  const [submitted, setSubmitted] = useState(false)

  const preview = useMemo(
    () => formatAppointmentMessage({ name, service, date, time }),
    [name, service, date, time]
  )

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await copyToClipboard(preview)
    } catch {
      // no-op in restricted clipboard contexts
    }
    setSubmitted(true)
  }

  useEffect(() => {
    if (!isOpen) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    prevFocus.current = document.activeElement as HTMLElement
    const firstFocusable = modalRef.current?.querySelector<HTMLElement>('button, input, select, textarea')
    firstFocusable?.focus()

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKey)
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = prevOverflow
      prevFocus.current?.focus()
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/70 backdrop-blur-sm overscroll-contain"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Book Your Visit"
    >
      <div
        ref={modalRef}
        className="w-full max-w-md mx-auto max-h-[90vh] overflow-y-auto overscroll-contain bg-white rounded-3xl p-5 sm:p-8 shadow-2xl border border-stone-200 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-cream hover:bg-stone-200 flex items-center justify-center text-charcoal"
        >
          ×
        </button>

        <div className="flex items-center gap-3.5 pr-8">
          <LogoCrest size="md" className="shrink-0" />
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-gold block">
              Quick Appointment • Concept Demo
            </span>
            <h3 className="font-serif text-2xl font-bold text-charcoal leading-tight">Book Your Visit</h3>
          </div>
        </div>
        <p className="text-xs text-muted mt-2">{salon.address} • {salon.phoneDisplay}</p>

        {submitted ? (
          <div className="mt-6 space-y-4">
            <div className="rounded-2xl bg-cream border border-gold/40 p-5 text-center space-y-2" role="status">
              <p className="text-xs font-bold uppercase tracking-wider text-gold-dark">Concept Demo Notice</p>
              <p className="font-serif text-lg font-bold text-charcoal">
                Demo only — no real booking was made
              </p>
              <p className="text-xs text-muted leading-relaxed">
                This is a portfolio showcase for {salon.name}. Your sample request for <strong>{service}</strong> on{' '}
                <strong>{date || 'your selected date'}</strong> ({time}) was not sent to a live salon.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="flex-1 bg-cream hover:bg-stone-200 text-charcoal font-semibold py-3 rounded-full text-sm transition-colors"
              >
                Edit Request
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 bg-gold hover:bg-gold-dark text-white font-semibold py-3 rounded-full text-sm transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 mt-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1">
                Your Name *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Enter your name"
                className="w-full px-4 py-2.5 rounded-xl bg-cream border border-stone-200 focus:border-gold focus:bg-white focus:outline-none text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1">
                Selected Service (All 15) *
              </label>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                required
                className="w-full px-4 py-2.5 rounded-xl bg-cream border border-stone-200 focus:border-gold focus:bg-white focus:outline-none text-sm font-medium"
              >
                {SERVICES.map((s) => (
                  <option key={s.id} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1">
                  Preferred Date *
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                  className="w-full px-3 py-2.5 rounded-xl bg-cream border border-stone-200 focus:border-gold focus:bg-white focus:outline-none text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1">
                  Time Slot
                </label>
                <select
                  value={time}
                  onChange={(e) => setTime(e.target.value as typeof TIME_SLOTS[number])}
                  className="w-full px-3 py-2.5 rounded-xl bg-cream border border-stone-200 focus:border-gold focus:bg-white focus:outline-none text-sm"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="bg-cream rounded-2xl p-3.5 border border-stone-200/80">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-muted mb-1">
                Demo Message Preview
              </span>
              <p className="text-[11px] text-charcoal/85 font-mono leading-relaxed whitespace-pre-line">
                {preview || 'Fill in the form above to generate your message.'}
              </p>
            </div>

            <div className="pt-1 space-y-2.5">
              <button
                type="submit"
                className="w-full bg-gold hover:bg-gold-dark text-white font-semibold py-3.5 rounded-full shadow-md transition-all text-sm"
              >
                Preview Demo Booking
              </button>
              <a
                href={salon.phoneHref}
                className="block w-full text-center bg-cream hover:bg-stone-200 text-charcoal font-semibold py-3 rounded-full text-sm transition-colors"
              >
                Demo Phone: {salon.phoneDisplay}
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
