import {
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Microscope,
  HeartHandshake,
  ClipboardList,
  BadgeCheck,
  Smile,
  Wallet,
  Users,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Microscope,
  HeartHandshake,
  ClipboardList,
  BadgeCheck,
  Smile,
  Wallet,
  Users,
};

export function Icon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Cmp = ICONS[name] ?? Smile;
  return <Cmp className={className} aria-hidden="true" />;
}
