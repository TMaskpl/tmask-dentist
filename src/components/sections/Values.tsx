import { Icon } from "@/components/Icon";
import { wartosci } from "@/content/wartosci";

export default function Values() {
  return (
    <section className="bg-cream-deep py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-16 text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-sunny-dark">
            Nasze podejście
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold text-ink md:text-5xl">
            Dlaczego <span className="text-sunny-dark">DentAria?</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {wartosci.map(({ title, desc, icon }) => (
            <div
              key={title}
              className="flex gap-5 rounded-3xl border-2 border-border bg-white p-7 transition-all duration-200 hover:border-sunny hover:shadow-md"
            >
              <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-sunny-soft text-ink">
                <Icon name={icon} className="size-6" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-ink">
                  {title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
