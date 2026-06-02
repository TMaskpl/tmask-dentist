> ⚠️ **DOKUMENT NIEAKTUALNY (ARCHIWALNY).** Opisany niżej kierunek „Luxury Dental Spa”
> (teal + Cormorant) został **porzucony**. Obowiązujący kierunek wizualny to playful
> żółć — patrz `docs/docs/DESIGN_SYSTEM.md` oraz referencja w `docs/docs/design/references/`.
> Zostawione wyłącznie jako historia decyzji.

# DentAria — Propozycja Projektu Graficznego

## Koncepcja wizualna

**Styl:** Luxury Dental Spa — elegancja kliniki premium połączona z ciepłem i przystępnością.  
**Inspiracje:** Luksusowe hotele boutique, szwajcarskie kliniki, editorial medyczny.  
**Zapamiętywalne:** Duża typografia w Cormorant na ciemnotealowym tle hero + eleganckie karty z hover-efektami kolorów.

---

## Paleta kolorów

| Rola           | Hex       | Użycie                              |
|----------------|-----------|-------------------------------------|
| Teal 950       | `#061E24` | Najciemniejszy — gradient hero      |
| Teal 900       | `#0F3D4A` | Gradient hero, stopka               |
| Teal 800       | `#0F4C5C` | Tło kart statystyk, CTA banner      |
| Teal 700       | `#156070` | Przyciski primary, hover nawigacji  |
| Teal 600       | `#1A7A8C` | Akcenty, linki, podkreślenia        |
| Teal 400       | `#2AAFC4` | Podkreślenia aktywnego linku, puls  |
| Teal 300       | `#5CC8DC` | Italic span w nagłówkach hero       |
| Cream 50       | `#F8FAFA` | Tło strony                          |
| White          | `#FFFFFF` | Tło kart, formularzy                |
| Gold           | `#C4924A` | Subtelny akcent (dekoracje)         |

---

## Typografia

| Rola       | Font                | Cechy                                      |
|------------|---------------------|--------------------------------------------|
| Nagłówki   | Cormorant Garamond  | Elegancki serif, weight 300–600, italic    |
| Body / UI  | DM Sans             | Geometryczny sans, weight 300–600          |

**Dlaczego Cormorant?** Nadaje klinice charakter premium medyczno-luksusowy — daleko od typowego "Roboto" stosowanego w stomatologicznych szablonach.

---

## Struktura i układ stron

### Strona główna (`/`)
```
[HERO]  Pełna wysokość, gradient teal-950 → teal-800
        Duży dekl. ząb SVG (opacity 4%) po prawej
        Badge "Przyjmujemy nowych pacjentów"
        H1 Cormorant 5.5rem, italic accent w teal-300
        2 CTA: [Umów wizytę (biały)] [Nasze usługi (outline)]
        Wave SVG przejście do sekcji

[STATS]  4 kolumny: 15+ lat / 5000+ pacjentów / 98% / 6 specjalistów
         Font Cormorant 6xl

[USŁUGI PREVIEW]  3 karty: Profilaktyka / Estetyka / Leczenie
                  Hover: ikona zmienia bg na teal-700, border na teal-200

[TRUST BAR]  3 filary: Bez bólu / Transparentne ceny / Indywidualnie

[CTA BANNER]  Gradient teal, duży Cormorant heading, 2 przyciski
```

### Usługi (`/uslugi`)
```
[PAGE HEADER]  Gradient hero + wave
[GRID USŁUG]   3 kategorie: Profilaktyka / Estetyka / Leczenie
               Każda karta: title, opis, cena, czas (w px border-top)
               Hover: border-teal-200 + shadow
[CTA BOTTOM]   Teal-50 bg, link do rezerwacji
```

### Rezerwacje (`/rezerwacje`)
```
[PAGE HEADER]  Gradient hero + wave
[2-KOLUMNY]    Lewa 2/3: formularz (white card, rounded-2xl)
                          Pola: imię, telefon, email, data, usługa, wiadomość
                          Po submit: ekran ✓ z potwierdzeniem
               Prawa 1/3: kontakt, godziny otwarcia, emergency CTA (teal-700 bg)
```

### O nas (`/o-nas`)
```
[PAGE HEADER]  Gradient hero + wave
[STORY]        2 kolumny: tekst + stats card (teal-800 bg, duże cyfry)
[TEAM]         3 karty z awatarami inicjałowymi (gradient teal circle)
[VALUES]       2x2 grid kart z checkmark
[CTA BANNER]   Gradient teal
```

---

## Komponenty UI

### Nawigacja
- Sticky, transparent na hero → frosted glass (bg-white/95 blur-md) po scrollowaniu
- Logo: ząb SVG + "DentAria" (Cormorant) + "Klinika Dentystyczna" (DM Sans 10px)
- Mobile: hamburger z animowanymi kreskami → drawer z linkami

### Przyciski
- **Primary:** `bg-white text-teal-900` lub `bg-teal-700 text-white`, `rounded-full`, hover shadow
- **Outline:** `border border-teal-500 text-white`, hover `bg-teal-600`
- Transition: 200ms all

### Karty usług
- `rounded-2xl border border-cream-200`
- Hover: `border-teal-200 shadow-xl shadow-teal-50`

### Wave dividers
- SVG `preserveAspectRatio="none"` między sekcjami
- Kolor dopasowany do tła następnej sekcji

---

## Technologia

| Element        | Wybór                        |
|----------------|------------------------------|
| Framework      | Next.js 14 (App Router)      |
| Styling        | Tailwind CSS 3.x             |
| Fonty          | Google Fonts via `next/font` |
| Deployment     | Vercel (zero-config)         |
| Komponenty     | RSC + `'use client'` gdzie trzeba |
| Ikony          | Inline SVG (Heroicons style) |

### Deployment na Vercel
1. Push repo do GitHub
2. Import projektu w vercel.com/new
3. Vercel automatycznie wykrywa Next.js
4. Deploy — gotowe bez konfiguracji

---

## Animacje

- `.anim-fade-up` + `.d100`–`.d600` — staggered reveal na hero (CSS only)
- Hover transitions na kartach: 200–300ms
- Navigation: smooth scroll, hamburger 300ms
- Puls badge na hero: `animate-pulse`
