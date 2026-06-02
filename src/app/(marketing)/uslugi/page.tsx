import type { Metadata } from "next";
import { Clock } from "lucide-react";

import PageHeader from "@/components/sections/PageHeader";
import CtaBanner from "@/components/sections/CtaBanner";
import { Icon } from "@/components/Icon";
import { kategorieUslug } from "@/content/uslugi";

export const metadata: Metadata = {
  title: "Usługi",
  description:
    "Pełna oferta DentArii: profilaktyka, estetyka i leczenie. Ciepła, bezbolesna stomatologia dla całej rodziny.",
};

export default function UslugiPage() {
  return (
    <>
      <PageHeader
        eyebrow="Oferta"
        title="Nasze"
        accent="usługi"
        description="Pełen zakres stomatologii — od regularnej profilaktyki, przez estetykę, po zaawansowane leczenie specjalistyczne. Wszystko w jednym przyjaznym miejscu."
      />

      <section className="bg-cream py-20">
        <div className="mx-auto max-w-6xl space-y-20 px-6">
          {kategorieUslug.map(({ name, icon, services }) => (
            <div key={name}>
              <div className="mb-10 flex items-center gap-4">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-sunny text-ink">
                  <Icon name={icon} className="size-6" />
                </div>
                <h2 className="font-display text-3xl font-bold text-ink md:text-4xl">
                  {name}
                </h2>
                <div className="h-1 flex-1 rounded-full bg-border" />
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {services.map(({ title, desc, price, time }) => (
                  <div
                    key={title}
                    className="group rounded-3xl border-2 border-border bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-sunny hover:shadow-lg"
                  >
                    <h3 className="font-display text-xl font-bold text-ink">
                      {title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                      {desc}
                    </p>
                    <div className="mt-5 flex items-center justify-between border-t-2 border-border pt-4">
                      <span className="rounded-full bg-sunny-soft px-3 py-1 text-sm font-bold text-ink">
                        {price}
                      </span>
                      <span className="flex items-center gap-1.5 text-xs font-semibold text-ink-soft">
                        <Clock className="size-3.5" />
                        {time}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner
        title="Nie wiesz, czego"
        accent="potrzebujesz?"
        description="Umów przegląd — nasz lekarz spokojnie obejrzy Twoje zęby i dobierze idealny plan leczenia."
      />
    </>
  );
}
