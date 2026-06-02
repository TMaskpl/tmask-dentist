import { Sparkle } from "@/components/decor/Decor";
import { statystykiONas } from "@/content/statystyki";

export default function Story() {
  return (
    <section className="bg-cream py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-sunny-dark">
              Nasza historia
            </span>
            <h2 className="mt-3 font-display text-4xl font-bold leading-tight text-ink md:text-5xl">
              Klinika z pasją do{" "}
              <span className="text-sunny-dark">szczerych uśmiechów</span>
            </h2>
            <div className="mt-7 space-y-4 leading-relaxed text-ink-soft">
              <p>
                DentAria powstała w 2009 roku z marzenia dr Anny Kowalskiej o
                miejscu, gdzie pacjenci są traktowani z szacunkiem, a leczenie
                odbywa się w atmosferze spokoju i pełnego zaufania.
              </p>
              <p>
                Od początku stawiamy na najnowsze technologie i ciągły rozwój
                zespołu. Dziś pracuje u nas 6 specjalistów gotowych zadbać o
                Twoje uzębienie — od profilaktyki po zaawansowane leczenie.
              </p>
              <p>
                Naszą misją jest nie tylko leczenie, ale przede wszystkim
                edukacja i profilaktyka. Bo piękny uśmiech zaczyna się od
                regularnych wizyt i dobrej relacji z dentystą.
              </p>
            </div>
          </div>

          {/* Stats card */}
          <div className="relative">
            <Sparkle className="absolute -left-4 -top-4 z-20 size-8 text-sunny-dark anim-wiggle" />
            <div className="relative z-10 rounded-[2rem] bg-ink p-10 text-cream shadow-[0_8px_0_0_var(--color-ink-soft)]">
              <div className="font-display text-7xl font-bold leading-none text-sunny">
                15
              </div>
              <div className="mt-1 text-sm text-cream/60">lat doświadczenia</div>
              <div className="mt-10 grid grid-cols-2 gap-6">
                {statystykiONas.map(({ n, l }) => (
                  <div key={l}>
                    <div className="font-display text-3xl font-bold">{n}</div>
                    <div className="mt-0.5 text-xs text-cream/60">{l}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute -bottom-5 -right-5 -z-0 size-36 rounded-3xl bg-sunny-soft" />
            <div className="absolute -left-5 -top-5 -z-0 size-24 rounded-2xl bg-mint/40" />
          </div>
        </div>
      </div>
    </section>
  );
}
