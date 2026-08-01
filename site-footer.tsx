import { Landmark } from "lucide-react"

const columns = [
  { title: "Kategorie", links: ["Monety", "Znaczki", "Meble", "Militaria", "Porcelana", "Inne"] },
  { title: "Giełda Staroci", links: ["O nas", "Jak to działa", "Kalendarz giełd", "Kontakt"] },
  { title: "Pomoc", links: ["Regulamin", "Bezpieczeństwo", "Weryfikacja", "Polityka prywatności"] },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-gold">
                <Landmark className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="font-serif text-lg font-bold text-parchment">
                Giełda <span className="text-gold">Staroci</span>
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Internetowa giełda antyków i staroci. Miejsce, gdzie przeszłość spotyka przyszłość.
            </p>
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="font-serif text-sm font-semibold uppercase tracking-wider text-parchment">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-gold">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-10 border-t border-border pt-6 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Giełda Staroci. Wszelkie prawa zastrzeżone.
        </div>
      </div>
    </footer>
  )
}
