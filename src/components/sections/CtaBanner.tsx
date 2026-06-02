import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Blob, Sparkle, DoodleArrow } from "@/components/decor/Decor";
import { kontakt } from "@/content/kontakt";

interface CtaBannerProps {
  title?: string;
  accent?: string;
  description?: string;
}

export default function CtaBanner({
  title = "Gotowy na",
  accent = "promienny uśmiech?",
  description = "Umów wizytę online lub zadzwoń — odezwiemy się w ciągu 24 godzin i znajdziemy idealny termin.",
}: CtaBannerProps) {
  return (
    <section className="bg-cream px-6 py-20">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] bg-sunny px-8 py-16 text-center shadow-[0_8px_0_0_var(--color-sunny-dark)] md:py-20">
        <Blob className="pointer-events-none absolute -right-16 -top-16 size-72 text-sunny-dark/30" />
        <Blob className="pointer-events-none absolute -bottom-20 -left-12 size-64 text-white/30" />
        <Sparkle className="pointer-events-none absolute left-12 top-10 size-7 text-ink/70 anim-wiggle" />
        <DoodleArrow className="pointer-events-none absolute right-10 bottom-10 size-16 text-ink/50" />

        <div className="relative">
          <h2 className="font-display text-4xl font-bold leading-tight text-ink md:text-5xl">
            {title} <br className="sm:hidden" />
            <span className="underline decoration-ink decoration-wavy decoration-4 underline-offset-8">
              {accent}
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-md text-base font-semibold text-ink/80">
            {description}
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" variant="ink">
              <Link href="/rezerwacje">
                Umów wizytę
                <ArrowRight />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-ink/30 bg-white/40 hover:bg-white/70"
            >
              <a href={kontakt.telefonHref}>
                <Phone />
                {kontakt.telefon}
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
