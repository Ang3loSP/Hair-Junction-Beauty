import { useState, useCallback, useMemo } from 'react'
import { SERVICES } from '../data/services'
import { salon } from '../data/salon'
import { buildWhatsAppLink, copyToClipboard } from '../utils/whatsapp'

interface InlineBookingProps {
  onCopySuccess: () => void
}

const TIME_SLOTS = [
  'Morning (08:30 – 11:30)',
  'Midday (11:30 – 14:30)',
  'Afternoon (14:30 – 17:30)',
] as const

const TOMORROW_ISO = (() => {
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  return tomorrow.toISOString().split('T')[0]
})()

export default function InlineBooking({ onCopySuccess }: InlineBookingProps) {
  const [name, setName] = useState('')
  const [service, setService] = useState(SERVICES[0].name)
  const [date, setDate] = useState('')
  const [time, setTime] = useState<typeof TIME_SLOTS[number]>(TIME_SLOTS[0])
  const [notes, setNotes] = useState('')

  const details = useMemo(
    () => ({ name, service, date, time, notes: notes || undefined }),
    [name, service, date, time, notes]
  )

  const { message: preview, url: link } = useMemo(
    () => buildWhatsAppLink(details),
    [details]
  )

  const handleCopy = useCallback(async () => {
    try {
      await copyToClipboard(preview)
      onCopySuccess()
    } catch {
      // fallback handled by utility
    }
  }, [preview, onCopySuccess])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const { url, message } = buildWhatsAppLink(details)
    if (url) {
      window.open(url, '_blank')
    } else {
      await copyToClipboard(message)
      onCopySuccess()
    }
  }

  const isoDate = TOMORROW_ISO

  return (
    <section id="booking" className="py-16 sm:py-24 bg-cream">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-xl border border-stone-200/80 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 bg-charcoal text-cream p-8 sm:p-10 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-gold">
                Easy Booking
              </span>
              <h2 className="font-serif text-3xl font-bold leading-tight">Reserve Your Chair in Seconds</h2>
              <p className="text-white/75 text-sm leading-relaxed">
                Select any of our 15 salon services, pick your preferred day and time, and send an instant WhatsApp
                booking request—or call our front desk directly.
              </p>
            </div>

            <div className="space-y-4 pt-8 mt-8 border-t border-white/15 text-sm">
              <div className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-full bg-white/10 text-gold flex items-center justify-center shrink-0 mt-0.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </span>
                <div>
                  <p className="text-xs text-white/60 uppercase tracking-wider">Demo Studio Line</p>
                  <a href={salon.phoneHref} className="font-semibold text-base hover:text-gold transition-colors">
                    {salon.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-full bg-white/10 text-gold flex items-center justify-center shrink-0 mt-0.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </span>
                <div>
                  <p className="text-xs text-white/60 uppercase tracking-wider">Booking Policy</p>
                  <p className="text-white/90">
                    Appointments recommended; walk-ins welcome subject to chair availability.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 p-8 sm:p-10">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    placeholder="e.g. Sarah Meyer"
                    className="w-full px-4 py-3 rounded-xl bg-cream/70 border border-stone-200 focus:border-gold focus:bg-white focus:outline-none text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
                    Select Service (All 15) *
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-cream/70 border border-stone-200 focus:border-gold focus:bg-white focus:outline-none text-sm"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.name}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
                    Preferred Day *
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                    min={isoDate}
                    className="w-full px-4 py-3 rounded-xl bg-cream/70 border border-stone-200 focus:border-gold focus:bg-white focus:outline-none text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
                    Preferred Time
                  </label>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value as typeof TIME_SLOTS[number])}
                    className="w-full px-4 py-3 rounded-xl bg-cream/70 border border-stone-200 focus:border-gold focus:bg-white focus:outline-none text-sm"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
                  Stylist Preference or Hair Notes (Optional)
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={2}
                  placeholder="Share hair length, preferred stylist, or ask for a price quote..."
                  className="w-full px-4 py-3 rounded-xl bg-cream/70 border border-stone-200 focus:border-gold focus:bg-white focus:outline-none text-sm"
                />
              </div>

              <div className="bg-cream rounded-2xl p-4 border border-stone-200/80">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-muted">
                    Generated WhatsApp Request Preview
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    disabled={!preview}
                    className="text-xs font-semibold text-gold hover:text-gold-dark disabled:opacity-50"
                  >
                    Copy Text
                  </button>
                </div>
                <p className="text-xs text-charcoal/85 font-mono leading-relaxed whitespace-pre-line">
                  {preview || 'Fill in the form above to generate your WhatsApp message.'}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  type="submit"
                  className="flex-1 bg-gold hover:bg-gold-dark text-white font-semibold py-3.5 px-6 rounded-full shadow-md transition-all text-sm flex items-center justify-center gap-2"
                >
                  {link ? 'Open WhatsApp' : 'Send Booking via WhatsApp'}
                </button>
                <a
                  href={salon.phoneHref}
                  className="sm:w-auto bg-stone-100 hover:bg-stone-200 text-charcoal font-semibold py-3.5 px-6 rounded-full transition-all text-sm text-center"
                >
                  Call {salon.phoneDisplay}
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
