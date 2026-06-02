import type { Metadata } from "next";
import { Fredoka, Nunito } from "next/font/google";

import "./globals.css";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import ChatWidgetLoader from "@/components/chat/ChatWidgetLoader";

const fredoka = Fredoka({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-fredoka",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-nunito",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://dentaria.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "DentAria — Stomatologia z uśmiechem",
    template: "%s | DentAria",
  },
  description:
    "Ciepła, bezbolesna stomatologia dla całej rodziny w Warszawie. Profilaktyka, estetyka i leczenie w przyjaznej atmosferze. Umów wizytę online.",
  openGraph: {
    title: "DentAria — Stomatologia z uśmiechem",
    description:
      "Ciepła, bezbolesna stomatologia dla całej rodziny w Warszawie. Umów wizytę online.",
    type: "website",
    locale: "pl_PL",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pl" className={`${fredoka.variable} ${nunito.variable}`}>
      <body className="bg-cream text-ink antialiased">
        <Navigation />
        <main>{children}</main>
        <Footer />
        <ChatWidgetLoader />
      </body>
    </html>
  );
}
