"use client"

import { useState } from "react"
import { Search, Menu, User, Plus, Landmark } from "lucide-react"
import { Button } from "@/components/ui/button"

const categories = ["Monety", "Znaczki", "Meble", "Militaria", "Porcelana", "Inne"]

export function SiteHeader() {
  const [activeCategory, setActiveCategory] = useState<string>("")
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 md:px-6">
        {/* Logo */}
        <a href="#" className="flex shrink-0 items-center gap-2" aria-label="Giełda Staroci — strona główna">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-gold">
            <Landmark className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="font-serif text-xl font-bold leading-none tracking-tight text-parchment md:text-2xl">
            Giełda <span className="text-gold">Staroci</span>
          </span>
        </a>

        {/* Search bar (desktop) */}
        <div className="ml-2 hidden flex-1 items-center lg:flex">
          <div className="flex w-full items-center rounded-md border border-border bg-card px-3 py-2 focus-within:ring-2 focus-within:ring-ring">
            <Search className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
            <input
              type="search"
              placeholder="Szukaj antyków, monet, znaczków..."
              aria-label="Szukaj przedmiotów"
              className="w-full bg-transparent px-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="ml-auto flex items-center gap-2">
          <Button variant="ghost" className="hidden text-foreground hover:bg-secondary sm:inline-flex">
            <User className="h-4 w-4" aria-hidden="true" />
            Zaloguj się
          </Button>
          <Button className="bg-gold text-gold-foreground hover:bg-gold/90">
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Wystaw przedmiot</span>
            <span className="sm:hidden">Wystaw</span>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label="Otwórz menu kategorii"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </Button>
        </div>
      </div>

      {/* Search bar (mobile) */}
      <div className="px-4 pb-3 lg:hidden">
        <div className="flex w-full items-center rounded-md border border-border bg-card px-3 py-2 focus-within:ring-2 focus-within:ring-ring">
          <Search className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
          <input
            type="search"
            placeholder="Szukaj antyków, monet, znaczków..."
            aria-label="Szukaj przedmiotów"
            className="w-full bg-transparent px-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
        </div>
      </div>

      {/* Category filters */}
      <nav
        aria-label="Kategorie"
        className={`border-t border-border ${menuOpen ? "block" : "hidden"} lg:block`}
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-2 md:px-6">
          <span className="mr-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Filtry:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory((c) => (c === cat ? "" : cat))}
              aria-pressed={activeCategory === cat}
              className={`rounded-full border px-3 py-1 text-sm transition-colors ${
                activeCategory === cat
                  ? "border-gold bg-gold text-gold-foreground"
                  : "border-border bg-card text-foreground hover:border-gold/50 hover:text-gold"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </nav>
    </header>
  )
}
