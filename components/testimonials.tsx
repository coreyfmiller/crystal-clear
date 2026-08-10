import { Star, Quote } from "lucide-react"

const reviews = [
  {
    name: "Sarah M.",
    location: "Rothesay",
    quote:
      "Absolutely spotless every time. The team is friendly, reliable, and my home has never felt fresher. Worth every penny.",
  },
  {
    name: "David & Karen L.",
    location: "Quispamsis",
    quote:
      "We booked a deep clean before hosting and were blown away. They caught details we would never have thought of.",
  },
  {
    name: "James T.",
    location: "Saint John",
    quote:
      "Our office has been on a bi-weekly plan for a year now. Consistent, professional, and always on time. Highly recommend.",
  },
]

export function Testimonials() {
  return (
    <section id="reviews" className="scroll-mt-20 bg-secondary/60">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
            Kind words
          </p>
          <h2 className="mt-3 text-balance font-serif text-3xl font-bold text-primary sm:text-4xl">
            Loved by neighbours across the valley
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {reviews.map((review) => (
            <figure
              key={review.name}
              className="flex flex-col rounded-2xl border border-border bg-card p-7 shadow-sm"
            >
              <Quote className="h-8 w-8 text-accent/30" aria-hidden="true" />
              <div className="mt-3 flex gap-0.5" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-pretty leading-relaxed text-foreground/85">
                {review.quote}
              </blockquote>
              <figcaption className="mt-6 border-t border-border pt-4">
                <div className="font-semibold text-primary">{review.name}</div>
                <div className="text-sm text-muted-foreground">{review.location}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
