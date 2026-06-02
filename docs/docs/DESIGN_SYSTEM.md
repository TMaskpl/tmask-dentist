# Design System — DentAria (playful yellow)

> Kontrakt wizualny strony DentAria. **To źródło prawdy dla wyglądu.** Wszystkie nowe
> sekcje i komponenty muszą trzymać się tych tokenów i wzorców.
>
> ⚠️ `docs/design-proposal.md` opisuje **stary, porzucony** kierunek „Luxury Dental Spa"
> (teal + Cormorant). **Jest nieaktualny** — obowiązuje ten dokument oraz referencja
> w `docs/docs/design/references/`.

---

## 1. Charakter marki

Ciepły, przyjazny, „playful" — stomatologia bez stresu dla **całej rodziny**.
Słoneczna żółć + krem, zaokrąglone kształty, odręczne bazgroły, uśmiechnięte buźki.
Profesjonalnie, ale lekko. Marka: **DentAria**, tagline: **„Stomatologia z uśmiechem"**.

Referencja kierunkowa: `docs/docs/design/references/Zrzut ekranu 2026-06-2 o 06.54.55.png`.

---

## 2. Paleta kolorów

Tokeny zdefiniowane w `src/app/globals.css` w bloku `@theme` (Tailwind 4). Używaj
klas Tailwinda (`bg-sunny`, `text-ink`, `border-border`…), **nie wpisuj hexów na sztywno**.

| Token (klasa)     | Hex       | Użycie |
|-------------------|-----------|--------|
| `sunny`           | `#FFC83D` | primary — przyciski, kółka, akcenty, podświetlenia |
| `sunny-soft`      | `#FFE9A8` | bloby tła, badge, hover-tła, sekcje przejściowe |
| `sunny-dark`      | `#F0B429` | hover primary, „solid shadow" przycisków, focus ring |
| `cream`           | `#FFFBF0` | tło strony i jasnych sekcji |
| `cream-deep`      | `#FFF3D6` | muted/hover tła, naprzemienne sekcje |
| `ink`             | `#1F1B16` | nagłówki, tekst główny, ciemne sekcje (stats, stopka) |
| `ink-soft`        | `#6B6256` | tekst pomocniczy / muted |
| `mint`            | `#9BD8C4` | **rzadki** akcent „dental fresh" (np. jedna buźka, drobny detal) |
| `border` / `input`| `#F1E6CF` | obramowania kart i pól |
| `destructive`     | `#E5484D` | błędy walidacji |

**Zasady:**
- Tło domyślne = `cream`. Białe (`#fff`) tylko dla kart (`--color-card`).
- Sekcje ciemne (hero stats, stopka, CTA „pilna potrzeba") = `ink`.
- `mint` stosuj oszczędnie — żółć ma dominować.
- Mapowania semantyczne shadcn (`primary`, `secondary`, `muted`, `accent`, `ring`…)
  są już podpięte pod paletę — komponenty `ui/` dziedziczą je automatycznie.

---

## 3. Typografia

Fonty ładowane przez `next/font/google` w `src/app/layout.tsx`, wystawione jako zmienne
CSS i zmapowane w `@theme`.

| Rola            | Font (token)        | Wagi | Zastosowanie |
|-----------------|---------------------|------|--------------|
| Display/nagłówki| **Fredoka** (`font-display`) | 400–700 | h1–h4 (auto przez `@layer base`), liczby, akcenty |
| Body/UI         | **Nunito** (`font-sans`)     | 400–800 | tekst, przyciski, pola, nawigacja |

- `h1`–`h4` automatycznie dostają `font-display` + `letter-spacing: -0.01em` (warstwa base).
- Słowo-akcent w nagłówku wyróżniaj kolorem `text-sunny` (+ ewentualnie `.underline-doodle`
  z falowanym podkreśleniem SVG z `components/decor`).
- Body: `font-sans`, kolor `text-ink` lub `text-ink-soft` dla mniej ważnych treści.

---

## 4. Kształty, promienie, cienie

- **Promienie** (`@theme`): `--radius: 1.25rem`. Karty: `rounded-2xl`/`rounded-3xl`,
  przyciski i badge: `rounded-full` (pill). Unikaj ostrych rogów.
- **Przyciski** (`components/ui/button.tsx`) — styl „zabawkowy solid shadow”:
  - `default`: `bg-sunny text-ink` + dolny cień `shadow-[0_4px_0_0_var(--color-sunny-dark)]`,
    na hover przesuwa się w dół (`translate-y-0.5`), na active „dociska” (`translate-y-1`).
  - warianty: `outline`, `ghost`, `ink` (ciemny), `link`. Rozmiary: `sm`/`default`/`lg`/`icon`.
  - **Zawsze używaj `<Button>`**, nie składaj przycisku z surowych klas.
- **Karty**: białe tło, `border-border`, miękki hover (lekkie uniesienie/cień, `transition-all`).
- Cienie subtelne i ciepłe; główny „branding shadow” to ten żółty pod przyciskami.

---

## 5. Dekoracje (motywy graficzne)

Wszystkie jako **inline SVG**, self-contained, w `src/components/decor/Decor.tsx`.
**Brak zewnętrznych zdjęć/URL** (puste `public/`) — zamiast fotografii: kolorowe kółka
z buźkami/ilustracjami.

Repertuar: organiczne **bloby** (żółte/miętowe, za treścią), **strzałki** odręczne,
**iskierki/gwiazdki**, **falowane podkreślenia**, **plamki** (motyw inspiracji), 
**awatary-buźki** (zespół) w kółkach na żółtym tle. Dekoracje: `pointer-events-none`,
`aria-hidden`, niski kontrast / w tle — nie mogą przeszkadzać w czytaniu.

---

## 6. Animacje

Zdefiniowane w `globals.css` (`@theme` + `@layer utilities`). Klasy do użycia:

| Klasa | Efekt |
|-------|-------|
| `.anim-fade-up` | wjazd z dołu (reveal sekcji) |
| `.anim-fade-in` | pojawienie się |
| `.anim-float`   | delikatne unoszenie (bloby, buźki) |
| `.anim-wiggle`  | kołysanie (drobne akcenty) |
| `.d100`–`.d600` | opóźnienia (staggered reveal) |

- Hover/transition na kartach i przyciskach: `transition-all` (200–300 ms).
- **Dostępność:** `prefers-reduced-motion` jest obsłużone globalnie (animacje wyłączane) —
  nie nadpisuj tego.

---

## 7. Layout i sekcje

- Kontener treści: `max-w-6xl mx-auto px-6` (spójnie na wszystkich stronach).
- Rytm sekcji: naprzemiennie `cream` / `cream-deep` / białe karty, akcenty `sunny-soft`,
  „mocne” bloki (stats/CTA/stopka) na `ink`.
- **Nawigacja** (`components/layout/Navigation.tsx`, client): sticky; przezroczysta na hero,
  po scrollu kremowy frosted (`backdrop-blur`); pill-CTA „Umów wizytę”; mobile = drawer.
- **Stopka** (`components/layout/Footer.tsx`): ciemna (`ink`), kolumny brand/nawigacja/kontakt.
- **Widget czatu**: pływający żółty bąbel w prawym dolnym rogu (lazy, patrz FRONTEND_GUIDE).
- Każda podstrona zaczyna się od `PageHeader` (sekcja z badge + nagłówkiem + blobami).

Wzorcowe sekcje znajdziesz w `src/components/sections/`
(`Hero`, `Stats`, `ServicesPreview`, `Trust`, `Faq`, `CtaBanner`, `Story`, `Team`, `Values`,
`PageHeader`, `ReservationForm`). **Nową sekcję buduj na ich wzór, nie od zera.**

---

## 8. Dostępność (must-have)

- Semantyczny HTML, jeden `h1` na stronę, hierarchia nagłówków.
- Focus widoczny: globalny `:focus-visible` = 3px `sunny-dark` (nie usuwaj).
- Kontrast: tekst `ink`/`ink-soft` na jasnych tłach; na żółci używaj `ink`, **nie białego**.
- `alt`/`aria-label` dla ikon znaczących; dekoracje `aria-hidden`.
- Treść po polsku z pełnymi znakami diakrytycznymi.

---

## 9. Checklista przy dodawaniu UI

- [ ] Kolory wyłącznie z palety (klasy Tailwind), bez hexów inline
- [ ] Nagłówki w `font-display`, body w `font-sans`
- [ ] Przyciski przez `<Button>`; promienie zaokrąglone (`rounded-2xl`/`-full`)
- [ ] Dekoracje jako inline SVG z `decor/`, `aria-hidden`, `pointer-events-none`
- [ ] Reveal przez `.anim-fade-up` + `.dNNN`; szanuje `prefers-reduced-motion`
- [ ] Kontener `max-w-6xl mx-auto px-6`; spójny rytm sekcji
- [ ] Dostępność: focus, kontrast (ink na żółci), `alt`/`aria`
- [ ] Tekst PL z diakrytykami; ton ciepły/przyjazny
