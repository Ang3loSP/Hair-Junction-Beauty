import { salon } from '../data/salon'
import { getSalonStatus } from '../utils/salonHours'
import LogoCrest from './LogoCrest'

const CURRENT_YEAR = new Date().getFullYear()

const HOURS_DISPLAY = [
  { label: 'Monday – Thursday', hours: '8:30 AM – 5:30 PM' },
  { label: 'Friday', hours: '8:30 AM – 6:00 PM' },
  { label: 'Saturday', hours: '8:00 AM – 4:00 PM' },
  { label: 'Sunday', hours: 'Closed' },
]

export default function LocationFooter() {
  const status = getSalonStatus()

  return (
    <footer id="location" className="bg-charcoal text-cream pt-16 pb-10 overflow-x-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-4">
              <LogoCrest size="xl" className="border-2 border-white/85 shadow-lg" />
              <div>
                <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-gold">
                  Concept Demo Studio
                </span>
                <h3 className="font-serif text-2xl font-bold text-white leading-tight mt-0.5">
                  {salon.name}
                </h3>
                <p className="text-xs text-white/65 mt-0.5">{salon.tagline}</p>
              </div>
            </div>

            <p className="text-white/85 text-sm leading-relaxed">
              <strong className="text-white block">{salon.shortAddress}</strong>
              Johannesburg (Demo Location)
            </p>

            <div className="space-y-2 text-sm">
              <a
                href={salon.phoneHref}
                className="flex items-center gap-2 text-gold hover:underline font-semibold"
              >
                <span>📞</span> {salon.phoneDisplay}
              </a>
              <a
                href={salon.emailHref}
                className="flex items-center gap-2 text-white/85 hover:text-gold hover:underline"
              >
                <span>✉️</span> {salon.email}
              </a>
              <a
                href={salon.socialUrl}
                className="inline-flex items-center gap-2 text-white/75 hover:text-gold hover:underline"
              >
                <span>@</span> {salon.socialHandle}
              </a>
            </div>

            <div className="pt-1">
              <p className="text-xs font-bold uppercase tracking-wider text-gold mb-2.5">
                Amenities &amp; Payments
              </p>
              <div className="flex flex-wrap gap-2 text-xs">
                {salon.amenities.map((amenity, i) => (
                  <span key={i} className="px-3 py-1.5 rounded-full bg-white/10 text-white/90">
                    {amenity}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gold">Trading Hours</h4>
              <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                status.isOpen ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'
              }`}>
                <span className={`w-1.5 h-1.5 rounded-full ${status.isOpen ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
                {status.label}
              </span>
            </div>

            <ul className="space-y-2.5 text-sm text-white/85">
              {HOURS_DISPLAY.map((h, i) => (
                <li key={i} className="flex justify-between border-b border-white/10 pb-2 last:border-0">
                  <span>{h.label}</span>
                  <span className="font-semibold text-white">{h.hours}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gold">Demo Location Map</h4>
              <span className="text-xs text-white/60">Johannesburg</span>
            </div>
            <div className="rounded-2xl overflow-hidden border border-white/15 bg-stone-800 h-52 shadow-lg">
              <iframe
                title="Velour Hair & Beauty Demo Location Map"
                src={salon.mapsEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                sandbox="allow-same-origin allow-scripts"
              />
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>© {CURRENT_YEAR} {salon.name}. All rights reserved.</p>
          <p className="text-white/80 bg-white/5 px-4 py-2 rounded-full border border-white/10">
            Concept / Demo Project by{' '}
            <a
              href="https://angelo-puza.co.za/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold font-semibold hover:underline"
            >
              Angelo Puza
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
