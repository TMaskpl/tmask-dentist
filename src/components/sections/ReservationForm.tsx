"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { rezerwacjaSchema, type RezerwacjaRequest } from "@/lib/validation/rezerwacja";
import { opcjeUslug } from "@/content/uslugi";
import { kontakt } from "@/content/kontakt";

type Status = "idle" | "success" | "fallback" | "taken";

export default function ReservationForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [takenMsg, setTakenMsg] = useState<string | null>(null);
  const today = new Date().toISOString().split("T")[0];

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RezerwacjaRequest>({
    resolver: zodResolver(rezerwacjaSchema),
    defaultValues: {
      imie: "",
      email: "",
      telefon: "",
      usluga: "",
      termin: "",
      godzina: "",
      wiadomosc: "",
      _hp: "",
    },
  });

  const usluga = watch("usluga");

  async function onSubmit(values: RezerwacjaRequest) {
    try {
      const res = await fetch("/api/rezerwacja", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data: { ok: boolean; fallback?: boolean; message?: string } = await res.json();
      if (data.ok) {
        setStatus("success");
      } else if (data.message) {
        setTakenMsg(data.message);
        setStatus("taken");
      } else {
        setStatus("fallback");
      }
    } catch {
      setStatus("fallback");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-3xl border-2 border-border bg-white p-12 text-center">
        <div className="mx-auto mb-6 flex size-20 items-center justify-center rounded-full bg-sunny text-ink">
          <Check className="size-10" strokeWidth={3} />
        </div>
        <h2 className="font-display text-3xl font-bold text-ink">Dziękujemy!</h2>
        <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-ink-soft">
          Twoja prośba o wizytę została wysłana. Skontaktujemy się w ciągu 24
          godzin, by potwierdzić termin.
        </p>
        <button
          onClick={() => {
            reset();
            setStatus("idle");
          }}
          className="mt-8 text-sm font-bold text-sunny-dark underline underline-offset-4 hover:text-ink"
        >
          Nowa rezerwacja
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-3xl border-2 border-border bg-white p-8"
      noValidate
    >
      <h2 className="font-display text-2xl font-bold text-ink">
        Formularz rezerwacji
      </h2>

      {status === "fallback" && (
        <div className="mt-6 rounded-2xl border-2 border-sunny bg-sunny-soft px-4 py-3 text-sm text-ink">
          Nie udało się wysłać formularza automatycznie. Napisz do nas na{" "}
          <a href={kontakt.emailHref} className="font-bold underline">
            {kontakt.email}
          </a>{" "}
          lub zadzwoń:{" "}
          <a href={kontakt.telefonHref} className="font-bold underline">
            {kontakt.telefon}
          </a>
          .
        </div>
      )}

      {status === "taken" && takenMsg && (
        <div className="mt-6 rounded-2xl border-2 border-destructive/40 bg-destructive/5 px-4 py-3 text-sm font-semibold text-destructive">
          {takenMsg}
        </div>
      )}

      {/* honeypot — ukryte, dla botów */}
      <div className="absolute left-[-9999px]" aria-hidden="true">
        <label htmlFor="_hp">Nie wypełniaj</label>
        <input id="_hp" type="text" tabIndex={-1} autoComplete="off" {...register("_hp")} />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <Label htmlFor="imie">Imię i nazwisko *</Label>
          <Input
            id="imie"
            placeholder="Jan Kowalski"
            className="mt-2"
            aria-invalid={!!errors.imie}
            {...register("imie")}
          />
          {errors.imie && (
            <p className="mt-1.5 text-xs font-semibold text-destructive">
              {errors.imie.message}
            </p>
          )}
        </div>
        <div>
          <Label htmlFor="telefon">Telefon *</Label>
          <Input
            id="telefon"
            type="tel"
            placeholder="+48 123 456 789"
            className="mt-2"
            aria-invalid={!!errors.telefon}
            {...register("telefon")}
          />
          {errors.telefon && (
            <p className="mt-1.5 text-xs font-semibold text-destructive">
              {errors.telefon.message}
            </p>
          )}
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="email">E-mail *</Label>
          <Input
            id="email"
            type="email"
            placeholder="jan@example.com"
            className="mt-2"
            aria-invalid={!!errors.email}
            {...register("email")}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs font-semibold text-destructive">
              {errors.email.message}
            </p>
          )}
        </div>
        <div>
          <Label htmlFor="termin">Preferowana data *</Label>
          <Input
            id="termin"
            type="date"
            min={today}
            className="mt-2"
            aria-invalid={!!errors.termin}
            {...register("termin")}
          />
          {errors.termin && (
            <p className="mt-1.5 text-xs font-semibold text-destructive">
              {errors.termin.message}
            </p>
          )}
        </div>
        <div>
          <Label htmlFor="godzina">Godzina *</Label>
          <Input
            id="godzina"
            type="time"
            min="08:00"
            max="20:00"
            step={1800}
            className="mt-2"
            aria-invalid={!!errors.godzina}
            {...register("godzina")}
          />
          {errors.godzina && (
            <p className="mt-1.5 text-xs font-semibold text-destructive">
              {errors.godzina.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-6">
        <Label htmlFor="usluga">Rodzaj usługi *</Label>
        <Select
          value={usluga}
          onValueChange={(v) =>
            setValue("usluga", v, { shouldValidate: true })
          }
        >
          <SelectTrigger id="usluga" className="mt-2" aria-invalid={!!errors.usluga}>
            <SelectValue placeholder="Wybierz usługę…" />
          </SelectTrigger>
          <SelectContent>
            {opcjeUslug.map((s) => (
              <SelectItem key={s} value={s}>
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.usluga && (
          <p className="mt-1.5 text-xs font-semibold text-destructive">
            {errors.usluga.message}
          </p>
        )}
      </div>

      <div className="mt-6">
        <Label htmlFor="wiadomosc">Dodatkowe informacje</Label>
        <Textarea
          id="wiadomosc"
          rows={4}
          placeholder="Opisz swój problem lub zadaj pytanie…"
          className="mt-2 resize-none"
          {...register("wiadomosc")}
        />
        {errors.wiadomosc && (
          <p className="mt-1.5 text-xs font-semibold text-destructive">
            {errors.wiadomosc.message}
          </p>
        )}
      </div>

      <Button type="submit" className="mt-8 w-full" size="lg" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="animate-spin" />
            Wysyłanie…
          </>
        ) : (
          "Wyślij prośbę o wizytę"
        )}
      </Button>
      <p className="mt-4 text-center text-xs text-ink-soft">
        Pola oznaczone * są wymagane. Odpowiemy w ciągu 24 godzin.
      </p>
    </form>
  );
}
