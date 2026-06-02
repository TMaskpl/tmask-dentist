import type { SVGProps } from "react";

/* ──────────────────────────────────────────────────────────
   DentAria — self-contained inline SVG decor (no network).
   Hand-drawn doodles, organic blobs, avatars, brand mark.
   ────────────────────────────────────────────────────────── */

/** Zaokrąglony ząb — znak marki. */
export function ToothMark({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 32 36"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M16 2C10 2 5 7.5 5 14C5 17.5 6.5 20.5 7 23.5C7.5 26.5 7 29 7 31C7 33 8.5 34 10.5 34C12 34 13 33 13.5 31.5C14 30 14.5 29 16 29C17.5 29 18 30 18.5 31.5C19 33 20 34 21.5 34C23.5 34 25 33 25 31C25 29 24.5 26.5 25 23.5C25.5 20.5 27 17.5 27 14C27 7.5 22 2 16 2Z"
        fill="currentColor"
      />
      <circle cx="12" cy="11" r="1.6" fill="#fff" opacity="0.85" />
    </svg>
  );
}

/** Odręczna strzałka (doodle) wskazująca na akcent. */
export function DoodleArrow({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 80 64"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M6 10c14 2 30 12 38 30M44 40c-2-6-3-10-3-16M44 40c5-3 9-5 15-6"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Iskierka / gwiazdka czterokończysta. */
export function Sparkle({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M12 1c.6 5.4 4.6 9.4 10 10-5.4.6-9.4 4.6-10 10-.6-5.4-4.6-9.4-10-10 5.4-.6 9.4-4.6 10-10Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Falowane podkreślenie pod słowem-akcentem. */
export function WavyUnderline({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 200 16"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M3 9c20-7 40-7 60 0s40 7 60 0 50-6 74-2"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Organiczny blob — tło/dekoracja. */
export function Blob({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        fill="currentColor"
        d="M44.6-62.9C57.4-54 66.2-39.7 70.4-24.4 74.6-9 74.2 7.3 68.6 21.4 63 35.5 52.2 47.4 38.9 56.2 25.6 65 9.8 70.6-6.3 71.4c-16 .8-32.2-3.4-44.6-13C-63.3 48.9-71.8 33-74.5 16.4-77.2-.2-74-17.5-65.4-31.2c8.6-13.7 22.4-23.8 37.4-31.5C-13-70.4 3.2-75.6 18.9-73.4 28.3-72 36.8-69 44.6-62.9Z"
        transform="translate(100 100)"
      />
    </svg>
  );
}

/** Pojedynczy dymek (doodle squiggle). */
export function Squiggle({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 60 24"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M3 12c4-8 8-8 12 0s8 8 12 0 8-8 12 0 8 8 12 0"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export type AvatarVariant = 0 | 1 | 2 | 3 | 4;

const AVATAR_BG = ["#FFC83D", "#FFE9A8", "#9BD8C4", "#F0B429", "#FFD66B"];

/**
 * Przyjazny awatar-buźka w kółku (zastępuje zdjęcia — brak fotek w public/).
 * Kilka wariantów min/wyrazu twarzy.
 */
export function FaceAvatar({
  variant = 0,
  className,
  ...props
}: SVGProps<SVGSVGElement> & { variant?: AvatarVariant }) {
  const bg = AVATAR_BG[variant % AVATAR_BG.length];
  const smiles = [
    "M34 56c4 6 12 9 18 9s14-3 18-9", // big grin
    "M36 57c3 4 9 6 16 6s13-2 16-6",
    "M36 56c4 7 12 10 16 10s12-3 16-10",
    "M37 58c3 3 8 5 15 5s12-2 15-5",
    "M34 55c5 8 13 11 18 11s13-3 18-11",
  ];
  return (
    <svg
      viewBox="0 0 104 104"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <circle cx="52" cy="52" r="52" fill={bg} />
      {/* cheeks */}
      <circle cx="30" cy="58" r="7" fill="#FF9D7A" opacity="0.5" />
      <circle cx="74" cy="58" r="7" fill="#FF9D7A" opacity="0.5" />
      {/* eyes */}
      <circle cx="38" cy="44" r="4.5" fill="#1F1B16" />
      <circle cx="66" cy="44" r="4.5" fill="#1F1B16" />
      <circle cx="39.5" cy="42.5" r="1.4" fill="#fff" />
      <circle cx="67.5" cy="42.5" r="1.4" fill="#fff" />
      {/* smile */}
      <path
        d={smiles[variant % smiles.length]}
        stroke="#1F1B16"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

/** Drobny motyw plamek (delikatna dekoracja tła). */
export function Spots({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <g fill="currentColor">
        <circle cx="18" cy="22" r="6" />
        <circle cx="54" cy="14" r="4" />
        <circle cx="92" cy="30" r="7" />
        <circle cx="30" cy="60" r="5" />
        <circle cx="74" cy="66" r="4" />
        <circle cx="100" cy="84" r="6" />
        <circle cx="46" cy="96" r="5" />
        <circle cx="14" cy="92" r="4" />
      </g>
    </svg>
  );
}
