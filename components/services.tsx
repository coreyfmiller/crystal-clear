import { Home, Building2, Sparkles, Boxes, CalendarClock, Wind } from "lucide-react"

const services = [
  {
    icon: Home,
    title: "Residential Cleaning",
    description:
      "Regular top-to-bottom cleaning that keeps your home fresh, tidy, and welcoming every single week.",
  },
  {
    icon: Building2,
    title: "Commercial & Office",
    description:
      "Dependable cleaning for offices, clinics, and retail spaces—after hours and around your schedule.",
  },
  {
    icon: Sparkles,
    title: "Deep Cleaning",
    description:
      "A thorough reset for baseboards, grout, appliances, and every overlooked corner of your space.",
  },
  {
    icon: Boxes,
    title: "Move In / Move Out",
    description:
      "Spotless empty-home cleaning so you get your deposit back or welcome new owners with confidence.",
  },
  {
    icon: CalendarClock,
    title: "Recurring Plans",
    description:
      "Weekly, bi-weekly, or monthly visits with the same trusted team and a schedule that fits your life.",
  },
  {
    icon: Wind,
    title: "Post-Renovation",
    description:
      "Dust and debris removal after construction or renos, leaving your finished space truly move-ready.",
  },
]

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6 md:py-28">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
          What we do
        </p>
        <h2 className="mt-3 text-balance font-serif text-3xl font-bold text-primary sm:text-4xl">
          Cleaning services tailored to your space
        </h2>
        <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
          From weekly tidy-ups to full deep cleans, we handle the details so
          your home or business always looks its best.
        </p>
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <div
            key={service.title}
            className="group rounded-2xl border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
              <service.icon className="h-6 w-6" />
            </div>
            <h3 className="mt-5 font-serif text-xl font-semibold text-primary">
              {service.title}
            </h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
