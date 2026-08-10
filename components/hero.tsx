import Image from "next/image"
import { MapPin, Star, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section id="top" className="bg-background">
      <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-card px-3 py-1 text-sm font-medium text-primary">
          <MapPin className="h-4 w-4 text-accent" />
          Proudly serving Rothesay, New Brunswick
        </div>
      </div>

      <div className="mx-auto mt-4 max-w-6xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-2xl border border-border shadow-sm">
          <Image
            src="/images/hero-brand.png"
            alt="Crystal Clear Cleaning Co. , Sparkling spaces. Peace of mind. Logo shown in a bright, freshly cleaned living room."
            className="h-auto w-full"
            width={1728}
            height={912}
            priority
          />
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-col items-center gap-6 text-center">
          <p className="max-w-2xl text-pretty text-lg leading-relaxed text-foreground/80">
            Crystal Clear Cleaning Co. brings a meticulous, friendly touch to
            homes and offices across the Kennebecasis Valley. Trusted, insured,
            and detail-obsessed. You can simply relax.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              nativeButton={false}
              render={<a href="#quote">Get Your Free Quote</a>}
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            />
            <Button
              nativeButton={false}
              render={<a href="#services">Explore Services</a>}
              size="lg"
              variant="outline"
              className="border-primary/25 text-primary hover:bg-secondary"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-foreground/75">
            <span className="flex items-center gap-1.5">
              <Star className="h-4 w-4 fill-accent text-accent" />
              5-star rated locally
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-accent" />
              Fully insured &amp; bonded
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-accent" />
              Locally owned
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
