import type { Metadata } from "next";

import PageHeader from "@/components/sections/PageHeader";
import Story from "@/components/sections/Story";
import Team from "@/components/sections/Team";
import Values from "@/components/sections/Values";
import CtaBanner from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "O nas",
  description:
    "Poznaj historię kliniki DentAria i nasz ciepły zespół specjalistów. Rodzinna stomatologia od 2009 roku.",
};

export default function ONasPage() {
  return (
    <>
      <PageHeader
        eyebrow="Nasz zespół"
        title="O"
        accent="nas"
        description="Jesteśmy małą, rodzinną kliniką dentystyczną działającą od 2009 roku. Zaufało nam już ponad 5 000 pacjentów z Warszawy i okolic."
      />
      <Story />
      <Team />
      <Values />
      <CtaBanner
        title="Dołącz do naszych"
        accent="pacjentów"
        description="Umów się na wizytę i przekonaj się, że dentysta naprawdę nie musi być straszny."
      />
    </>
  );
}
