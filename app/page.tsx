import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { Services } from "@/components/services"
import { WhyUs } from "@/components/why-us"
import { About } from "@/components/about"
import { Testimonials } from "@/components/testimonials"
import { ServiceAreas } from "@/components/service-areas"
import { QuoteForm } from "@/components/quote-form"
import { SiteFooter } from "@/components/site-footer"
import { ChatWidget } from './components/chat-widget'

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <Hero />
        <Services />
        <WhyUs />
        <About />
        <Testimonials />
        <ServiceAreas />
        <QuoteForm />
      </main>
      <SiteFooter />
      <ChatWidget />
    </div>
  )
}
