import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

import { ToothMark, Sparkle } from "@/components/decor/Decor";
import { footerLinks } from "@/content/nawigacja";
import { kontakt } from "@/content/kontakt";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-cream">
      <Sparkle className="pointer-events-none absolute right-10 top-10 size-8 text-sunny/40" />
      <Sparkle className="pointer-events-none absolute bottom-16 left-16 size-5 text-sunny/30" />

      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-12 grid grid-cols-1 gap-12 md:grid-cols-3">
          <div>
            <div className="mb-5 flex items-center gap-2.5">
              <span className="flex size-10 items-center justify-center rounded-2xl bg-sunny text-ink">
                <ToothMark className="size-5" />
              </span>
              <span className="font-display text-2xl font-bold">
                Dent<span className="text-sunny">Aria</span>
              </span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-cream/70">
              Stomatologia z uśmiechem — ciepłe, bezbolesne leczenie dla całej
              rodziny. Twój uśmiech jest naszą największą radością.
            </p>
          </div>

          <div>
            <h3 className="mb-5 text-[11px] font-bold uppercase tracking-[0.16em] text-sunny">
              Nawigacja
            </h3>
            <ul className="space-y-3">
              {footerLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-cream/75 transition-colors hover:text-sunny"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-[11px] font-bold uppercase tracking-[0.16em] text-sunny">
              Kontakt
            </h3>
            <ul className="space-y-3 text-sm text-cream/75">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-sunny" />
                <span>
                  {kontakt.adres.ulica}
                  <br />
                  {kontakt.adres.miasto}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="size-4 shrink-0 text-sunny" />
                <a
                  href={kontakt.telefonHref}
                  className="transition-colors hover:text-sunny"
                >
                  {kontakt.telefon}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="size-4 shrink-0 text-sunny" />
                <a
                  href={kontakt.emailHref}
                  className="transition-colors hover:text-sunny"
                >
                  {kontakt.email}
                </a>
              </li>
              <li className="pt-2 text-cream/60">
                <span className="text-sunny">Pon–Pt:</span> 8:00–20:00
                {"  ·  "}
                <span className="text-sunny">Sob:</span> 9:00–14:00
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-cream/10 pt-8 md:flex-row">
          <p className="text-xs text-cream/50">
            © {new Date().getFullYear()} DentAria. Wszelkie prawa zastrzeżone.
          </p>
          <p className="text-xs text-cream/50">
            Projekt: <span className="text-sunny">TMask</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
