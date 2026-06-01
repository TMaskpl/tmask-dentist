'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const ToothSVG = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 32 36" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M16 2C10 2 5 7.5 5 14C5 17.5 6.5 20.5 7 23.5C7.5 26.5 7 29 7 31C7 33 8.5 34 10.5 34C12 34 13 33 13.5 31.5C14 30 14.5 29 16 29C17.5 29 18 30 18.5 31.5C19 33 20 34 21.5 34C23.5 34 25 33 25 31C25 29 24.5 26.5 25 23.5C25.5 20.5 27 17.5 27 14C27 7.5 22 2 16 2Z"
      fill="currentColor"
    />
  </svg>
)

const navLinks = [
  { href: '/uslugi',    label: 'Usługi' },
  { href: '/rezerwacje', label: 'Rezerwacje' },
  { href: '/o-nas',     label: 'O nas' },
]

export default function Navigation() {
  const [open, setOpen]       = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false) }, [pathname])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm shadow-teal-900/5'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <span className={`transition-colors duration-200 ${scrolled ? 'text-teal-700' : 'text-teal-300'} group-hover:text-teal-400`}>
            <ToothSVG />
          </span>
          <div className="leading-none">
            <p className={`font-serif text-2xl font-semibold tracking-wide transition-colors duration-200 ${scrolled ? 'text-teal-900' : 'text-white'}`}>
              Dent<span className="text-teal-400">Aria</span>
            </p>
            <p className={`font-sans text-[10px] uppercase tracking-[0.18em] mt-0.5 transition-colors duration-200 ${scrolled ? 'text-teal-500' : 'text-teal-300'}`}>
              Klinika Dentystyczna
            </p>
          </div>
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={`relative font-sans text-sm font-medium tracking-wide group transition-colors duration-200 ${
                  pathname === href
                    ? scrolled ? 'text-teal-700' : 'text-teal-300'
                    : scrolled ? 'text-teal-800 hover:text-teal-600' : 'text-white/80 hover:text-white'
                }`}
              >
                {label}
                <span className={`absolute -bottom-1 left-0 h-px bg-teal-400 transition-all duration-300 ${pathname === href ? 'w-full' : 'w-0 group-hover:w-full'}`} />
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/rezerwacje"
              className="bg-teal-600 hover:bg-teal-500 text-white font-sans text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-200 hover:shadow-lg hover:shadow-teal-700/20"
            >
              Umów wizytę
            </Link>
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(o => !o)}
          aria-label="Otwórz menu"
          className={`md:hidden p-2 ${scrolled ? 'text-teal-900' : 'text-white'}`}
        >
          <div className="flex flex-col gap-[5px] w-6">
            <span className={`block h-px bg-current transition-all duration-300 origin-center ${open ? 'rotate-45 translate-y-[7px]' : ''}`} />
            <span className={`block h-px bg-current transition-all duration-300 ${open ? 'opacity-0 scale-x-0' : ''}`} />
            <span className={`block h-px bg-current transition-all duration-300 origin-center ${open ? '-rotate-45 -translate-y-[7px]' : ''}`} />
          </div>
        </button>
      </nav>

      {/* Mobile drawer */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ${open ? 'max-h-72' : 'max-h-0'}`}>
        <div className="bg-white border-t border-cream-200 px-6 py-5 flex flex-col gap-5">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`font-sans text-base font-medium ${pathname === href ? 'text-teal-700' : 'text-teal-900'}`}
            >
              {label}
            </Link>
          ))}
          <Link
            href="/rezerwacje"
            className="text-center bg-teal-600 text-white font-sans text-sm font-semibold py-3 rounded-full"
          >
            Umów wizytę
          </Link>
        </div>
      </div>
    </header>
  )
}
