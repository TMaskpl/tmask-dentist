import Link from 'next/link'

export const metadata = {
  title: 'DentAria — Klinika Dentystyczna Warszawa',
  description: 'Nowoczesna stomatologia w Warszawie. Umów wizytę online.',
}

const featuredServices = [
  {
    title: 'Profilaktyka',
    desc: 'Przeglądy, skaling, piaskowanie — zdrowe zęby zaczynają się od regularnych wizyt.',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'Estetyka',
    desc: 'Wybielanie, licówki i bonding — Twój idealny uśmiech jest w zasięgu ręki.',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
  },
  {
    title: 'Leczenie',
    desc: 'Leczenie kanałowe, ortodoncja, implanty — kompleksowa opieka pod jednym dachem.',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
  },
]

const stats = [
  { n: '15+', l: 'Lat doświadczenia' },
  { n: '5 000+', l: 'Zadowolonych pacjentów' },
  { n: '98%', l: 'Pozytywnych opinii' },
  { n: '6', l: 'Specjalistów' },
]

export default function Home() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-teal-950 via-teal-900 to-teal-800">
        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 w-[650px] h-[650px] rounded-full bg-teal-700/20 -translate-y-1/3 translate-x-1/3 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[450px] h-[450px] rounded-full bg-teal-600/10 translate-y-1/3 -translate-x-1/4 blur-2xl pointer-events-none" />

        {/* Giant decorative tooth */}
        <div className="absolute right-[-40px] top-1/2 -translate-y-1/2 opacity-[0.04] text-white pointer-events-none select-none hidden lg:block">
          <svg width="520" height="600" viewBox="0 0 32 36" fill="currentColor">
            <path d="M16 2C10 2 5 7.5 5 14C5 17.5 6.5 20.5 7 23.5C7.5 26.5 7 29 7 31C7 33 8.5 34 10.5 34C12 34 13 33 13.5 31.5C14 30 14.5 29 16 29C17.5 29 18 30 18.5 31.5C19 33 20 34 21.5 34C23.5 34 25 33 25 31C25 29 24.5 26.5 25 23.5C25.5 20.5 27 17.5 27 14C27 7.5 22 2 16 2Z" />
          </svg>
        </div>

        <div className="relative max-w-6xl mx-auto px-6 py-36 md:py-48">
          <div className="max-w-2xl">
            <div className="anim-fade-in d100 inline-flex items-center gap-2.5 bg-teal-800/60 border border-teal-600/30 rounded-full px-4 py-1.5 mb-10">
              <span className="w-2 h-2 bg-teal-400 rounded-full animate-pulse" />
              <span className="font-sans text-xs text-teal-300 tracking-[0.14em] uppercase">
                Przyjmujemy nowych pacjentów
              </span>
            </div>

            <h1 className="anim-fade-up d200 font-serif font-light text-white leading-[1.06] mb-7" style={{ fontSize: 'clamp(3rem, 8vw, 5.5rem)' }}>
              Twój uśmiech
              <br />
              <span className="text-teal-300 font-medium italic">to nasza</span>
              <br />
              pasja
            </h1>

            <p className="anim-fade-up d300 font-sans text-lg text-teal-200/90 leading-relaxed mb-11 max-w-lg">
              Nowoczesna stomatologia w atmosferze zaufania i troski.
              Kompleksowa opieka dentystyczna dla całej rodziny w centrum Warszawy.
            </p>

            <div className="anim-fade-up d400 flex flex-col sm:flex-row gap-4">
              <Link
                href="/rezerwacje"
                className="inline-flex items-center justify-center gap-2 bg-white text-teal-900 font-sans font-semibold text-sm px-8 py-4 rounded-full hover:bg-cream-50 transition-all duration-200 hover:shadow-xl hover:shadow-teal-950/30"
              >
                Umów wizytę
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href="/uslugi"
                className="inline-flex items-center justify-center gap-2 border border-teal-500/60 text-teal-100 font-sans font-medium text-sm px-8 py-4 rounded-full hover:bg-teal-800/50 hover:border-teal-400 transition-all duration-200"
              >
                Nasze usługi
              </Link>
            </div>
          </div>
        </div>

        {/* Wave to next section */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 72" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path d="M0 72L1440 72L1440 32C1260 68 1020 4 720 32C420 60 180 0 0 36L0 72Z" fill="#F8FAFA" />
          </svg>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="bg-cream-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
            {stats.map(({ n, l }, i) => (
              <div key={l} className={`text-center anim-fade-up d${(i + 1) * 100}`}>
                <div className="font-serif text-5xl md:text-6xl font-semibold text-teal-700 mb-2">{n}</div>
                <div className="font-sans text-xs uppercase tracking-widest text-teal-400">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES PREVIEW ── */}
      <section className="bg-cream-50 pb-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="font-sans text-[11px] uppercase tracking-[0.18em] text-teal-500 mb-3 block">Co oferujemy</span>
            <h2 className="font-serif text-4xl md:text-5xl text-teal-900 font-light">
              Nasze <span className="text-teal-600">usługi</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredServices.map(({ title, desc, icon }) => (
              <div
                key={title}
                className="bg-white rounded-2xl p-8 border border-cream-200 hover:border-teal-200 hover:shadow-xl hover:shadow-teal-50 transition-all duration-300 group"
              >
                <div className="w-14 h-14 bg-teal-50 rounded-xl flex items-center justify-center text-teal-600 mb-6 group-hover:bg-teal-700 group-hover:text-white transition-all duration-300">
                  {icon}
                </div>
                <h3 className="font-serif text-2xl text-teal-900 mb-3">{title}</h3>
                <p className="font-sans text-sm text-teal-500 leading-relaxed mb-6">{desc}</p>
                <Link
                  href="/uslugi"
                  className="inline-flex items-center gap-1.5 font-sans text-sm font-medium text-teal-700 hover:text-teal-500 transition-colors"
                >
                  Dowiedz się więcej
                  <svg className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/uslugi" className="font-sans text-sm font-medium text-teal-600 hover:text-teal-800 underline underline-offset-4 transition-colors">
              Zobacz pełną ofertę →
            </Link>
          </div>
        </div>
      </section>

      {/* ── TRUST BAR ── */}
      <section className="bg-white border-y border-cream-200 py-14">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Bez bólu', desc: 'Skuteczne znieczulenie i nowoczesny sprzęt sprawiają, że wizyta jest komfortowa.' },
              { title: 'Transparentne ceny', desc: 'Pełny kosztorys leczenia przed każdą procedurą. Żadnych niespodzianek.' },
              { title: 'Indywidualne podejście', desc: 'Każdy pacjent ma swój własny plan leczenia dostosowany do jego potrzeb.' },
            ].map(({ title, desc }) => (
              <div key={title} className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-full bg-teal-50 flex items-center justify-center shrink-0 mt-0.5">
                  <svg className="w-4 h-4 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-serif text-lg text-teal-900 mb-1">{title}</h3>
                  <p className="font-sans text-sm text-teal-500 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="bg-gradient-to-br from-teal-800 to-teal-700 py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="font-serif text-4xl md:text-5xl text-white font-light mb-6">
            Zarezerwuj wizytę<br />
            <span className="text-teal-300 italic">już dziś</span>
          </h2>
          <p className="font-sans text-teal-200 mb-10 max-w-md mx-auto">
            Skontaktuj się online lub zadzwoń — odpowiemy w ciągu 24 godzin.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/rezerwacje"
              className="inline-flex items-center justify-center bg-white text-teal-800 font-sans font-semibold text-sm px-8 py-4 rounded-full hover:bg-cream-50 transition-all duration-200 hover:shadow-lg"
            >
              Formularz online
            </Link>
            <a
              href="tel:+48123456789"
              className="inline-flex items-center justify-center border border-teal-500 text-white font-sans font-medium text-sm px-8 py-4 rounded-full hover:bg-teal-600 transition-all duration-200"
            >
              +48 123 456 789
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
