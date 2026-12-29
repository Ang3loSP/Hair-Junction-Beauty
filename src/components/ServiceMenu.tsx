import { useState, useCallback } from 'react'
import { SERVICES, CATEGORIES, type ServiceCategory } from '../data/services'

interface ServiceCardProps {
  service: { id: number; name: string; category: string; catLabel: string; icon: string; badge: string; desc: string }
  onBook: (name: string) => void
}

function ServiceCard({ service, onBook }: ServiceCardProps) {
  return (
    <article className="bg-cream/60 hover:bg-white border border-stone-200/80 hover:border-gold/60 rounded-3xl p-6 flex flex-col justify-between transition-all hover:shadow-lg group">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-gold">
            <span>{service.icon}</span>
            {service.catLabel}
          </span>
          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white border border-stone-200 text-muted">
            {service.badge}
          </span>
        </div>
        <h3 className="font-serif text-xl font-bold text-charcoal group-hover:text-gold-dark transition-colors">
          {service.name}
        </h3>
        <p className="text-sm text-muted mt-2 leading-relaxed">{service.desc}</p>
      </div>

      <div className="mt-6 pt-4 border-t border-stone-200/70 flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-muted">Unisex • Velour Studio</span>
        <button
          onClick={() => onBook(service.name)}
          className="text-xs font-bold uppercase tracking-wider bg-charcoal group-hover:bg-gold text-white px-4 py-2.5 rounded-full transition-colors"
        >
          Book This
        </button>
      </div>
    </article>
  )
}

function SearchBar({ query, onSearch, onClear }: { query: string; onSearch: (e: React.ChangeEvent<HTMLInputElement>) => void; onClear: () => void }) {
  return (
    <div className="max-w-md mx-auto relative">
      <span className="absolute inset-y-0 left-4 flex items-center text-muted pointer-events-none">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </span>
      <input
        type="text"
        value={query}
        onChange={onSearch}
        aria-label="Search services"
        placeholder="Search services (e.g. Highlights, Blow Waves, Pedicure)..."
        className="w-full pl-11 pr-10 py-3 rounded-full bg-cream/80 border border-stone-200 focus:border-gold focus:bg-white focus:outline-none text-sm"
      />
      {query.length > 0 && (
        <button onClick={onClear} aria-label="Clear search" className="absolute inset-y-0 right-3.5 items-center text-xs font-bold text-muted hover:text-charcoal">
          ×
        </button>
      )}
    </div>
  )
}

function CategoryPills({ category, onCategory }: { category: ServiceCategory | 'all'; onCategory: (cat: ServiceCategory | 'all') => void }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 mb-10 sm:mb-12">
      <button
        onClick={() => onCategory('all')}
        className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
          category === 'all' ? 'bg-charcoal text-white shadow-sm' : 'bg-cream text-charcoal hover:bg-cream-dark'
        }`}
      >
        All Services (15)
      </button>
      {CATEGORIES.map((cat) => (
        <button
          key={cat.key}
          onClick={() => onCategory(cat.key)}
          className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
            category === cat.key ? 'bg-charcoal text-white shadow-sm' : 'bg-cream text-charcoal hover:bg-cream-dark'
          }`}
        >
          {cat.label} ({cat.count})
        </button>
      ))}
    </div>
  )
}

function EmptySearchState({ onClear }: { onClear: () => void }) {
  return (
    <div className="text-center py-12 bg-cream/60 rounded-3xl border border-stone-200/80">
      <p className="font-serif text-xl font-bold text-charcoal">No matching services found</p>
      <p className="text-sm text-muted mt-1">
        Try another search term or view all 15 listed salon services.
      </p>
      <button
        onClick={onClear}
        className="mt-4 bg-charcoal text-white text-xs font-semibold px-5 py-2.5 rounded-full"
      >
        Show All 15 Services
      </button>
    </div>
  )
}

interface ServiceMenuProps {
  onBookAppointment: (serviceName?: string) => void
}

export default function ServiceMenu({ onBookAppointment }: ServiceMenuProps) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<ServiceCategory | 'all'>('all')

  const filtered = SERVICES.filter((s) => {
    const matchesCat = category === 'all' || s.category === category
    const q = query.toLowerCase()
    const matchesQuery =
      !q ||
      s.name.toLowerCase().includes(q) ||
      s.desc.toLowerCase().includes(q) ||
      s.catLabel.toLowerCase().includes(q)
    return matchesCat && matchesQuery
  })

  const handleSearch = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value)
  }, [])

  const clearSearch = useCallback(() => {
    setQuery('')
  }, [])

  return (
    <section id="services" className="py-16 sm:py-24 bg-white border-y border-stone-200/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold">Full Salon Menu</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal mt-2">
            Our Hair & Beauty Services
          </h2>
          <p className="text-muted mt-3 text-sm sm:text-base">
            Browse all 15 of our listed salon services below. Tap <strong>"Book This"</strong> to request a quote or
            reserve your appointment via WhatsApp.
          </p>
        </div>

        <div className="space-y-5 mb-10">
          <SearchBar query={query} onSearch={handleSearch} onClear={clearSearch} />
          <CategoryPills category={category} onCategory={setCategory} />
        </div>

        {filtered.length === 0 ? (
          <EmptySearchState onClear={clearSearch} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((service) => (
              <ServiceCard key={service.id} service={service} onBook={(name) => onBookAppointment(name)} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
