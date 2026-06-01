import Link from 'next/link'

export const metadata = {
  title: 'Usługi | DentAria',
  description: 'Pełna oferta usług stomatologicznych: profilaktyka, estetyka i leczenie.',
}

const categories = [
  {
    name: 'Profilaktyka',
    services: [
      { title: 'Przegląd stomatologiczny', desc: 'Kompleksowe badanie stanu uzębienia, dziąseł i błony śluzowej. Zalecamy co 6 miesięcy.', price: 'od 80 zł', time: '30–45 min' },
      { title: 'Skaling (usuwanie kamienia)', desc: 'Profesjonalne usunięcie osadu i kamienia nazębnego przy użyciu urządzenia ultradźwiękowego.', price: 'od 150 zł', time: '45–60 min' },
      { title: 'Piaskowanie', desc: 'Dokładne czyszczenie powierzchni zębów, usuwanie przebarwień i płytki bakteryjnej.', price: 'od 120 zł', time: '30 min' },
      { title: 'Lakowanie bruzd', desc: 'Profilaktyczne zabezpieczenie zębów trzonowych u dzieci przed próchnicą.', price: 'od 60 zł/ząb', time: '15–20 min' },
    ],
  },
  {
    name: 'Estetyka',
    services: [
      { title: 'Wybielanie nakładkowe', desc: 'Domowe wybielanie z indywidualnie dopasowanymi nakładkami i profesjonalnym żelem. Efekt do kilku odcieni bielszy.', price: 'od 500 zł', time: '2–4 tyg.' },
      { title: 'Wybielanie gabinetowe', desc: 'Jednorazowy zabieg wybielania w gabinecie. Efekt widoczny bezpośrednio po zabiegu.', price: 'od 800 zł', time: '90 min' },
      { title: 'Licówki porcelanowe', desc: 'Cienkie płytki ceramiczne przyklejane na powierzchnię zębów, nadające im idealny kształt i kolor.', price: 'od 1 500 zł/szt.', time: '2–3 wizyty' },
      { title: 'Bonding kompozytowy', desc: 'Korekcja kształtu zębów przy użyciu kompozytu — estetyczna alternatywa dla licówek.', price: 'od 400 zł/szt.', time: '60–90 min' },
    ],
  },
  {
    name: 'Leczenie',
    services: [
      { title: 'Leczenie próchnicy', desc: 'Usunięcie próchnicy i wypełnienie zęba kompozytem dopasowanym do koloru.', price: 'od 150 zł', time: '45–60 min' },
      { title: 'Leczenie kanałowe', desc: 'Leczenie zapalenia miazgi z użyciem endoskopu i systemu rotacyjnego. Bezbolesne, precyzyjne.', price: 'od 600 zł', time: '2–3 wizyty' },
      { title: 'Ortodoncja (aparat stały)', desc: 'Korygowanie wad zgryzu aparatami metalowymi lub ceramicznymi.', price: 'od 3 500 zł', time: '12–24 mies.' },
      { title: 'Implanty zębowe', desc: 'Nowoczesne implanty tytanowe jako trwałe uzupełnienie braków zębowych.', price: 'od 2 500 zł', time: '3–6 mies.' },
      { title: 'Proteza zębowa', desc: 'Ruchome lub stałe uzupełnienia protetyczne dla odbudowy funkcji żucia i estetyki.', price: 'od 1 500 zł', time: '3–5 wizyt' },
      { title: 'Ekstrakcja zęba', desc: 'Bezbolesne usunięcie zęba w znieczuleniu miejscowym.', price: 'od 150 zł', time: '20–45 min' },
    ],
  },
]

export default function Uslugi() {
  return (
    <>
      {/* Header */}
      <section className="relative bg-gradient-to-br from-teal-950 via-teal-900 to-teal-800 pt-40 pb-28 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-teal-700/20 -translate-y-1/2 translate-x-1/3 blur-3xl pointer-events-none" />
        <div className="max-w-6xl mx-auto px-6">
          <span className="font-sans text-[11px] uppercase tracking-[0.18em] text-teal-400 mb-4 block">Oferta</span>
          <h1 className="font-serif font-light text-white mb-6" style={{ fontSize: 'clamp(2.8rem, 6vw, 4.5rem)' }}>
            Nasze <span className="text-teal-300 italic">usługi</span>
          </h1>
          <p className="font-sans text-teal-200/90 max-w-xl leading-relaxed">
            Oferujemy pełen zakres usług stomatologicznych — od profilaktyki, przez estetykę, po zaawansowane leczenie specjalistyczne.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none">
            <path d="M0 60L1440 60L1440 20C1200 56 960 0 720 24C480 48 240 0 0 32L0 60Z" fill="#F8FAFA" />
          </svg>
        </div>
      </section>

      {/* Services */}
      <section className="bg-cream-50 py-20">
        <div className="max-w-6xl mx-auto px-6 space-y-20">
          {categories.map(({ name, services }) => (
            <div key={name}>
              <div className="flex items-center gap-5 mb-10">
                <h2 className="font-serif text-3xl md:text-4xl text-teal-900 shrink-0">{name}</h2>
                <div className="flex-1 h-px bg-cream-200" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {services.map(({ title, desc, price, time }) => (
                  <div
                    key={title}
                    className="bg-white rounded-2xl p-6 border border-cream-200 hover:border-teal-200 hover:shadow-lg hover:shadow-teal-50 transition-all duration-250 group cursor-default"
                  >
                    <h3 className="font-serif text-xl text-teal-900 mb-2 group-hover:text-teal-700 transition-colors">{title}</h3>
                    <p className="font-sans text-sm text-teal-500 leading-relaxed mb-5">{desc}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-cream-100">
                      <span className="font-sans text-sm font-semibold text-teal-700">{price}</span>
                      <span className="font-sans text-xs text-teal-400 flex items-center gap-1.5">
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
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

      {/* CTA */}
      <section className="bg-teal-50 border-y border-teal-100 py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="font-serif text-3xl text-teal-900 mb-3">Nie wiesz, czego potrzebujesz?</h2>
          <p className="font-sans text-sm text-teal-500 mb-8 max-w-sm mx-auto">
            Umów przegląd — nasz lekarz dobierze odpowiedni plan leczenia.
          </p>
          <Link
            href="/rezerwacje"
            className="inline-flex items-center gap-2 bg-teal-700 text-white font-sans font-semibold text-sm px-8 py-4 rounded-full hover:bg-teal-600 transition-all duration-200 hover:shadow-lg"
          >
            Umów wizytę
          </Link>
        </div>
      </section>
    </>
  )
}
