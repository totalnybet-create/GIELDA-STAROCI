import { Button } from "@/components/ui/button"
import { ItemCard, type Item } from "@/components/item-card"

const items: Item[] = [
  {
    id: 1,
    title: "Srebrny Rubinowy Pierścień XIX w.",
    price: 2400,
    location: "Legnica",
    category: "Inne",
    image: "/items/silver-ruby-ring.png",
  },
  {
    id: 2,
    title: "Kolekcja Znaczków PRL",
    price: 350,
    location: "Wrocław",
    category: "Znaczki",
    image: "/items/prl-stamps.png",
  },
  {
    id: 3,
    title: "Złota Moneta Dukat 1912",
    price: 8900,
    location: "Kraków",
    category: "Monety",
    image: "/items/gold-dukat-coin.png",
  },
  {
    id: 4,
    title: "Mosiężny Zegar Kominkowy",
    price: 1250,
    location: "Poznań",
    category: "Meble",
    image: "/items/antique-clock.png",
  },
  {
    id: 5,
    title: "Ręcznie Malowany Wazon Porcelanowy",
    price: 680,
    location: "Gdańsk",
    category: "Porcelana",
    image: "/items/porcelain-vase.png",
  },
  {
    id: 6,
    title: "Zestaw Odznaczeń Wojskowych",
    price: 1900,
    location: "Warszawa",
    category: "Militaria",
    image: "/items/military-medals.png",
  },
]

export function FeaturedItems() {
  return (
    <section className="border-b border-border py-16 md:py-24" aria-labelledby="featured-heading">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="featured-heading" className="font-serif text-3xl font-bold text-parchment md:text-4xl">
              Siatka Ogłoszeń
            </h2>
            <p className="mt-3 max-w-xl text-pretty leading-relaxed text-muted-foreground">
              Wybrane przedmioty od zaufanych kolekcjonerów z całej Polski.
            </p>
          </div>
          <Button
            variant="outline"
            className="border-gold/50 bg-transparent text-parchment hover:bg-gold/10 hover:text-gold"
          >
            Zobacz wszystkie ogłoszenia
          </Button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}
