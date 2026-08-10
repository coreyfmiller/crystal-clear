import { Phone, Mail, MapPin } from "lucide-react"
import { Logo } from "@/components/logo"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Sparkling spaces. Peace of mind. Professional home and office
              cleaning based in Rothesay, New Brunswick.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-base font-semibold text-primary">Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li><a href="#services" className="hover:text-accent">Residential Cleaning</a></li>
              <li><a href="#services" className="hover:text-accent">Commercial &amp; Office</a></li>
              <li><a href="#services" className="hover:text-accent">Deep Cleaning</a></li>
              <li><a href="#services" className="hover:text-accent">Move In / Move Out</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-base font-semibold text-primary">Contact</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <a href="tel:+15065550123" className="flex items-center gap-2 hover:text-accent">
                  <Phone className="h-4 w-4 text-accent" /> (506) 555-0123
                </a>
              </li>
              <li>
                <a href="mailto:hello@crystalclearnb.ca" className="flex items-center gap-2 hover:text-accent">
                  <Mail className="h-4 w-4 text-accent" /> hello@crystalclearnb.ca
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-accent" /> Rothesay, New Brunswick
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Crystal Clear Cleaning Co. All rights reserved.</p>
          <p>Proudly serving the Kennebecasis Valley.</p>
        </div>
      </div>
    </footer>
  )
}
