# ADR-0002: Migracja stacku na Next.js 15 + TypeScript strict + Tailwind 4

- **Data:** 2026-06-02
- **Status:** accepted
- **Autor:** zespół DentAria

## Kontekst

Pierwsza iteracja frontu DentArii powstała w czystym JS / Next.js 14 / Tailwind 3, bez katalogu
`src/`, bez API i bez integracji n8n, w estetyce „luxury teal". Tymczasem dokumentacja docelowa
(`docs/CLAUDE.md` §3, `ARCHITECTURE.md`, `DATA_MODEL.md`) opisuje inny, docelowy stan: Next.js 15
(App Router), React 19, TypeScript strict, Tailwind 4, shadcn/ui + lucide-react, struktura `src/`,
Route Handlery jako BFF do n8n, walidacja zod, react-hook-form. Równolegle przyjęto nowy kierunek
wizualny (playful żółty z referencji). Trzeba zdecydować, czy migrować stack w całości.

## Rozważane opcje

1. **Zostać na JS / Next 14 / Tailwind 3** — tylko zmiana stylu.
   - Plusy: najmniej pracy.
   - Minusy: rozjazd z dokumentacją (źródłem prawdy); brak typów = większe ryzyko regresji na
     kontraktach n8n; brak gotowych komponentów (shadcn); dług techniczny rośnie.
2. **Pełna migracja: Next 15 + React 19 + TS strict + Tailwind 4 + shadcn/ui + `src/`.**
   - Plusy: zgodność z docelową architekturą i kontraktami; typowane payloady n8n (zod →
     `z.infer`); App Router + Server Components domyślnie (SEO/perf); Tailwind 4 `@theme` =
     tokeny w jednym miejscu; shadcn/ui przyspiesza budowę dostępnych komponentów.
   - Minusy: większy jednorazowy nakład; trzeba zadbać o zgodność peer-deps (React 19).

## Decyzja

Wybieramy **opcję 2 — pełną migrację**. Projekt docelowo wdrażany na Vercel z czatem i
formularzem n8n; typy i zgodność z dokumentacją są kluczowe, a build Vercela blokuje deploy przy
błędach TS/ESLint, więc strict od początku się opłaca.

## Konsekwencje

- **Pozytywne:** spójność z `docs/`, bezpieczne kontrakty (zod + TS), dostępne komponenty,
  tokeny w `@theme`, czytelna struktura `src/`.
- **Negatywne / koszty:** jednorazowy koszt migracji; konieczność pilnowania peer-deps (Next 15
  / React 19); część komponentów shadcn pisana ręcznie pod Tailwind 4.
- **Co trzeba teraz zrobić:** `package.json` (deps §3), `tsconfig.json` (strict, paths `@/*`),
  `postcss.config.mjs` (`@tailwindcss/postcss`), `globals.css` (`@import "tailwindcss"` + `@theme`),
  migracja treści do `src/content/*`, usunięcie starych `app/`, `components/`, `jsconfig.json`,
  `tailwind.config.js`.

## Linki

- CLAUDE.md §3–4, ARCHITECTURE.md, DATA_MODEL.md
- `tsconfig.json`, `postcss.config.mjs`, `src/app/globals.css`, `package.json`
