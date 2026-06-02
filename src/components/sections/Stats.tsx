import type { Statystyka } from "@/types";
import { statystyki } from "@/content/statystyki";

export default function Stats({
  items = statystyki,
}: {
  items?: Statystyka[];
}) {
  return (
    <section className="bg-ink py-14 text-cream">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {items.map(({ n, l }) => (
            <div key={l} className="text-center">
              <div className="font-display text-4xl font-bold text-sunny md:text-5xl">
                {n}
              </div>
              <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-cream/60">
                {l}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
