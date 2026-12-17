import { useState } from 'react'
import LogoCrest from './LogoCrest'
import { salon } from '../data/salon'
import { getSalonStatus } from '../utils/salonHours'

interface HeroProps {
  onBookAppointment: (serviceName?: string) => void
}

export default function Hero({ onBookAppointment }: HeroProps) {
  const [imageError, setImageError] = useState(false)
  const status = getSalonStatus()

  return (
    <section className="relative overflow-hidden pt-8 pb-16 sm:pt-14 sm:pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2 bg-white border border-stone-200/90 px-3.5 py-1.5 rounded-full text-xs font-medium text-charcoal shadow-sm">
              <span className="inline-flex items-center gap-1.5 font-bold text-charcoal">
                <span className="w-2 h-2 rounded-full bg-charcoal" />
                Established {salon.establishedYear} • 17+ Years in Springs
              </span>
              <span className="text-stone-300">•</span>
              <span className="inline-flex items-center gap-1 font-semibold text-gold-dark">
                Google {salon.googleRating} ★
              </span>
              <span className="text-muted">({salon.googleReviewCount} Reviews)</span>
              <span className="text-stone-300 hidden sm:inline">•</span>
              <span className="text-muted hidden sm:inline">Unisex Salon</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-charcoal tracking-tight leading-[1.12]">
              Hair Junction <span className="text-gold italic font-medium">&</span> Beauty
            </h1>

            <p className="text-base sm:text-lg font-semibold text-gold-dark tracking-wide">
              {salon.tagline}
            </p>

            <p className="text-base sm:text-lg text-muted max-w-xl leading-relaxed">
              Serving Geduld and Springs since 2009—offering precision cuts, blow waves, colouring, highlights,
              extensions, perms, restorative treatments, manicures, and pedicures.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <button
                onClick={() => onBookAppointment()}
                className="inline-flex items-center justify-center gap-2.5 bg-gold hover:bg-gold-dark text-white font-semibold px-7 py-4 rounded-full shadow-md hover:shadow-lg transition-all text-base"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z" />
                </svg>
                Book via WhatsApp
              </button>

              <a
                href={salon.phoneHref}
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-stone-50 text-charcoal border border-stone-300 font-semibold px-7 py-4 rounded-full transition-all text-base"
              >
                <svg className="w-4 h-4 text-gold" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Call {salon.phoneDisplay}
              </a>
            </div>

            <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-stone-200/80 text-sm">
              <div>
                <span className="block text-xs uppercase tracking-wider text-muted">Location</span>
                <span className="font-semibold text-charcoal">Shop 13, Springsgate</span>
              </div>
              <div>
                <span className="block text-xs uppercase tracking-wider text-muted">Payments</span>
                <span className="font-semibold text-charcoal">Card & NFC Tap-to-Pay</span>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span className="block text-xs uppercase tracking-wider text-muted">Today's Hours</span>
                <span className="font-semibold text-charcoal">{status.todayHours}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-stone-200 aspect-[4/5] max-h-[540px] mx-auto group">
              <img
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1000&q=85"
                alt="Modern hair styling station at Hair Junction & Beauty"
                className="w-full h-full object-cover"
                onError={() => setImageError(true)}
              />
              {imageError && (
                <div className="w-full h-full bg-gold-dark/10 flex items-center justify-center">
                  <span className="text-gold-dark font-medium">Hero Image</span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent pointer-events-none" />

              <div className="absolute top-4 left-4">
                <LogoCrest size="lg" className="border-2 border-white shadow-xl" />
              </div>

              <div className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-lg flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                    Shop 13 • Springsgate
                  </p>
                  <p className="text-sm font-bold text-charcoal">
                    Cnr. Paul Kruger Rd & Connaught Ave
                  </p>
                </div>
                <a
                  href="#location"
                  className="shrink-0 w-10 h-10 rounded-full bg-cream flex items-center justify-center text-charcoal hover:bg-gold hover:text-white transition-colors"
                  title="View Map"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
