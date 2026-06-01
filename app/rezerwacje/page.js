import ReservationForm from './ReservationForm'

export const metadata = {
  title: 'Rezerwacje | DentAria',
  description: 'Umów wizytę w klinice DentAria online — szybko i wygodnie.',
}

const hours = [
  { day: 'Poniedziałek', h: '8:00 – 20:00' },
  { day: 'Wtorek',       h: '8:00 – 20:00' },
  { day: 'Środa',        h: '8:00 – 20:00' },
  { day: 'Czwartek',     h: '8:00 – 20:00' },
  { day: 'Piątek',       h: '8:00 – 20:00' },
  { day: 'Sobota',       h: '9:00 – 14:00' },
  { day: 'Niedziela',    h: 'nieczynne' },
]

export default function Rezerwacje() {
  return (
    <>
      {/* Header */}
      <section className="relative bg-gradient-to-br from-teal-950 via-teal-900 to-teal-800 pt-40 pb-28 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-teal-700/20 -translate-y-1/2 translate-x-1/3 blur-3xl pointer-events-none" />
        <div className="max-w-6xl mx-auto px-6">
          <span className="font-sans text-[11px] uppercase tracking-[0.18em] text-teal-400 mb-4 block">Online</span>
          <h1 className="font-serif font-light text-white mb-5" style={{ fontSize: 'clamp(2.8rem, 6vw, 4.5rem)' }}>
            Umów <span className="text-teal-300 italic">wizytę</span>
          </h1>
          <p className="font-sans text-teal-200/90 max-w-lg leading-relaxed">
            Wypełnij formularz, a skontaktujemy się z Tobą w ciągu 24 godzin, by potwierdzić termin i odpowiedzieć na pytania.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none">
            <path d="M0 60L1440 60L1440 20C1200 56 960 0 720 24C480 48 240 0 0 32L0 60Z" fill="#F8FAFA" />
          </svg>
        </div>
      </section>

      {/* Form + sidebar */}
      <section className="bg-cream-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

            {/* Form */}
            <div className="lg:col-span-2">
              <ReservationForm />
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Contact */}
              <div className="bg-white rounded-2xl p-6 border border-cream-200">
                <h3 className="font-serif text-xl text-teal-900 mb-5">Dane kontaktowe</h3>
                <ul className="space-y-4 font-sans text-sm text-teal-600">
                  <li className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-teal-400 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>ul. Zębowa 12<br />00-001 Warszawa</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-teal-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.948V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <a href="tel:+48123456789" className="hover:text-teal-800 transition-colors">+48 123 456 789</a>
                  </li>
                  <li className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-teal-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <a href="mailto:kontakt@dentaria.pl" className="hover:text-teal-800 transition-colors">kontakt@dentaria.pl</a>
                  </li>
                </ul>
              </div>

              {/* Hours */}
              <div className="bg-white rounded-2xl p-6 border border-cream-200">
                <h3 className="font-serif text-xl text-teal-900 mb-5">Godziny otwarcia</h3>
                <ul className="space-y-2.5">
                  {hours.map(({ day, h }) => (
                    <li key={day} className="flex justify-between font-sans text-sm">
                      <span className="text-teal-500">{day}</span>
                      <span className={h === 'nieczynne' ? 'text-red-400 font-medium' : 'text-teal-900 font-medium'}>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Emergency */}
              <div className="bg-teal-700 rounded-2xl p-6 text-white">
                <h3 className="font-serif text-xl mb-2">Pilna potrzeba?</h3>
                <p className="font-sans text-sm text-teal-200 leading-relaxed mb-5">
                  Zadzwoń bezpośrednio — przyjmujemy nagłe przypadki w dniu kontaktu.
                </p>
                <a
                  href="tel:+48123456789"
                  className="inline-flex items-center gap-2 bg-white text-teal-800 font-sans font-semibold text-sm px-5 py-3 rounded-full hover:bg-cream-50 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.948V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  Zadzwoń teraz
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
