import type { Metadata } from "next";
import { MapPin, Phone, Mail } from "lucide-react";

import PageHeader from "@/components/sections/PageHeader";
import ReservationForm from "@/components/sections/ReservationForm";
import { Button } from "@/components/ui/button";
import { kontakt, godziny } from "@/content/kontakt";

export const metadata: Metadata = {
  title: "Rezerwacje",
  description:
    "Umów wizytę w klinice DentAria online — szybko, wygodnie i bez stresu.",
};

export default function RezerwacjePage() {
  return (
    <>
      <PageHeader
        eyebrow="Online"
        title="Umów"
        accent="wizytę"
        description="Wypełnij formularz, a skontaktujemy się z Tobą w ciągu 24 godzin, by potwierdzić termin i odpowiedzieć na wszystkie pytania."
      />

      <section className="bg-cream py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <ReservationForm />
            </div>

            <div className="space-y-6">
              <div className="rounded-3xl border-2 border-border bg-white p-6">
                <h3 className="font-display text-xl font-bold text-ink">
                  Dane kontaktowe
                </h3>
                <ul className="mt-5 space-y-4 text-sm text-ink-soft">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 size-5 shrink-0 text-sunny-dark" />
                    <span>
                      {kontakt.adres.ulica}
                      <br />
                      {kontakt.adres.miasto}
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="size-5 shrink-0 text-sunny-dark" />
                    <a
                      href={kontakt.telefonHref}
                      className="font-semibold transition-colors hover:text-ink"
                    >
                      {kontakt.telefon}
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Mail className="size-5 shrink-0 text-sunny-dark" />
                    <a
                      href={kontakt.emailHref}
                      className="font-semibold transition-colors hover:text-ink"
                    >
                      {kontakt.email}
                    </a>
                  </li>
                </ul>
              </div>

              <div className="rounded-3xl border-2 border-border bg-white p-6">
                <h3 className="font-display text-xl font-bold text-ink">
                  Godziny otwarcia
                </h3>
                <ul className="mt-5 space-y-2.5">
                  {godziny.map(({ day, h }) => (
                    <li
                      key={day}
                      className="flex justify-between text-sm"
                    >
                      <span className="text-ink-soft">{day}</span>
                      <span
                        className={
                          h === "nieczynne"
                            ? "font-bold text-destructive"
                            : "font-bold text-ink"
                        }
                      >
                        {h}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl bg-ink p-6 text-cream">
                <h3 className="font-display text-xl font-bold">
                  Pilna potrzeba?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/70">
                  Zadzwoń bezpośrednio — przyjmujemy nagłe przypadki w dniu
                  kontaktu.
                </p>
                <Button asChild className="mt-5 w-full">
                  <a href={kontakt.telefonHref}>
                    <Phone />
                    Zadzwoń teraz
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
