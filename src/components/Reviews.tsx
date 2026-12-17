import { REVIEWS, GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from '../data/reviews'

export default function Reviews() {
  return (
    <section id="reviews" className="py-16 sm:py-24 bg-white border-y border-stone-200/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold">Client Love</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal mt-2">
              Trusted by Springs Locals
            </h2>
          </div>

          <div className="bg-cream border border-stone-200/90 rounded-2xl px-6 py-4 flex items-center gap-4">
            <div className="text-3xl font-serif font-bold text-charcoal">{GOOGLE_RATING}</div>
            <div>
              <div className="flex items-center text-amber-500 text-sm tracking-tight">
                ★★★★★
              </div>
              <p className="text-xs text-muted font-medium mt-0.5">
                Based on {GOOGLE_REVIEW_COUNT} Google Reviews
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map((review) => (
            <div key={review.id} className="bg-cream/60 border border-stone-200/80 rounded-3xl p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-amber-500 text-sm">{'★'.repeat(review.rating)}</span>
                  <span className="text-xs font-medium text-muted">{review.source}</span>
                </div>
                <p className="text-charcoal/90 text-sm sm:text-base leading-relaxed italic">
                  "{review.text}"
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-stone-200/70 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gold/20 text-charcoal font-bold text-xs flex items-center justify-center">
                  {review.initials}
                </div>
                <div>
                  <p className="text-sm font-bold text-charcoal">{review.name}</p>
                  <p className="text-xs text-muted">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
