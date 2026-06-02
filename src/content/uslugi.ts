import type { KategoriaUslug } from "@/types";

export const kategorieUslug: KategoriaUslug[] = [
  {
    name: "Profilaktyka",
    icon: "ShieldCheck",
    services: [
      {
        title: "Przegląd stomatologiczny",
        desc: "Spokojne, dokładne badanie zębów, dziąseł i błony śluzowej. Zaglądamy co pół roku — żeby było tylko miło.",
        price: "od 80 zł",
        time: "30–45 min",
      },
      {
        title: "Skaling (usuwanie kamienia)",
        desc: "Delikatne usunięcie osadu i kamienia urządzeniem ultradźwiękowym. Twoje zęby wyjdą gładkie jak nowe.",
        price: "od 150 zł",
        time: "45–60 min",
      },
      {
        title: "Piaskowanie",
        desc: "Dokładne czyszczenie powierzchni zębów, usuwanie przebarwień po kawie i herbacie oraz płytki bakteryjnej.",
        price: "od 120 zł",
        time: "30 min",
      },
      {
        title: "Lakowanie bruzd",
        desc: "Profilaktyczne zabezpieczenie zębów trzonowych u dzieci przed próchnicą. Szybko i bezboleśnie.",
        price: "od 60 zł/ząb",
        time: "15–20 min",
      },
    ],
  },
  {
    name: "Estetyka",
    icon: "Sparkles",
    services: [
      {
        title: "Wybielanie nakładkowe",
        desc: "Domowe wybielanie z indywidualnie dopasowanymi nakładkami i profesjonalnym żelem. Uśmiech o kilka odcieni jaśniejszy.",
        price: "od 500 zł",
        time: "2–4 tyg.",
      },
      {
        title: "Wybielanie gabinetowe",
        desc: "Jednorazowy zabieg w gabinecie — efekt widoczny od razu po wstaniu z fotela.",
        price: "od 800 zł",
        time: "90 min",
      },
      {
        title: "Licówki porcelanowe",
        desc: "Cienkie płytki ceramiczne nadające zębom idealny kształt i kolor. Twój wymarzony uśmiech na lata.",
        price: "od 1 500 zł/szt.",
        time: "2–3 wizyty",
      },
      {
        title: "Bonding kompozytowy",
        desc: "Korekta kształtu zębów kompozytem — estetyczna i szybka alternatywa dla licówek.",
        price: "od 400 zł/szt.",
        time: "60–90 min",
      },
    ],
  },
  {
    name: "Leczenie",
    icon: "Stethoscope",
    services: [
      {
        title: "Leczenie próchnicy",
        desc: "Usunięcie próchnicy i wypełnienie zęba kompozytem dobranym idealnie do koloru. Bez stresu.",
        price: "od 150 zł",
        time: "45–60 min",
      },
      {
        title: "Leczenie kanałowe",
        desc: "Precyzyjne leczenie z mikroskopem i systemem rotacyjnym. Bezbolesne — naprawdę.",
        price: "od 600 zł",
        time: "2–3 wizyty",
      },
      {
        title: "Ortodoncja (aparat stały)",
        desc: "Korygowanie wad zgryzu aparatami metalowymi lub ceramicznymi — dla dzieci i dorosłych.",
        price: "od 3 500 zł",
        time: "12–24 mies.",
      },
      {
        title: "Implanty zębowe",
        desc: "Nowoczesne implanty tytanowe jako trwałe i wygodne uzupełnienie braków zębowych.",
        price: "od 2 500 zł",
        time: "3–6 mies.",
      },
      {
        title: "Proteza zębowa",
        desc: "Ruchome lub stałe uzupełnienia protetyczne przywracające funkcję żucia i piękny uśmiech.",
        price: "od 1 500 zł",
        time: "3–5 wizyt",
      },
      {
        title: "Ekstrakcja zęba",
        desc: "Bezbolesne usunięcie zęba w znieczuleniu miejscowym, w przyjaznej atmosferze.",
        price: "od 150 zł",
        time: "20–45 min",
      },
    ],
  },
];

/** Płaska lista nazw usług dla pola select w formularzu rezerwacji. */
export const opcjeUslug: string[] = [
  "Przegląd stomatologiczny",
  "Skaling i piaskowanie",
  "Wybielanie zębów",
  "Leczenie próchnicy",
  "Leczenie kanałowe",
  "Ortodoncja",
  "Implanty zębowe",
  "Proteza zębowa",
  "Ekstrakcja zęba",
  "Licówki / bonding",
  "Inne",
];
