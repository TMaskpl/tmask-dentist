"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ToothMark } from "@/components/decor/Decor";
import { navLinks } from "@/content/nawigacja";
import { kontakt } from "@/content/kontakt";

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const onHero = pathname === "/" && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-border bg-cream/85 shadow-sm backdrop-blur-md"
          : "bg-transparent",
      )}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="flex size-11 items-center justify-center rounded-2xl bg-sunny text-ink shadow-[0_3px_0_0_var(--color-sunny-dark)] transition-transform group-hover:-rotate-6">
            <ToothMark className="size-6" />
          </span>
          <span className="leading-none">
            <span className="block font-display text-2xl font-bold text-ink">
              Dent
              <span className="text-sunny-dark">Aria</span>
            </span>
            <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-soft">
              {kontakt.tagline}
            </span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-bold transition-colors",
                  pathname === href
                    ? "bg-sunny-soft text-ink"
                    : "text-ink hover:bg-cream-deep",
                )}
              >
                {label}
              </Link>
            </li>
          ))}
          <li className="ml-2">
            <Button asChild size="sm" className="h-10">
              <Link href="/rezerwacje">Umów wizytę</Link>
            </Button>
          </li>
        </ul>

        <button
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Zamknij menu" : "Otwórz menu"}
          aria-expanded={open}
          className={cn(
            "flex size-11 items-center justify-center rounded-2xl text-ink transition-colors md:hidden",
            onHero ? "bg-white/70" : "bg-cream-deep",
          )}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      <div
        className={cn(
          "overflow-hidden transition-all duration-300 md:hidden",
          open ? "max-h-96" : "max-h-0",
        )}
      >
        <div className="mx-4 mb-4 flex flex-col gap-2 rounded-3xl border-2 border-border bg-white p-5 shadow-lg">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "rounded-2xl px-4 py-3 text-base font-bold",
                pathname === href ? "bg-sunny-soft text-ink" : "text-ink",
              )}
            >
              {label}
            </Link>
          ))}
          <Button asChild className="mt-1">
            <Link href="/rezerwacje">Umów wizytę</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
