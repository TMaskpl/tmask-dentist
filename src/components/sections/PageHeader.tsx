import { Blob, Sparkle, WavyUnderline } from "@/components/decor/Decor";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
}

export default function PageHeader({
  eyebrow,
  title,
  accent,
  description,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-cream-deep pb-16 pt-36 md:pb-20 md:pt-44">
      <Blob className="pointer-events-none absolute -right-24 -top-24 size-[28rem] text-sunny/40" />
      <Blob className="pointer-events-none absolute -bottom-32 -left-24 size-80 text-mint/30" />
      <Sparkle className="pointer-events-none absolute right-1/4 top-28 size-7 text-sunny-dark anim-wiggle" />

      <div className="relative mx-auto max-w-6xl px-6">
        <span className="anim-fade-up mb-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-ink-soft shadow-sm">
          <span className="size-2 rounded-full bg-sunny" />
          {eyebrow}
        </span>
        <h1 className="anim-fade-up d100 max-w-3xl font-display text-5xl font-bold leading-[1.05] text-ink md:text-6xl">
          {title}{" "}
          <span className="relative inline-block text-sunny-dark">
            {accent}
            <WavyUnderline className="absolute -bottom-2 left-0 h-3 w-full text-sunny" />
          </span>
        </h1>
        <p className="anim-fade-up d200 mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
          {description}
        </p>
      </div>
    </section>
  );
}
