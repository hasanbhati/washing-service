import type { PriceType } from "./schema";

/**
 * Initial offer, taken from the business's public Facebook Page (scraped 30 Nov 2026).
 * Only the three rentals have published prices; everything else starts as "cena do ustalenia"
 * until the owner sets a price in the admin panel. Never invent prices here.
 */
export const seedCategories = [
  { slug: "mycie", name: "Mycie ciśnieniowe", tagline: "Dachy, elewacje, kostka, fotowoltaika, graffiti.", sortOrder: 1 },
  { slug: "malowanie", name: "Malowanie", tagline: "Ściany, sufity, ogrodzenia — natryskowo i ręcznie.", sortOrder: 2 },
  { slug: "ogrod", name: "Ogród i trawnik", tagline: "Koszenie, aeracja, żywopłoty, szklarnie.", sortOrder: 3 },
  { slug: "wykonczenia", name: "Wykończenia i montaż", tagline: "Podłogi, kuchnie, drzwi, kabiny prysznicowe.", sortOrder: 4 },
  { slug: "wynajem", name: "Wynajem sprzętu", tagline: "Przyczepka, osuszacz, agregat — na doby.", sortOrder: 5 },
] as const;

type SeedService = {
  category: (typeof seedCategories)[number]["slug"];
  slug: string;
  code: string;
  name: string;
  summary: string;
  description: string;
  priceType: PriceType;
  price?: number; // grosze
  unit: string;
  deposit?: number; // grosze
  imagePath?: string;
  imageAlt?: string;
};

export const seedServices: SeedService[] = [
  // — Mycie ciśnieniowe
  {
    category: "mycie", slug: "mycie-elewacji", code: "MY-01", name: "Mycie elewacji",
    summary: "Zielony nalot, kurz i smugi znikają z tynku, cegły i drewna.",
    description: "Myjemy elewacje domów, kamienic i budynków firmowych. Dobieramy ciśnienie i środki do rodzaju powierzchni, żeby usunąć brud i nalot bez uszkodzenia tynku.",
    priceType: "quote", unit: "m²",
  },
  {
    category: "mycie", slug: "mycie-dachu", code: "MY-02", name: "Mycie dachu",
    summary: "Mech, porosty i osad zdjęte z dachówki i blachy.",
    description: "Czyścimy dachy z dachówki ceramicznej, betonowej i blachy. Mech i porosty zatrzymują wodę i niszczą pokrycie — regularne mycie przedłuża jego życie.",
    priceType: "quote", unit: "m²",
  },
  {
    category: "mycie", slug: "mycie-kostki-brukowej", code: "MY-03", name: "Mycie kostki brukowej",
    summary: "Podjazd, taras i chodnik znowu w swoim kolorze.",
    description: "Myjemy kostkę brukową, płyty tarasowe i beton. Usuwamy mech z fug, plamy i zabrudzenia, a na życzenie odświeżamy wygląd całej nawierzchni.",
    priceType: "quote", unit: "m²",
    imagePath: "/media/pergola-before-after.jpg",
    imageAlt: "Taras z drewnianą pergolą i kostką przed i po myciu, zdjęcia obok siebie",
  },
  {
    category: "mycie", slug: "mycie-fotowoltaiki", code: "MY-04", name: "Mycie fotowoltaiki",
    summary: "Czyste panele to więcej prądu z tego samego słońca.",
    description: "Myjemy panele fotowoltaiczne na dachach i gruncie. Kurz, pyłki i ptasie zabrudzenia obniżają uzysk — czyste ogniwa pracują wydajniej.",
    priceType: "quote", unit: "m²",
  },
  {
    category: "mycie", slug: "usuwanie-graffiti", code: "MY-05", name: "Usuwanie graffiti",
    summary: "Napisy z farby w sprayu usunięte z muru, tynku i ogrodzenia.",
    description: "Usuwamy graffiti z elewacji, murów, ogrodzeń i bram. Dobieramy metodę do podłoża, żeby zmyć farbę i nie zostawić śladu.",
    priceType: "quote", unit: "m²",
  },
  {
    category: "mycie", slug: "zabezpieczenie-antygraffiti", code: "MY-06", name: "Zabezpieczenie antygraffiti",
    summary: "Powłoka, z której następne graffiti zmyjesz wodą.",
    description: "Po czyszczeniu nakładamy powłokę antygraffiti. Kolejne napisy nie wnikają w podłoże i dają się szybko zmyć.",
    priceType: "quote", unit: "m²",
  },
  {
    category: "mycie", slug: "czyszczenie-rynien", code: "MY-07", name: "Czyszczenie rynien",
    summary: "Liście i błoto wybrane, woda znowu spływa jak trzeba.",
    description: "Oczyszczamy rynny i rury spustowe z liści, igliwia i błota, żeby woda nie przelewała się po elewacji.",
    priceType: "quote", unit: "mb",
  },
  // — Malowanie
  {
    category: "malowanie", slug: "malowanie-scian-i-sufitow", code: "MA-01", name: "Malowanie ścian i sufitów",
    summary: "Równe kolory w mieszkaniu, domu i biurze.",
    description: "Malujemy ściany i sufity we wnętrzach. Zabezpieczamy podłogi i meble, przygotowujemy podłoże i sprzątamy po pracy.",
    priceType: "quote", unit: "m²",
  },
  {
    category: "malowanie", slug: "malowanie-natryskowe", code: "MA-02", name: "Malowanie natryskowe i ręczne",
    summary: "Natrysk na duże powierzchnie, pędzel tam, gdzie liczy się detal.",
    description: "Duże powierzchnie malujemy agregatem natryskowym — szybko i równo. Detale, krawędzie i trudne miejsca wykańczamy ręcznie.",
    priceType: "quote", unit: "m²",
  },
  {
    category: "malowanie", slug: "czyszczenie-i-malowanie-ogrodzen", code: "MA-03", name: "Czyszczenie i malowanie ogrodzeń",
    summary: "Płot umyty, odświeżony i zabezpieczony na kolejne sezony.",
    description: "Myjemy ogrodzenia drewniane i metalowe, usuwamy łuszczącą się farbę i malujemy je na nowo, żeby dłużej wytrzymały pogodę.",
    priceType: "quote", unit: "mb",
  },
  // — Ogród
  {
    category: "ogrod", slug: "koszenie-trawnika", code: "OG-01", name: "Koszenie i przycinanie trawnika",
    summary: "Równo skoszony trawnik z wykończonymi krawędziami.",
    description: "Kosimy trawniki przy domach, wspólnotach i firmach — jednorazowo lub regularnie przez cały sezon.",
    priceType: "quote", unit: "m²",
  },
  {
    category: "ogrod", slug: "aeracja-i-dosiewanie", code: "OG-02", name: "Aeracja trawnika i dosiewanie",
    summary: "Trawnik, który oddycha i zagęszcza się zamiast łysieć.",
    description: "Napowietrzamy glebę i dosiewamy trawę w przerzedzonych miejscach, żeby trawnik był gęsty i zielony.",
    priceType: "quote", unit: "m²",
  },
  {
    category: "ogrod", slug: "przycinanie-zywoplotow", code: "OG-03", name: "Przycinanie krzewów i żywopłotów",
    summary: "Żywopłot w równej linii, krzewy w dobrej formie.",
    description: "Przycinamy żywopłoty i krzewy ozdobne, nadajemy im kształt i wywozimy gałęzie.",
    priceType: "quote", unit: "mb",
  },
  {
    category: "ogrod", slug: "montaz-szklarni", code: "OG-04", name: "Montaż szklarni",
    summary: "Szklarnia złożona, wypoziomowana i gotowa na rozsady.",
    description: "Składamy i montujemy szklarnie ogrodowe — od przygotowania podłoża po ostatnią śrubę.",
    priceType: "quote", unit: "usługa",
  },
  {
    category: "ogrod", slug: "nawozenie", code: "OG-05", name: "Nawożenie trawnika i krzewów",
    summary: "Nawóz dobrany do pory roku i roślin.",
    description: "Nawozimy trawniki i krzewy w odpowiednich terminach, żeby rośliny miały siłę na cały sezon.",
    priceType: "quote", unit: "m²",
  },
  // — Wykończenia
  {
    category: "wykonczenia", slug: "wymiana-podlog", code: "WY-01", name: "Wymiana podłóg i paneli",
    summary: "Nowa podłoga bez generalnego remontu.",
    description: "Stare, porysowane panele odbierają urok każdemu wnętrzu. Pomożemy dobrać wzór, doradzimy w kwestii podkładu i zajmiemy się profesjonalnym montażem.",
    priceType: "quote", unit: "m²",
    imagePath: "/media/floor-panels.jpg",
    imageAlt: "Jasny salon z nowo ułożonymi panelami w odcieniu dębu",
  },
  {
    category: "wykonczenia", slug: "montaz-kuchni", code: "WY-02", name: "Kuchnie — pomiar i montaż",
    summary: "Kuchnia zmierzona, dowieziona i zmontowana na czas.",
    description: "Mierzymy, montujemy i wykańczamy zabudowy kuchenne. Ustalamy termin realizacji przy pomiarze.",
    priceType: "quote", unit: "usługa",
    imagePath: "/media/kitchen.jpg",
    imageAlt: "Nowa kuchnia z wyspą i okapem",
  },
  {
    category: "wykonczenia", slug: "drzwi-wewnetrzne", code: "WY-03", name: "Wymiana drzwi wewnętrznych",
    summary: "Ciszej, jaśniej i bez skrzypienia.",
    description: "Wymieniamy drzwi wewnętrzne razem z ościeżnicami. Nowe skrzydła lepiej wyciszają, domykają się bez oporu i odświeżają całe mieszkanie.",
    priceType: "quote", unit: "szt.",
    imagePath: "/media/doors-interior.jpg",
    imageAlt: "Drewniane drzwi przesuwne w stylu stodoły we wnętrzu",
  },
  {
    category: "wykonczenia", slug: "drzwi-zewnetrzne", code: "WY-04", name: "Wymiana drzwi zewnętrznych",
    summary: "Cieplej, ciszej i bezpieczniej od progu.",
    description: "Montujemy drzwi wejściowe o dobrej izolacji termicznej z solidnymi zamkami i ryglowaniem. Mniej strat ciepła, mniej hałasu z ulicy.",
    priceType: "quote", unit: "szt.",
    imagePath: "/media/doors-entrance.jpg",
    imageAlt: "Nowe drzwi wejściowe zamontowane w domu",
  },
  {
    category: "wykonczenia", slug: "kabiny-prysznicowe", code: "WY-05", name: "Wymiana kabiny prysznicowej",
    summary: "Odświeżona łazienka bez kucia płytek.",
    description: "Demontujemy starą, nieszczelną kabinę i montujemy nową. Najprostsza metamorfoza łazienki bez generalnego remontu.",
    priceType: "quote", unit: "szt.",
    imagePath: "/media/shower.jpg",
    imageAlt: "Łazienka z nową kabiną prysznicową i wieszakiem na ręczniki",
  },
  // — Wynajem (published prices, 20 Aug 2026)
  {
    category: "wynajem", slug: "wynajem-przyczepki", code: "WN-01", name: "Przyczepka samochodowa",
    summary: "Na zakupy budowlane, gruz i przeprowadzki. Faktura na życzenie.",
    description: "Przyczepka samochodowa do wynajęcia w Jeleniej Górze. Możliwość wystawienia faktury.",
    priceType: "per_day", price: 5000, unit: "doba",
    imagePath: "/media/rental-trailer.jpg",
    imageAlt: "Przyczepka samochodowa do wynajęcia",
  },
  {
    category: "wynajem", slug: "wynajem-osuszacza", code: "WN-02", name: "Osuszacz powietrza 60 l/24 h",
    summary: "Do 80 m², zasilanie 230 V, cichy i prosty w obsłudze.",
    description: "Osuszacz powietrza o wydajności 60 litrów na dobę, do pomieszczeń do 80 m². Zasilanie 230 V. Kaucja zwrotna 300 zł. Transport za dodatkową opłatą. Wystawiamy FV VAT.",
    priceType: "per_day", price: 7000, unit: "doba", deposit: 30000,
    imagePath: "/media/rental-dehumidifier.jpg",
    imageAlt: "Przemysłowy osuszacz powietrza",
  },
  {
    category: "wynajem", slug: "wynajem-agregatu", code: "WN-03", name: "Agregat prądotwórczy 3 kW",
    summary: "Jednofazowy, gniazdo 230 V, benzyna, zbiornik 9 l.",
    description: "Agregat prądotwórczy 3 kW, jednofazowy, z jednym gniazdem 230 V. Zasilanie benzynowe, zbiornik 9 l. Kaucja zwrotna 300 zł. Transport za dodatkową opłatą. Wystawiamy FV VAT.",
    priceType: "per_day", price: 6000, unit: "doba", deposit: 30000,
    imagePath: "/media/rental-generator.jpg",
    imageAlt: "Agregat prądotwórczy 3 kW",
  },
];
