import Link from 'next/link'

const ToothSVG = () => (
  <svg width="22" height="22" viewBox="0 0 32 36" fill="currentColor">
    <path d="M16 2C10 2 5 7.5 5 14C5 17.5 6.5 20.5 7 23.5C7.5 26.5 7 29 7 31C7 33 8.5 34 10.5 34C12 34 13 33 13.5 31.5C14 30 14.5 29 16 29C17.5 29 18 30 18.5 31.5C19 33 20 34 21.5 34C23.5 34 25 33 25 31C25 29 24.5 26.5 25 23.5C25.5 20.5 27 17.5 27 14C27 7.5 22 2 16 2Z" />
  </svg>
)

export default function Footer() {
  return (
    <footer className="bg-teal-900 text-white">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <span className="text-teal-400"><ToothSVG /></span>
              <span className="font-serif text-2xl font-semibold">
                Dent<span className="text-teal-400">Aria</span>
              </span>
            </div>
            <p className="font-sans text-sm text-teal-300 leading-relaxed">
              Nowoczesna klinika dentystyczna, gdzie Twój uśmiech jest naszą największą nagrodą. Zaufaj specjalistom.
            </p>
          </div>

          {/* Nav */}
          <div>
            <h3 className="font-sans text-[11px] uppercase tracking-[0.16em] text-teal-500 mb-5">Nawigacja</h3>
            <ul className="space-y-3">
              {[
                { href: '/',           label: 'Strona główna' },
                { href: '/uslugi',     label: 'Usługi' },
                { href: '/rezerwacje', label: 'Rezerwacje' },
                { href: '/o-nas',      label: 'O nas' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="font-sans text-sm text-teal-300 hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-sans text-[11px] uppercase tracking-[0.16em] text-teal-500 mb-5">Kontakt</h3>
            <ul className="space-y-3 font-sans text-sm text-teal-300">
              <li>ul. Zębowa 12, 00-001 Warszawa</li>
              <li>
                <a href="tel:+48123456789" className="hover:text-white transition-colors">+48 123 456 789</a>
              </li>
              <li>
                <a href="mailto:kontakt@dentaria.pl" className="hover:text-white transition-colors">kontakt@dentaria.pl</a>
              </li>
              <li className="pt-1 border-t border-teal-800">
                <span className="text-teal-400">Pon–Pt:</span> 8:00–20:00
              </li>
              <li>
                <span className="text-teal-400">Sobota:</span> 9:00–14:00
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-teal-800 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="font-sans text-xs text-teal-600">
            © {new Date().getFullYear()} DentAria Klinika Dentystyczna. Wszelkie prawa zastrzeżone.
          </p>
          <p className="font-sans text-xs text-teal-600">
            Projekt: <span className="text-teal-500">TMask</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
