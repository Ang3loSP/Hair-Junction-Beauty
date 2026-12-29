import { useState } from 'react'
import LogoCrest from './LogoCrest'
import { getSalonStatus } from '../utils/salonHours'

interface NavbarProps {
  onBookAppointment: (serviceName?: string) => void
}

const NAV_LINKS = [
  { href: '#services', label: 'Services (15)' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#location', label: 'Hours & Location' },
]

export default function Navbar({ onBookAppointment }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const status = getSalonStatus()

  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur-md border-b border-stone-200/80 transition-all">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 h-20 px-3 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-2 sm:gap-3 group min-w-0 whitespace-nowrap">
            <LogoCrest size="sm" className="group-hover:scale-105 transition-transform" />
            <div className="min-w-0">
              <span className="block font-serif font-bold text-sm sm:text-lg tracking-wide text-charcoal leading-tight truncate whitespace-nowrap">
                Velour <span className="text-gold italic font-medium">Hair &amp;</span> Beauty
              </span>
              <span className="block text-[9px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-muted whitespace-nowrap">
                Concept Demo • Johannesburg
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-charcoal/80">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="hover:text-gold transition-colors">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <span className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${
              status.isOpen
                ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                : 'bg-stone-200/80 text-charcoal border-stone-300'
            }`}>
              <span className={`w-1.5 h-1.5 rounded-full ${status.isOpen ? 'bg-emerald-600 animate-pulse' : 'bg-amber-600'}`} />
              {status.label}
            </span>

            <button
              onClick={() => onBookAppointment()}
              className="bg-gold hover:bg-gold-dark text-white font-semibold text-[11px] sm:text-sm whitespace-nowrap shrink-0 px-3 sm:px-5 py-2 sm:py-2.5 rounded-full shadow-sm hover:shadow transition-all active:scale-95"
            >
              <span className="sm:hidden">Book</span>
              <span className="hidden sm:inline">Book Appointment</span>
            </button>

            <button
              aria-label="Toggle Menu"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2 shrink-0 rounded-xl border border-stone-200 bg-white text-charcoal hover:bg-stone-50"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden pb-4 pt-2 border-t border-stone-200/70 space-y-1">
            <div className="px-3 py-2 flex items-center justify-between">
              <span className="text-xs font-semibold text-muted">Current Status:</span>
              <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                status.isOpen ? 'bg-emerald-100 text-emerald-800' : 'bg-stone-200 text-charcoal'
              }`}>
                {status.label}
              </span>
            </div>
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-white"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  )
}
