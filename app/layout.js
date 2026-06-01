import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

const cormorant = Cormorant_Garamond({
  subsets: ['latin', 'latin-ext'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata = {
  title: 'DentAria — Klinika Dentystyczna',
  description:
    'Nowoczesna klinika stomatologiczna w Warszawie. Przeglądy, wybielanie, ortodoncja i implanty w przyjaznej atmosferze.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pl" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="font-sans bg-cream-50 text-teal-900">
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
