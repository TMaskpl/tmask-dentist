export const kontakt = {
  marka: "DentAria",
  tagline: "Stomatologia z uśmiechem",
  adres: {
    ulica: "ul. Zębowa 12",
    miasto: "00-001 Warszawa",
  },
  telefon: "+48 123 456 789",
  telefonHref: "tel:+48123456789",
  email: "kontakt@dentaria.pl",
  emailHref: "mailto:kontakt@dentaria.pl",
} as const;

export const godziny = [
  { day: "Poniedziałek", h: "8:00 – 20:00" },
  { day: "Wtorek", h: "8:00 – 20:00" },
  { day: "Środa", h: "8:00 – 20:00" },
  { day: "Czwartek", h: "8:00 – 20:00" },
  { day: "Piątek", h: "8:00 – 20:00" },
  { day: "Sobota", h: "9:00 – 14:00" },
  { day: "Niedziela", h: "nieczynne" },
] as const;
