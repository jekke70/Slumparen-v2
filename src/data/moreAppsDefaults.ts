export interface MoreAppEntry {
  id: string;
  name: string;
  description: string;
  category: string;
  badge: string;
  webUrl: string;
  playStoreUrl: string;
  enabledOnPlay: boolean;
}

export interface MoreAppsConfig {
  apps: MoreAppEntry[];
  buy_coffee: boolean;
}

export const CURRENT_APP_ID = 'slumpa';

export const DEFAULT_MORE_APPS: MoreAppEntry[] = [
  {
    id: 'campsite-swe',
    name: 'Campsite Swe / Campsite Europe',
    description:
      'Hitta tusentals svenska ställplatser, campingar, tömningsstationer och guldkorn på kartan.',
    category: 'Karta',
    badge: 'Gratis + Tillval',
    webUrl: 'https://app.crazycamper.org',
    playStoreUrl: '',
    enabledOnPlay: false,
  },
  {
    id: 'campingcheck',
    name: 'CampingCheck (Avfärds- & Ankomstkontroller & Slalom)',
    description:
      'Smarta avfärds- & ankomstkontroller till och från camping/ställplats för sommar & vinter samt minispelet Camping-slalom på 6 språk.',
    category: 'Verktyg',
    badge: '100 % Gratis',
    webUrl: 'https://campingcheck.crazycamper.org',
    playStoreUrl: '',
    enabledOnPlay: false,
  },
  {
    id: 'slumpa',
    name: 'Vart ska vi åka i helgen? (Resmålsslumparen)',
    description:
      'Snurra fram helgens perfekta campingmål utifrån din position, körtid och live-väder.',
    category: 'Verktyg',
    badge: '100 % Gratis',
    webUrl: 'https://slumpa.crazycamper.org',
    playStoreUrl: '',
    enabledOnPlay: false,
  },
  {
    id: 'quiz',
    name: 'Stora Camping- & Husbilsquizet',
    description:
      '550+ frågor på 7 språk, lagspel & månadstävling där vinnaren får en personligt lasergraverad touchpenna!',
    category: 'Spel',
    badge: 'Gratis + Tillval',
    webUrl: 'https://quiz.crazycamper.org',
    playStoreUrl: '',
    enabledOnPlay: false,
  },
  {
    id: 'campingchefen',
    name: 'Crazy Camper: Campingchefen',
    description:
      'Ta över och rusta upp svenska campingplatser från Dals Långed till Piteå i ett mysigt tycoon-spel.',
    category: 'Spel',
    badge: 'Gratis + Tillval',
    webUrl: 'https://campingchefen.crazycamper.org',
    playStoreUrl: '',
    enabledOnPlay: false,
  },
  {
    id: 'packnsurvive',
    name: 'Packa & Överlev',
    description:
      'Pussla ihop packningen i husbilen och klara oväntade väder- och vägäventyr runt om i Sverige.',
    category: 'Spel',
    badge: 'Gratis + Tillval',
    webUrl: 'https://packnsurvive.crazycamper.org',
    playStoreUrl: '',
    enabledOnPlay: false,
  },
  {
    id: 'lastvikt',
    name: 'Lastvikts- & Totalviktskollen',
    description:
      'Räkna ut exakt lastvikt i husbil, plåtis och husvagn så att du slipper överlast och böter på resan.',
    category: 'Verktyg',
    badge: '100 % Gratis',
    webUrl: 'https://lastvikt.crazycamper.org',
    playStoreUrl: '',
    enabledOnPlay: false,
  },
  {
    id: 'resedagbok',
    name: 'Resedagboken & Karta',
    description:
      'Logga dina övernattningar, rita ut din rutt på kartan, spara minnen och håll koll på alla dina besökta pärlor.',
    category: 'Verktyg',
    badge: 'Gratis + Tillval',
    webUrl: 'https://resedagbok.crazycamper.org',
    playStoreUrl: '',
    enabledOnPlay: false,
  },
  {
    id: 'batteri',
    name: 'Fricamping- & Batterikalkylatorn',
    description:
      'Räkna ut hur länge bodelsbatteriet och solcellerna räcker vid fricamping utifrån din elförbrukning.',
    category: 'Verktyg',
    badge: '100 % Gratis',
    webUrl: 'https://batteri.crazycamper.org',
    playStoreUrl: '',
    enabledOnPlay: false,
  },
  {
    id: 'koket',
    name: 'Campingköket',
    description:
      'Enkla, goda recept för Omnia-ugn, gasolkök och grill – med smart portionsräknare och inköpslista för resan.',
    category: 'Guide',
    badge: 'Gratis + Tillval',
    webUrl: 'https://koket.crazycamper.org',
    playStoreUrl: '',
    enabledOnPlay: false,
  },
  {
    id: 'hund',
    name: 'Hund på Camping-guiden',
    description:
      'Allt om att campa med hund i Sverige och Europa – hundvänliga ställplatser, badplatser, packlista och viktiga råd.',
    category: 'Guide',
    badge: '100 % Gratis',
    webUrl: 'https://hund.crazycamper.org',
    playStoreUrl: '',
    enabledOnPlay: false,
  },
];

export const DEFAULT_MORE_APPS_CONFIG: MoreAppsConfig = {
  apps: DEFAULT_MORE_APPS,
  buy_coffee: false,
};
