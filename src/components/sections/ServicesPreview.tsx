import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Icon } from "@/components/Icon";
import { Sparkle } from "@/components/decor/Decor";
import { kategorieUslug } from "@/content/uslugi";

export default function ServicesPreview() {
  return (
    <section className="relative overflow-hidden bg-cream py-24">
      <Sparkle className="pointer-events-none absolute left-10 top-16 size-6 text-sunny anim-wiggle" />

      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-14 text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-sunny-dark">
            Co dla Ciebie mamy
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold text-ink md:text-5xl">
            Trzy drogi do{" "}
            <span className="text-sunny-dark">pięknego uśmiechu</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {kategorieUslug.map(({ name, icon, services }) => (
            <Link
              key={name}
              href="/uslugi"
              className="group relative rounded-3xl border-2 border-border bg-white p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-sunny hover:shadow-xl"
            >
              <div className="mb-6 flex size-16 items-center justify-center rounded-2xl bg-sunny-soft text-ink transition-colors group-hover:bg-sunny">
                <Icon name={icon} className="size-8" />
              </div>
              <h3 className="font-display text-2xl font-bold text-ink">
                {name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                {services[0]?.desc}
              </p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-sunny-dark">
                Zobacz więcej
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
