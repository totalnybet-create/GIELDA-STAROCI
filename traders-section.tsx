import { Search, Users, Handshake, HandCoins, Tag, BadgeCheck } from "lucide-react"
import { Button } from "@/components/ui/button"

const buyers = [
  { icon: BadgeCheck, text: "Znajdź unikatowe, zweryfikowane przedmioty" },
  { icon: Users, text: "Skontaktuj się z lokalnymi kolekcjonerami" },
  { icon: Handshake, text: "Negocjuj ceny bezpośrednio ze sprzedającym" },
]

const sellers = [
  { icon: Users, text: "Dotrzyj do pasjonatów i poważnych kupujących" },
  { icon: Tag, text: "Wystawiaj ogłoszenia całkowicie za darmo" },
  { icon: HandCoins, text: "Zamień starocie z Twojego strychu na gotówkę" },
]

export function TradersSection() {
  return (
    <section className="border-b border-border bg-background py-16 md:py-24" aria-labelledby="traders-heading">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="traders-heading" className="text-balance font-serif text-3xl font-bold text-parchment md:text-4xl">
            Jak to działa?
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Niezależnie od tego, czy szukasz skarbów, czy chcesz sprzedać rodzinne pamiątki —
            Giełda Staroci łączy pasjonatów historii w całej Polsce.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {/* Buyers */}
          <div className="rounded-xl border border-border bg-card p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold/15 text-gold">
                <Search className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="font-serif text-2xl font-bold text-parchment">Dla Kupujących</h3>
            </div>
            <ul className="mt-6 space-y-4">
              {buyers.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="leading-relaxed text-foreground">{text}</span>
                </li>
              ))}
            </ul>
            <Button className="mt-8 w-full bg-gold text-gold-foreground hover:bg-gold/90">
              Przeglądaj ogłoszenia
            </Button>
          </div>

          {/* Sellers */}
          <div className="rounded-xl border border-border bg-card p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold/15 text-gold">
                <HandCoins className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="font-serif text-2xl font-bold text-parchment">Dla Sprzedających</h3>
            </div>
            <ul className="mt-6 space-y-4">
              {sellers.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="leading-relaxed text-foreground">{text}</span>
                </li>
              ))}
            </ul>
            <Button
              variant="outline"
              className="mt-8 w-full border-gold/50 bg-transparent text-parchment hover:bg-gold/10 hover:text-gold"
            >
              Dodaj ogłoszenie za darmo
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
