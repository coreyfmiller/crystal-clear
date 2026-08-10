"use client"

import { useState } from "react"
import { CheckCircle2, Phone, Mail, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

const inputClass =
  "w-full rounded-lg border border-border bg-background px-4 py-2.5 text-foreground placeholder:text-muted-foreground/70 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"

export function QuoteForm() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="quote" className="scroll-mt-20 bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 md:py-28 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
            Get started
          </p>
          <h2 className="mt-3 text-balance font-serif text-3xl font-bold sm:text-4xl">
            Request your free, no-obligation quote
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-primary-foreground/75">
            Tell us a little about your space and we&apos;ll get back to you within
            one business day with a tailored quote.
          </p>

          <div className="mt-8 space-y-4">
            <a href="tel:+15065550123" className="flex items-center gap-3 text-primary-foreground/90 transition-colors hover:text-accent">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/20 text-accent">
                <Phone className="h-5 w-5" />
              </span>
              (506) 555-0123
            </a>
            <a href="mailto:hello@crystalclearnb.ca" className="flex items-center gap-3 text-primary-foreground/90 transition-colors hover:text-accent">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/20 text-accent">
                <Mail className="h-5 w-5" />
              </span>
              hello@crystalclearnb.ca
            </a>
            <div className="flex items-center gap-3 text-primary-foreground/90">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/20 text-accent">
                <Clock className="h-5 w-5" />
              </span>
              Mon–Sat, 8:00 AM – 6:00 PM
            </div>
          </div>
        </div>

        <div className="rounded-3xl bg-card p-6 text-card-foreground shadow-2xl sm:p-8">
          {submitted ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <CheckCircle2 className="h-14 w-14 text-accent" />
              <h3 className="mt-4 font-serif text-2xl font-bold text-primary">
                Thank you!
              </h3>
              <p className="mt-2 text-muted-foreground">
                We&apos;ve received your request and will be in touch within one
                business day.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-primary">
                    Full name
                  </label>
                  <input id="name" name="name" required placeholder="Jane Doe" className={inputClass} />
                </div>
                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-primary">
                    Phone
                  </label>
                  <input id="phone" name="phone" type="tel" required placeholder="(506) 555-0123" className={inputClass} />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-primary">
                  Email
                </label>
                <input id="email" name="email" type="email" required placeholder="jane@email.com" className={inputClass} />
              </div>

              <div>
                <label htmlFor="service" className="mb-1.5 block text-sm font-medium text-primary">
                  Service needed
                </label>
                <select id="service" name="service" required defaultValue="" className={inputClass}>
                  <option value="" disabled>
                    Select a service
                  </option>
                  <option>Residential cleaning</option>
                  <option>Commercial / office</option>
                  <option>Deep cleaning</option>
                  <option>Move in / move out</option>
                  <option>Post-renovation</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-primary">
                  Tell us about your space
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Number of rooms, frequency, anything special..."
                  className={inputClass}
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="mt-1 w-full bg-accent text-accent-foreground hover:bg-accent/90"
              >
                Send My Request
              </Button>
              <p className="text-center text-xs text-muted-foreground">
                No spam, ever. We only use your info to prepare your quote.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
