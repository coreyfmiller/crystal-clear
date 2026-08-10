import { MapPin } from "lucide-react"

const areas = [
  "Rothesay",
  "Quispamsis",
  "Saint John",
  "Hampton",
  "Fundy Trail",
  "Grand Bay–Westfield",
  "Kingston Peninsula",
  "Nauwigewauk",
]

export function ServiceAreas() {
  return (
    <section id="areas" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6 md:py-24">
      <div className="rounded-3xl border border-border bg-card p-8 sm:p-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
            Service areas
          </p>
          <h2 className="mt-3 text-balance font-serif text-3xl font-bold text-primary sm:text-4xl">
            Serving the Kennebecasis Valley
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            Based in Rothesay, we proudly clean homes and businesses throughout
            greater Saint John and the surrounding communities.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {areas.map((area) => (
            <span
              key={area}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/60 px-4 py-2 text-sm font-medium text-primary"
            >
              <MapPin className="h-3.5 w-3.5 text-accent" />
              {area}
            </span>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Don&apos;t see your town? Reach out,we&apos;re always expanding our routes.
        </p>
      </div>
    </section>
  )
}
