# Skarby PRL — specyfikacja produktu

## Model produktu
Skarby PRL to cyfrowa wystawa / magazyn kolekcjonerski poświęcony przedmiotom z okresu PRL. Sprzedaż jest funkcją pomocniczą, a nie głównym modelem serwisu.

## Zasady sprzedaży
- brak koszyka
- brak checkoutu
- brak płatności online
- brak zamówień
- brak marketplace wielu sprzedawców
- tylko właściciel strony publikuje przedmioty dostępne do sprzedaży
- przy eksponacie może pojawić się cena opcjonalna oraz status dostępności
- CTA sprzedażowe: „Zapytaj o przedmiot”, „Skontaktuj się z właścicielem”, opcjonalnie „Zarezerwuj kontakt”

## Główne sekcje serwisu
1. Strona główna — redakcyjna prezentacja kolekcji
2. Eksponaty — katalog kolekcji
3. Strona eksponatu — osobna podstrona dla każdego przedmiotu
4. Aktualne oferty — wyłącznie przedmioty właściciela dostępne do sprzedaży
5. Historie / Reportaże — artykuły o wzornictwie, codzienności i kulturze PRL
6. Forum — społeczność, dyskusje, zdjęcia własnych przedmiotów użytkowników
7. O kolekcji
8. Kontakt

## Nawigacja mobilna
Menu wysuwane ma zawierać na pierwszym poziomie:
- Aktualne oferty
- Eksponaty
- Historie / Reportaże
- Forum
- O kolekcji
- Kontakt

## Role
### Właściciel / administrator
- pełny panel CMS
- dodawanie i edycja eksponatów
- oznaczanie przedmiotu jako dostępny / niedostępny / archiwalny
- opcjonalna cena
- publikowanie reportaży
- moderacja forum

### Użytkownik forum
- konto użytkownika
- zakładanie tematów
- komentarze
- dodawanie zdjęć własnych przedmiotów
- brak możliwości wystawiania ofert sprzedażowych w głównym katalogu

## Dane eksponatu
- tytuł
- slug
- zdjęcie główne
- galeria
- opis redakcyjny
- historia przedmiotu
- pochodzenie
- producent / huta / fabryka
- projektant, jeśli znany
- okres / rok
- materiał
- wymiary
- stan
- ciekawostki
- źródła / bibliografia
- status kolekcji
- dostępny na sprzedaż: tak/nie
- cena opcjonalna
- CTA kontaktowe
- SEO

## Kierunek UX/UI
- zaakceptowany design „Skarby PRL” jest źródłem prawdy
- mobile-first
- każda główna sekcja jako osobna podstrona
- bez gęstej siatki produktów na stronie głównej
- jeden przedmiot = duża, redakcyjna ekspozycja
- pomiędzy eksponatami wstawki historyczne i reportażowe
- stylistyka: muzeum + magazyn kolekcjonerski + premium vintage
- ciepły papier, beże, oliwka, bordo, grafit

## Fundament techniczny
Bazą funkcjonalną ma być oficjalny Payload Website Template, nie wariant e-commerce. Wykorzystujemy jego:
- panel administratora
- authentication i access control
- Pages
- Posts
- Media
- Categories
- layout builder
- drafts / preview / live preview
- SEO
- search
- redirects

Dodatkowe kolekcje do wykonania:
- Exhibits / Eksponaty
- ForumTopics / Tematy forum
- ForumPosts / Posty forum
- opcjonalnie ForumProfiles, jeśli nie wystarczy rozszerzenie Users

## Niedozwolone kierunki
- marketplace wielu sprzedawców
- koszyk i checkout
- karta produktu typu typowy sklep internetowy
- gęsta lista ofert jako dominanta strony
- przypadkowy template look
