import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Sparkle } from "@/components/decor/Decor";
import { faq } from "@/content/faq";

export default function Faq() {
  return (
    <section className="relative overflow-hidden bg-cream py-24">
      <Sparkle className="pointer-events-none absolute right-12 top-20 size-6 text-sunny anim-wiggle" />

      <div className="mx-auto max-w-3xl px-6">
        <div className="mb-12 text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-sunny-dark">
            Masz pytania?
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold text-ink md:text-5xl">
            Najczęstsze <span className="text-sunny-dark">pytania</span>
          </h2>
        </div>

        <Accordion type="single" collapsible className="space-y-3">
          {faq.map(({ q, a }, i) => (
            <AccordionItem key={q} value={`item-${i}`}>
              <AccordionTrigger>{q}</AccordionTrigger>
              <AccordionContent>{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
