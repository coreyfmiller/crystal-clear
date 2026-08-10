import { ShieldCheck, Leaf, Clock, HeartHandshake } from "lucide-react"

const reasons = [
  {
    icon: ShieldCheck,
    title: "Insured & bonded",
    description: "Every visit is fully covered, and our team is background-checked and vetted.",
  },
  {
    icon: Leaf,
    title: "Eco-friendly products",
    description: "Family- and pet-safe supplies that clean thoroughly without harsh chemicals.",
  },
  {
    icon: Clock,
    title: "Reliable & on time",
    description: "We show up when we say we will,and never cut corners to save minutes.",
  },
  {
    icon: HeartHandshake,
    title: "Satisfaction guaranteed",
    description: "Not happy with an area? We'll return within 24 hours and make it right.",
  },
]

export function WhyUs() {
  return (
    <section id="why-us" className="scroll-mt-20 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
              Why Crystal Clear
            </p>
            <h2 className="mt-3 text-balance font-serif text-3xl font-bold sm:text-4xl">
              The difference is in the details
            </h2>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-primary-foreground/75">
              We treat every home and office like our own. That means consistent
              results, honest communication, and a spotless finish you can count
              on,visit after visit.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-6">
              {[
                { stat: "500+", label: "Homes cleaned" },
                { stat: "10+", label: "Years experience" },
                { stat: "100%", label: "Satisfaction" },
              ].map((item) => (
                <div key={item.label}>
                  <div className="font-serif text-3xl font-bold text-accent">
                    {item.stat}
                  </div>
                  <div className="mt-1 text-sm text-primary-foreground/70">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {reasons.map((reason) => (
              <div
                key={reason.title}
                className="rounded-2xl border border-primary-foreground/10 bg-primary-foreground/5 p-6 backdrop-blur"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <reason.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-serif text-lg font-semibold">
                  {reason.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-primary-foreground/75">
                  {reason.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
