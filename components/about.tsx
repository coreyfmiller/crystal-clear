import { Check } from "lucide-react"

const points = [
  "Locally owned and operated in Rothesay",
  "Consistent, professionally trained cleaners",
  "Customized checklists for every space",
  "Flexible scheduling that works around you",
]

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6 md:py-28">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <div className="relative">
          <div className="overflow-hidden rounded-3xl">
            <img
              src="/images/about-team.png"
              alt="A friendly Crystal Clear cleaner tidying a bright, modern kitchen"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-4 hidden rounded-2xl border border-border bg-card p-5 shadow-xl sm:block">
            <div className="font-serif text-2xl font-bold text-primary">Rothesay, NB</div>
            <div className="text-sm text-muted-foreground">Kennebecasis Valley &amp; beyond</div>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
            Our story
          </p>
          <h2 className="mt-3 text-balance font-serif text-3xl font-bold text-primary sm:text-4xl">
            Your neighbours in clean
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            Crystal Clear Cleaning Co. was founded right here in Rothesay with a
            simple belief: a clean space brings genuine peace of mind. We&apos;re a
            small, dedicated team that takes pride in showing up, doing the job
            right, and treating your home with the care it deserves.
          </p>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            When you invite us in, you&apos;re working with people who live and work
            in this community—and who genuinely love the difference a sparkling
            space makes.
          </p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                  <Check className="h-3 w-3" />
                </span>
                <span className="text-foreground/85">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
