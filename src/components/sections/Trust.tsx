import { Icon } from "@/components/Icon";
import { filaryZaufania } from "@/content/wartosci";

export default function Trust() {
  return (
    <section className="border-y-2 border-border bg-cream-deep py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {filaryZaufania.map(({ title, desc, icon }) => (
            <div key={title} className="flex items-start gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-sunny text-ink">
                <Icon name={icon} className="size-6" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-ink">
                  {title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">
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
