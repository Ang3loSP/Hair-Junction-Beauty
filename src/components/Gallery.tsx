import { useState, useCallback, useEffect } from 'react'
import { GALLERY_ITEMS } from '../data/gallery'
import { salon } from '../data/salon'

interface GalleryItemProps {
  item: { id: number; tag: string; title: string; img: string }
  onSelect: (item: { id: number; tag: string; title: string; img: string }) => void
}

function GalleryCard({ item, onSelect }: GalleryItemProps) {
  return (
    <div
      onClick={() => onSelect(item)}
      className="group relative rounded-3xl overflow-hidden bg-stone-200 border-2 border-white shadow-md aspect-[4/3] cursor-pointer"
    >
      <img
        src={item.img}
        alt={item.title}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/15 to-transparent pointer-events-none" />
      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">
        <div className="pointer-events-none">
          <span className="block text-[11px] font-bold uppercase tracking-wider text-gold">{item.tag}</span>
          <h3 className="text-white font-serif font-semibold text-base leading-snug">{item.title}</h3>
        </div>
        <button
          aria-label="Expand image"
          className="shrink-0 w-9 h-9 rounded-full bg-white/90 text-charcoal hover:bg-gold hover:text-white flex items-center justify-center transition-colors"
        >
          ↗
        </button>
      </div>
    </div>
  )
}

interface GalleryProps {
  onBookAppointment: (serviceName?: string) => void
}

export default function Gallery({ onBookAppointment }: GalleryProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [currentItem, setCurrentItem] = useState<{ id: number; tag: string; title: string; img: string } | null>(
    null
  )

  const openLightbox = useCallback(
    (item: { id: number; tag: string; title: string; img: string }) => {
      setCurrentItem(item)
      setLightboxOpen(true)
    },
    []
  )

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false)
    setCurrentItem(null)
  }, [])

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox()
    }
    if (lightboxOpen) {
      const prevOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKey)
      return () => {
        window.removeEventListener('keydown', handleKey)
        document.body.style.overflow = prevOverflow
      }
    }
    return
  }, [lightboxOpen, closeLightbox])

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-cream">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold">Portfolio & Space</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal mt-2">
              Salon Gallery & Posted Photos
            </h2>
            <p className="text-muted mt-2 max-w-xl text-sm sm:text-base">
              Showcasing our Springsgate salon space, cuts, blow waves, highlights, and nail artistry. Click any photo
              to enlarge.
            </p>
          </div>

          <a
            href={salon.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white hover:bg-stone-50 text-charcoal border border-gold/60 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold shadow-sm transition-all"
          >
            <span>Follow Our Latest Work on Facebook</span>
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_ITEMS.map((item) => (
            <GalleryCard key={item.id} item={item} onSelect={openLightbox} />
          ))}
        </div>
      </div>

      {lightboxOpen && currentItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/90 backdrop-blur-sm overscroll-contain"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged gallery photo"
        >
          <div
            className="w-full max-w-3xl mx-auto max-h-[90vh] overflow-y-auto overscroll-contain bg-white rounded-3xl overflow-hidden shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-black max-h-[75vh] flex items-center justify-center">
              <img
                src={currentItem.img}
                alt={currentItem.title}
                className="max-h-[75vh] w-auto object-contain"
              />
              <button onClick={closeLightbox} className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 text-charcoal font-bold flex items-center justify-center shadow-lg hover:bg-gold hover:text-white transition-colors" aria-label="Close lightbox">
                ×
              </button>
            </div>
            <div className="p-5 flex items-center justify-between gap-4 bg-white">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-gold">{currentItem.tag}</span>
                <h4 className="font-serif text-lg font-bold text-charcoal">{currentItem.title}</h4>
              </div>
              <button
                onClick={() => {
                  closeLightbox()
                  onBookAppointment()
                }}
                className="bg-charcoal hover:bg-gold text-white text-xs font-semibold px-5 py-2.5 rounded-full transition-colors shrink-0"
              >
                Book Appointment
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
