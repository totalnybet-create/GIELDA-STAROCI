import Image from "next/image"
import { MapPin, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

export interface Item {
  id: number
  title: string
  price: number
  location: string
  category: string
  image: string
}

const priceFormatter = new Intl.NumberFormat("pl-PL", {
  style: "currency",
  currency: "PLN",
  maximumFractionDigits: 0,
})

export function ItemCard({ item }: { item: Item }) {
  return (
    <article className="group overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-gold/50">
      <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
        <Image
          src={item.image || "/placeholder.svg"}
          alt={item.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full border border-gold/40 bg-background/85 px-3 py-1 text-xs font-medium text-gold backdrop-blur">
          {item.category}
        </span>
      </div>
      <div className="p-5">
        <h3 className="text-pretty font-serif text-lg font-semibold leading-snug text-parchment">
          {item.title}
        </h3>
        <div className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4 text-gold" aria-hidden="true" />
          {item.location}
        </div>
        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="font-serif text-xl font-bold text-gold">
            {priceFormatter.format(item.price)}
          </span>
          <Button size="sm" className="bg-gold text-gold-foreground hover:bg-gold/90">
            <Mail className="h-4 w-4" aria-hidden="true" />
            Skontaktuj się
          </Button>
        </div>
      </div>
    </article>
  )
}
