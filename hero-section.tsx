import { Search, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      {/* Decorative warm glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,theme(colors.gold/12%),transparent_60%)]"
      />
      <div className="relative mx-auto max-w-4xl px-4 py-20 text-center md:px-6 md:py-28">
        <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-gold">
          Internetowa Giełda Staroci
        </span>

        <h1 className="mt-6 text-balance font-serif text-4xl font-bold leading-tight text-parchment md:text-6xl">
          Miejsce, gdzie przeszłość spotyka przyszłość.
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
          Kupuj i sprzedawaj antyki, stare monety, znaczki, meble, militaria i porcelanę.
          Odkryj wyjątkowe skarby lub daj drugie życie przedmiotom z Twojego strychu.
        </p>

        <div className="mt-10 flex flex-col items-stretch justify-center gap-4 sm:flex-row">
          <Button
            size="lg"
            className="h-14 bg-gold px-8 text-base text-gold-foreground hover:bg-gold/90"
          >
            <Search className="h-5 w-5" aria-hidden="true" />
            Chcę Kupić
            <span className="font-normal opacity-80">(Przeglądaj ogłoszenia)</span>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="h-14 border-gold/50 bg-transparent px-8 text-base text-parchment hover:bg-gold/10 hover:text-gold"
          >
            <Plus className="h-5 w-5" aria-hidden="true" />
            Chcę Sprzedać
            <span className="font-normal opacity-80">(Dodaj ogłoszenie)</span>
          </Button>
        </div>

        <dl className="mx-auto mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-border pt-8">
          {[
            { value: "12 400+", label: "Ogłoszeń" },
            { value: "3 800+", label: "Kolekcjonerów" },
            { value: "48", label: "Giełd rocznie" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <dt className="font-serif text-2xl font-bold text-gold md:text-3xl">{stat.value}</dt>
              <dd className="mt-1 text-xs uppercase tracking-wide text-muted-foreground">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
