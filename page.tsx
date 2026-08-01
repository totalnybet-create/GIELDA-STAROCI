import { SiteHeader } from "@/components/site-header"
import { HeroSection } from "@/components/hero-section"
import { TradersSection } from "@/components/traders-section"
import { FeaturedItems } from "@/components/featured-items"
import { FleaMarkets } from "@/components/flea-markets"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <TradersSection />
        <FeaturedItems />
        <FleaMarkets />
      </main>
      <SiteFooter />
    </div>
  )
}
