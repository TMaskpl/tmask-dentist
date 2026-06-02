import { FaceAvatar, type AvatarVariant } from "@/components/decor/Decor";
import { zespol } from "@/content/zespol";

export default function Team() {
  return (
    <section className="bg-cream py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-16 text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-sunny-dark">
            Poznaj nas
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold text-ink md:text-5xl">
            Nasz <span className="text-sunny-dark">zespół</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {zespol.map(({ initials, name, role, bio }, i) => (
            <div
              key={name}
              className="group rounded-3xl border-2 border-border bg-white p-8 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-sunny hover:shadow-xl"
            >
              <div className="relative mx-auto mb-6 size-28">
                <div className="absolute inset-0 rounded-full bg-sunny transition-transform group-hover:rotate-6" />
                <FaceAvatar
                  variant={(i % 5) as AvatarVariant}
                  className="relative size-28 rounded-full border-4 border-cream"
                />
                <span className="absolute -bottom-1 -right-1 flex size-9 items-center justify-center rounded-full bg-ink font-display text-xs font-bold text-sunny">
                  {initials}
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-ink">{name}</h3>
              <span className="mt-1 block text-[11px] font-bold uppercase tracking-widest text-sunny-dark">
                {role}
              </span>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft">{bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
