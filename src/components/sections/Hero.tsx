import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Blob,
  DoodleArrow,
  Sparkle,
  WavyUnderline,
  FaceAvatar,
  Squiggle,
} from "@/components/decor/Decor";
import { kontakt } from "@/content/kontakt";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream pb-20 pt-32 md:pb-28 md:pt-40">
      {/* Background blobs */}
      <Blob className="pointer-events-none absolute -right-40 top-0 size-[42rem] text-sunny-soft/70" />
      <Blob className="pointer-events-none absolute -left-32 bottom-0 size-96 text-mint/20" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2">
        {/* Copy */}
        <div>
          <span className="anim-fade-up inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft shadow-sm">
            <span className="size-2 animate-pulse rounded-full bg-mint" />
            Przyjmujemy nowych pacjentów
          </span>

          <h1 className="anim-fade-up d100 mt-6 font-display text-5xl font-bold leading-[1.02] text-ink sm:text-6xl md:text-7xl">
            Uśmiech,
            <br />
            który{" "}
            <span className="relative inline-block text-sunny-dark">
              rozświetla
              <WavyUnderline className="absolute -bottom-2 left-0 h-3.5 w-full text-sunny" />
            </span>
            <br />
            cały dzień
            <Sparkle className="ml-3 inline-block size-8 text-sunny anim-wiggle" />
          </h1>

          <p className="anim-fade-up d200 mt-7 max-w-md text-lg leading-relaxed text-ink-soft">
            Ciepła, bezbolesna stomatologia dla całej rodziny. Od pierwszego
            ząbka po promienny uśmiech dorosłych — zadbamy o Was z troską i bez
            stresu.
          </p>

          <div className="anim-fade-up d300 mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/rezerwacje">
                Umów wizytę
                <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={kontakt.telefonHref}>
                <Phone />
                {kontakt.telefon}
              </a>
            </Button>
          </div>
        </div>

        {/* Avatar cluster (zamiast zdjęć — brak fotek w public/) */}
        <div className="anim-fade-in d200 relative mx-auto h-[26rem] w-full max-w-md">
          {/* big sun behind */}
          <div className="absolute right-6 top-6 size-72 rounded-full bg-sunny anim-float" />

          <div className="absolute right-0 top-0 size-44 overflow-hidden rounded-full border-[6px] border-cream shadow-xl">
            <FaceAvatar variant={0} className="size-full" />
          </div>
          <div className="absolute right-8 bottom-4 size-36 overflow-hidden rounded-full border-[6px] border-cream shadow-xl">
            <FaceAvatar variant={2} className="size-full" />
          </div>
          <div className="absolute left-2 top-32 size-40 overflow-hidden rounded-full border-[6px] border-cream shadow-xl">
            <FaceAvatar variant={4} className="size-full" />
          </div>

          {/* doodles */}
          <DoodleArrow className="absolute -left-2 top-8 size-16 -scale-x-100 text-ink/70" />
          <Sparkle className="absolute right-2 top-2 size-6 text-ink/80" />
          <Squiggle className="absolute -bottom-2 left-12 w-16 text-sunny-dark" />
        </div>
      </div>
    </section>
  );
}
