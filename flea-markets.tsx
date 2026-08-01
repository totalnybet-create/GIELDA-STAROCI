import { CalendarDays, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"

const markets = [
  { city: "Legnica", when: "Najbliższa niedziela", detail: "Rynek Główny, 8:00–14:00", highlight: true },
  { city: "Wrocław", when: "12 sierpnia", detail: "Hala Targowa, 7:00–15:00", highlight: false },
  { city: "Kraków", when: "19 sierpnia", detail: "Plac Nowy (Kazimierz), 9:00–16:00", highlight: false },
]

export function FleaMarkets() {
  return (
    <section className="py-16 md:py-24" aria-labelledby="markets-heading">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="rounded-2xl border border-gold/30 bg-gradient-to-b from-gold/10 to-card p-8 md:p-12">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold/15 text-gold">
              <CalendarDays className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <h2 id="markets-heading" className="font-serif text-2xl font-bold text-parchment md:text-3xl">
                Kalendarz Giełd
              </h2>
              <p className="text-sm text-muted-foreground">Spotkajmy się na żywo — nie tylko online.</p>
            </div>
          </div>

          <p className="mt-6 text-pretty text-lg leading-relaxed text-parchment">
            Najbliższa Giełda w <span className="font-semibold text-gold">Legnicy</span>: już w
            najbliższą niedzielę! Przynieś swoje skarby lub znajdź coś wyjątkowego.
          </p>

          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {markets.map((m) => (
              <li
                key={m.city}
                className={`rounded-xl border p-5 ${
                  m.highlight ? "border-gold bg-gold/10" : "border-border bg-background"
                }`}
              >
                <div className="flex items-center gap-2 text-gold">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span className="font-serif text-lg font-semibold text-parchment">{m.city}</span>
                </div>
                <p className="mt-2 text-sm font-medium text-foreground">{m.when}</p>
                <p className="mt-1 text-sm text-muted-foreground">{m.detail}</p>
              </li>
            ))}
          </ul>

          <Button className="mt-8 bg-gold text-gold-foreground hover:bg-gold/90">
            Zobacz pełny kalendarz giełd
          </Button>
        </div>
      </div>
    </section>
  )
}
