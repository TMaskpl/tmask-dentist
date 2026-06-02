# ADR-0001: Własny widget czatu zamiast `@n8n/chat`

- **Data:** 2026-06-02
- **Status:** accepted
- **Autor:** zespół DentAria

## Kontekst

Strona DentAria potrzebuje widgetu czatu podpiętego pod workflow n8n. `docs/CLAUDE.md` §3
dopuszcza dwie drogi: gotowy embed `@n8n/chat` albo własny komponent React + Route Handler
jako proxy. Czat musi być spójny wizualnie z playful-żółtą identyfikacją marki, lazy-loadowany
(minimalny JS na starcie), bezpieczny (URL i token webhooka nigdy w kliencie) i renderować
odpowiedzi jako tekst (bez `dangerouslySetInnerHTML`).

## Rozważane opcje

1. **`@n8n/chat` (gotowy embed)** — szybki start, mniej kodu.
   - Plusy: gotowe out-of-the-box, utrzymywane przez n8n.
   - Minusy: dodatkowa zależność i bundle; ograniczona kontrola nad stylem (trudno trafić w
     playful-żółty look); widget zwykle woła webhook n8n bezpośrednio z przeglądarki, co kłóci
     się z zasadą „przeglądarka nigdy nie woła n8n wprost" (ARCHITECTURE §1) — wyciekałby URL.
2. **Własny komponent React + Route Handler `/api/chat`** — pełna kontrola.
   - Plusy: 100% kontroli nad wyglądem i UX (zgodność z referencją); brak nowej zależności
     runtime; sekret/URL żyją wyłącznie w Route Handlerze; łatwy rate-limit i walidacja zod;
     odpowiedzi renderowane jako czysty tekst; lazy-load przez `next/dynamic` (ssr:false).
   - Minusy: trochę więcej kodu do utrzymania.

## Decyzja

Wybieramy **opcję 2 — własny widget**. Dla projektu demo z mocno brandowanym, playful UI
kontrola nad wyglądem i poprawny model bezpieczeństwa (BFF przez Route Handler) ważą więcej
niż oszczędność kilku linii kodu. Decyzja jest zgodna z architekturą (ukrycie webhooka za
`/api/chat`) i z zakazem dodawania zbędnych zależności.

## Konsekwencje

- **Pozytywne:** spójny wygląd, brak wycieku URL/tokenu, kontrola nad rate-limitem i walidacją,
  brak `@n8n/chat` w zależnościach.
- **Negatywne / koszty:** sami utrzymujemy logikę czatu (stan, scroll, fallback).
- **Co trzeba teraz zrobić:** `ChatWidget.tsx` (`'use client'`, lazy), Route Handler `/api/chat`
  (zod + rate-limit + fallback), `lib/n8n.ts` jako jedyny klient webhooka.

## Linki

- `src/components/chat/ChatWidget.tsx`, `src/app/api/chat/route.ts`, `src/lib/n8n.ts`
- ARCHITECTURE.md §1, §4; CLAUDE.md §3
