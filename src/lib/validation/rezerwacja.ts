import { z } from "zod";

const telefonRegex = /^[0-9+()\s-]{6,20}$/;

export const rezerwacjaSchema = z.object({
  imie: z
    .string()
    .min(2, "Podaj imię i nazwisko (min. 2 znaki)")
    .max(100, "Maksymalnie 100 znaków"),
  email: z.string().email("Podaj poprawny adres e-mail"),
  telefon: z
    .string()
    .regex(telefonRegex, "Podaj poprawny numer telefonu")
    .optional()
    .or(z.literal("")),
  usluga: z.string().min(1, "Wybierz usługę"),
  termin: z.string().min(1, "Wybierz preferowany termin"),
  wiadomosc: z.string().max(2000, "Maksymalnie 2000 znaków").optional(),
  // honeypot: musi być puste — boty zwykle je wypełniają
  _hp: z.string().max(0).optional(),
});

export type RezerwacjaRequest = z.infer<typeof rezerwacjaSchema>;
