import Link from 'next/link'

export const metadata = {
  title: 'O nas | DentAria',
  description: 'Poznaj historię kliniki DentAria i nasz zespół specjalistów.',
}

const team = [
  {
    initials: 'AK',
    name: 'Dr Anna Kowalska',
    role: 'Stomatolog ogólny',
    bio: 'Absolwentka WUM. Specjalizuje się w estetyce i profilaktyce dentystycznej. Pasjonatka bezbolesnej stomatologii i regularnego podnoszenia kwalifikacji.',
  },
  {
    initials: 'PN',
    name: 'Dr Piotr Nowak',
    role: 'Endodontolog',
    bio: 'Ekspert w leczeniu kanałowym i zaawansowanych przypadkach endodontycznych. Regularnie szkoli się za granicą i wprowadza najnowsze techniki.',
  },
  {
    initials: 'MW',
    name: 'Dr Marta Wiśniewska',
    role: 'Ortodontolog',
    bio: 'Specjalistka od aparatów stałych i nakładkowych. Pomogła setkom pacjentów osiągnąć piękny i zdrowy zgryz w każdym wieku.',
  },
]

const values = [
  { title: 'Nowoczesna technologia', desc: 'Cyfrowe RTG, systemy endoskopowe i najnowszy sprzęt diagnostyczny — inwestujemy w precyzję.' },
  { title: 'Leczenie bez bólu', desc: 'Skuteczne znieczulenia i spokojne tempo pracy sprawiają, że wizyta jest komfortowa.' },
  { title: 'Indywidualny plan', desc: 'Każdy pacjent otrzymuje plan leczenia dopasowany do swoich potrzeb i możliwości.' },
  { title: 'Transparentne ceny', desc: 'Pełny kosztorys przed każdą procedurą. Żadnych ukrytych opłat ani niespodzianek.' },
]

const statsGrid = [
  { n: '15', l: 'lat na rynku' },
  { n: '5 000+', l: 'pacjentów' },
  { n: '98%', l: 'zadowolonych' },
  { n: '3', l: 'gabinety' },
]

export default function ONas() {
  return (
    <>
      {/* Header */}
      <section className="relative bg-gradient-to-br from-teal-950 via-teal-900 to-teal-800 pt-40 pb-28 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-teal-700/20 -translate-y-1/2 translate-x-1/3 blur-3xl pointer-events-none" />
        <div className="max-w-6xl mx-auto px-6">
          <span className="font-sans text-[11px] uppercase tracking-[0.18em] text-teal-400 mb-4 block">Nasz zespół</span>
          <h1 className="font-serif font-light text-white mb-6" style={{ fontSize: 'clamp(2.8rem, 6vw, 4.5rem)' }}>
            O <span className="text-teal-300 italic">nas</span>
          </h1>
          <p className="font-sans text-teal-200/90 max-w-xl leading-relaxed">
            Jesteśmy małą, rodzinną kliniką dentystyczną działającą od 2009 roku. Zaufało nam już ponad 5 000 pacjentów z Warszawy i okolic.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none">
            <path d="M0 60L1440 60L1440 20C1200 56 960 0 720 24C480 48 240 0 0 32L0 60Z" fill="#F8FAFA" />
          </svg>
        </div>
      </section>

      {/* Story */}
      <section className="bg-cream-50 py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="font-sans text-[11px] uppercase tracking-[0.18em] text-teal-500 mb-4 block">Nasza historia</span>
              <h2 className="font-serif text-4xl md:text-5xl text-teal-900 font-light mb-8 leading-tight">
                Klinika z pasją<br />
                do <span className="text-teal-600 italic">pięknych uśmiechów</span>
              </h2>
              <div className="space-y-4 font-sans text-sm text-teal-600 leading-relaxed">
                <p>
                  DentAria powstała w 2009 roku z inicjatywy dr Anny Kowalskiej, która marzyła o miejscu, gdzie pacjenci będą traktowani z szacunkiem, a leczenie przeprowadzane w atmosferze spokoju i pełnego zaufania.
                </p>
                <p>
                  Od początku stawiamy na inwestycje w najnowsze technologie i ciągłe doskonalenie naszego zespołu. Dziś w klinice pracuje 6 specjalistów gotowych kompleksowo zadbać o Twoje uzębienie — od profilaktyki po zaawansowane leczenie.
                </p>
                <p>
                  Naszą misją jest nie tylko leczenie, ale przede wszystkim edukacja i profilaktyka. Bo zdrowy, piękny uśmiech zaczyna się od regularnych wizyt i dobrej relacji z dentystą.
                </p>
              </div>
            </div>

            {/* Stats card */}
            <div className="relative">
              <div className="bg-teal-800 rounded-2xl p-10 text-white relative z-10">
                <div className="font-serif text-8xl font-light text-teal-300 leading-none mb-1">15</div>
                <div className="font-sans text-sm text-teal-400 mb-10">lat doświadczenia</div>
                <div className="grid grid-cols-2 gap-6">
                  {statsGrid.map(({ n, l }) => (
                    <div key={l}>
                      <div className="font-serif text-3xl font-semibold text-white">{n}</div>
                      <div className="font-sans text-xs text-teal-400 mt-0.5">{l}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-36 h-36 bg-teal-100 rounded-2xl -z-0" />
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-cream-200 rounded-xl -z-0" />
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-white py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="font-sans text-[11px] uppercase tracking-[0.18em] text-teal-500 mb-3 block">Poznaj nas</span>
            <h2 className="font-serif text-4xl md:text-5xl text-teal-900 font-light">
              Nasz <span className="text-teal-600 italic">zespół</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map(({ initials, name, role, bio }) => (
              <div
                key={name}
                className="text-center p-8 rounded-2xl border border-cream-200 hover:border-teal-200 hover:shadow-xl hover:shadow-teal-50 transition-all duration-300"
              >
                <div className="w-24 h-24 bg-gradient-to-br from-teal-700 to-teal-800 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <span className="font-serif text-2xl font-semibold text-white">{initials}</span>
                </div>
                <h3 className="font-serif text-xl text-teal-900 mb-1">{name}</h3>
                <span className="font-sans text-[11px] uppercase tracking-widest text-teal-500 mb-5 block">{role}</span>
                <p className="font-sans text-sm text-teal-500 leading-relaxed">{bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-cream-50 py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="font-sans text-[11px] uppercase tracking-[0.18em] text-teal-500 mb-3 block">Nasze podejście</span>
            <h2 className="font-serif text-4xl md:text-5xl text-teal-900 font-light">
              Dlaczego <span className="text-teal-600 italic">DentAria?</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {values.map(({ title, desc }) => (
              <div key={title} className="flex gap-5 bg-white rounded-2xl p-6 border border-cream-200 hover:border-teal-100 hover:shadow-md transition-all duration-200">
                <div className="w-10 h-10 bg-teal-50 rounded-xl flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-serif text-lg text-teal-900 mb-1.5">{title}</h3>
                  <p className="font-sans text-sm text-teal-500 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-br from-teal-800 to-teal-700 py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="font-serif text-4xl md:text-5xl text-white font-light mb-6">
            Dołącz do naszych<br />
            <span className="text-teal-300 italic">pacjentów</span>
          </h2>
          <p className="font-sans text-teal-200 mb-10 max-w-md mx-auto">
            Umów się na wizytę i przekonaj się, że dentysta nie musi być straszny.
          </p>
          <Link
            href="/rezerwacje"
            className="inline-flex items-center gap-2 bg-white text-teal-800 font-sans font-semibold text-sm px-9 py-4 rounded-full hover:bg-cream-50 transition-all duration-200 hover:shadow-xl"
          >
            Umów pierwszą wizytę
          </Link>
        </div>
      </section>
    </>
  )
}
