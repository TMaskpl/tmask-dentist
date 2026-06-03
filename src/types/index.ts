export type { ChatRequest, ChatResponse } from "@/lib/validation/chat";
export type { RezerwacjaRequest } from "@/lib/validation/rezerwacja";

/** Ack zwracany przez /api/rezerwacja do klienta. */
export interface RezerwacjaAck {
  ok: boolean;
  ref?: string;
  /** true gdy n8n nieskonfigurowane — UI pokazuje fallback. */
  fallback?: boolean;
  /** Wiadomość od n8n np. "termin zajęty". */
  message?: string;
}

/** Kategoria usług prezentowana na /uslugi. */
export interface Usluga {
  title: string;
  desc: string;
  price: string;
  time: string;
}

export interface KategoriaUslug {
  name: string;
  icon: string;
  services: Usluga[];
}

export interface CzlonekZespolu {
  initials: string;
  name: string;
  role: string;
  bio: string;
}

export interface Wartosc {
  title: string;
  desc: string;
  icon: string;
}

export interface Statystyka {
  n: string;
  l: string;
}

export interface PytanieFaq {
  q: string;
  a: string;
}
