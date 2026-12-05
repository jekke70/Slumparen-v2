import { Language, Vibe } from '../types';

export interface LanguageOption {
  code: Language;
  flag: string;
  label: string;
  shortLabel: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'sv', flag: '🇸🇪', label: 'Svenska', shortLabel: 'SV' },
  { code: 'en', flag: '🇬🇧', label: 'English', shortLabel: 'EN' },
  { code: 'de', flag: '🇩🇪', label: 'Deutsch', shortLabel: 'DE' },
  { code: 'nl', flag: '🇳🇱', label: 'Nederlands', shortLabel: 'NL' },
  { code: 'fr', flag: '🇫🇷', label: 'Français', shortLabel: 'FR' },
  { code: 'it', flag: '🇮🇹', label: 'Italiano', shortLabel: 'IT' },
  { code: 'es', flag: '🇪🇸', label: 'Español', shortLabel: 'ES' },
];

export interface UniverseAppCopy {
  title: string;
  description: string;
  badge: string;
}

export interface CoffeeCopy {
  button: string;
  modalTitle: string;
  modalBody: string;
  ctaButton: string;
  close: string;
}

export interface TranslationBundle {
  pageTitle: string;
  countryBadge: string;
  headerSubtitle: string;
  universeButton: string;
  favoritesButton: string;
  languageLabel: string;
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  filters: {
    startTitle: string;
    gpsActive: string;
    cityPrefix: string;
    gpsButton: string;
    gpsLoading: string;
    gpsUnsupported: string;
    gpsError: string;
    gpsCityName: string;
    cityPlaceholder: string;
    citySelectAria: string;
    driveTimeTitle: string;
    driveTimes: {
      1: { label: string; subtitle: string };
      2: { label: string; subtitle: string };
      3: { label: string; subtitle: string };
      99: { label: string; subtitle: string };
    };
    vibeTitle: string;
    allVibes: (count: number) => string;
    vibes: Record<Vibe, string>;
    spinButton: string;
    spinButtonSpinning: string;
    matchCount: (count: number, city: string) => string;
  };
  slot: {
    badge: string;
    finishing: string;
    spinning: string;
    subtitle: string;
    calculating: string;
  };
  result: {
    winnerBadge: string;
    addFavoriteTitle: string;
    removeFavoriteTitle: string;
    startPoint: string;
    distance: string;
    driveTime: string;
    formatDistance: (mil: number, km: number) => string;
    whatToDo: string;
    localTip: string;
    recommendedSpot: string;
    topRated: string;
    openCampsiteSwe: string;
    saveInDiary: string;
    shareButton: string;
    shareCopied: string;
    shareText: (name: string, mil: number, km: number, driveTime: string, url: string) => string;
    spinAgain: string;
  };
  weather: {
    loading: string;
    offlineError: string;
    missing: string;
    liveTitle: string;
    windSpeed: string;
    campingCommentTitle: string;
    today: string;
    tomorrow: string;
    dayFallback: (n: number) => string;
    weekdays: [string, string, string, string, string, string, string];
    conditions: {
      sunny: string;
      partlyCloudy: string;
      lightRain: string;
      rainShowers: string;
      snow: string;
      thunder: string;
      changeable: string;
    };
    comments: {
      rain: string;
      wind: string;
      sunnyWarm: string;
      chilly: string;
      default: string;
    };
  };
  favorites: {
    title: string;
    subtitle: (count: number) => string;
    emptyTitle: string;
    emptySubtitle: string;
    showDestination: string;
    removeTitle: string;
    close: string;
  };
  universe: {
    eyebrow: string;
    title: string;
    closeAria: string;
    youAreHere: string;
    openBtn: string;
    footerNote: string;
    close: string;
    apps: Record<
      | 'campsite-swe'
      | 'campingcheck'
      | 'slumpa'
      | 'quiz'
      | 'campingchefen'
      | 'packnsurvive'
      | 'lastvikt'
      | 'resedagbok'
      | 'batteri'
      | 'koket'
      | 'hund',
      UniverseAppCopy
    >;
  };
  pwa: {
    installPwa: string;
    installPwaTitle: string;
    installIos: string;
    iosModalTitle: string;
    iosStep1: string;
    iosStep2: string;
    iosStep3: string;
    gotIt: string;
    installApp: string;
    installAppTitle: string;
    genericGuideTitle: string;
    genericGuideBody: string;
  };
  offline: {
    banner: string;
  };
  legal: {
    privacyTitle: string;
    termsTitle: string;
    subtitle: string;
    close: string;
    privacySections: { heading: string; body: string }[];
    termsSections: { heading: string; body: string }[];
  };
  footer: {
    tagline: string;
    integratedBefore: string;
    integratedAfter: string;
    privacy: string;
    terms: string;
  };
  coffee: CoffeeCopy;
  geo: {
    approxMin: (min: number) => string;
    approxHours: (hours: number) => string;
    approxHoursMin: (hours: number, min: number) => string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  sv: {
    pageTitle: 'Crazy Camper: Vart ska vi åka i helgen?',
    countryBadge: 'Sverige',
    headerSubtitle: 'Vart ska vi åka i helgen? • Resmålsslumparen',
    universeButton: '🎪 Crazy Camper – Fler appar & spel',
    favoritesButton: 'Favoriter',
    languageLabel: 'Välj språk',
    heroBadge: 'Sveriges ultimata resmålsslumpare för husbil & husvagn',
    heroTitle: 'Vart ska vi åka i helgen?',
    heroSubtitle:
      'Släpp funderingarna och snurra fram helgens bästa camping- eller ställplatsäventyr. Komplett med körtider, utflyktstips, live-väder och Campsite Swe!',
    filters: {
      startTitle: '1. Varifrån startar husbilen / husvagnen?',
      gpsActive: '📍 GPS-position aktiv',
      cityPrefix: 'Stad',
      gpsButton: '📍 Använd min nuvarande position',
      gpsLoading: 'Hämtar position...',
      gpsUnsupported: 'Geolokalisering stöds inte av din webbläsare.',
      gpsError: 'Kunde inte hämta din position. Välj stad i listan istället.',
      gpsCityName: 'Min nuvarande position',
      cityPlaceholder: 'Eller välj startstad i Sverige...',
      citySelectAria: 'Välj startstad i Sverige',
      driveTimeTitle: '2. Max körtid i helgen?',
      driveTimes: {
        1: { label: '1 timme', subtitle: '~8 mil' },
        2: { label: '2 timmar', subtitle: '~16 mil' },
        3: { label: '3 timmar', subtitle: '~25 mil' },
        99: { label: 'Hela Sverige', subtitle: 'Överraskning!' },
      },
      vibeTitle: '3. Helgstämning (Välj flera eller alla)',
      allVibes: (count) => `Alla stämningar (${count})`,
      vibes: {
        'Hav & Skärgård': 'Hav & Skärgård',
        'Djup Skog & Insjö': 'Djup Skog & Insjö',
        'Mysig Småstad & Fika': 'Mysig Småstad & Fika',
        'Fjäll & Vildmark': 'Fjäll & Vildmark',
      },
      spinButton: 'Snurra fram helgens resmål!',
      spinButtonSpinning: 'Snurrar fram helgens äventyr...',
      matchCount: (count, city) => `${count} matchande pärlor redo i Sverige (${city})`,
    },
    slot: {
      badge: 'Snurrar resmål',
      finishing: 'Landar på helgens pärla...',
      spinning: 'Vart rullar hjulet?',
      subtitle: 'Letar bland Sveriges bästa ställplatser & campingar...',
      calculating: 'Beräknar avstånd & körtid...',
    },
    result: {
      winnerBadge: 'Helgens Vinnande Resmål!',
      addFavoriteTitle: 'Spara som favorit',
      removeFavoriteTitle: 'Ta bort från favoriter',
      startPoint: 'Startpunkt',
      distance: 'Avstånd',
      driveTime: 'Körtid',
      formatDistance: (mil, km) => `ca ${mil} mil (${km} km)`,
      whatToDo: 'Vad kan man göra i helgen?',
      localTip: 'Lokalt Fik- & Utflyktstips',
      recommendedSpot: 'Rekommenderad ställplats',
      topRated: 'Toppbetyg ⭐',
      openCampsiteSwe: '🗺 Visa ställplatser & campingar här i Campsite Swe',
      saveInDiary: '📓 Spara i Resedagboken',
      shareButton: '📤 Dela med resesällskapet',
      shareCopied: 'Kopierat till SMS/Messenger!',
      shareText: (name, mil, _km, driveTime, url) =>
        `Vad säger du om att dra husbilen till ${name} i helgen? Ca ${mil} mil bort (${driveTime} körtid)!\n\nKika på ställplatser här: ${url}`,
      spinAgain: '🔄 Snurra igen',
    },
    weather: {
      loading: 'Hämtar live-väderprognos...',
      offlineError: 'Väderprognos kräver internetuppkoppling',
      missing: 'Väderprognos saknas',
      liveTitle: 'Live Väderprognos',
      windSpeed: 'Vindstyrka',
      campingCommentTitle: 'Camping-väderkommentar',
      today: 'Idag',
      tomorrow: 'Imorgon',
      dayFallback: (n) => `Dag ${n}`,
      weekdays: ['Sön', 'Mån', 'Tis', 'Ons', 'Tor', 'Fre', 'Lör'],
      conditions: {
        sunny: 'Soligt & klart',
        partlyCloudy: 'Delvis molnigt',
        lightRain: 'Lätt regn',
        rainShowers: 'Regnskurar',
        snow: 'Snöfall',
        thunder: 'Åska',
        changeable: 'Växlande',
      },
      comments: {
        rain: '🌧 Mysigt läsväder i husbilen/husvagnen – glöm inte regnjackan!',
        wind: '💨 Friska vindar – se till att säkra markisen och dra åt stormlinorna!',
        sunnyWarm: '☀️ Perfekt markis- och badväder i helgen! Njut av solen.',
        chilly: '☕ Kyligt i luften – mysigt med kupévärmare och varm choklad!',
        default: '🚐 Härligt husbilsväder! Packa fikarasten och rulla iväg.',
      },
    },
    favorites: {
      title: 'Sparade Favoriter',
      subtitle: (count) => `Dina drömresmål för husbilen (${count} st)`,
      emptyTitle: 'Inga sparade favoriter ännu',
      emptySubtitle:
        'Klicka på hjärtat på resmålskorten när du hittar en pärla du vill spara till fredagen!',
      showDestination: 'Visa resmål',
      removeTitle: 'Ta bort favorit',
      close: 'Stäng',
    },
    universe: {
      eyebrow: 'Crazy Camper-universumet',
      title: '🎪 Upptäck hela Crazy Camper-familjen – Spel & verktyg för livet på vägarna',
      closeAria: 'Stäng',
      youAreHere: '✓ Du är här',
      openBtn: 'Öppna ↗',
      footerNote: 'Alla appar öppnas i en ny flik så du aldrig tappar ditt nuvarande resmål.',
      close: 'Stäng',
      apps: {
        'campsite-swe': {
          title: 'Campsite Swe / Campsite Europe',
          description:
            'Hitta tusentals svenska ställplatser, campingar, tömningsstationer och guldkorn på kartan.',
          badge: 'Gratis + Tillval',
        },
        campingcheck: {
          title: 'CampingCheck (Avfärds- & Ankomstkontroller & Slalom)',
          description:
            'Smarta avfärds- & ankomstkontroller till och från camping/ställplats för sommar & vinter samt minispelet Camping-slalom på 6 språk.',
          badge: '100 % Gratis',
        },
        slumpa: {
          title: 'Vart ska vi åka i helgen? (Resmålsslumparen)',
          description:
            'Snurra fram helgens perfekta campingmål utifrån din position, körtid och live-väder.',
          badge: '100 % Gratis',
        },
        quiz: {
          title: 'Stora Camping- & Husbilsquizet',
          description:
            '550+ frågor på 7 språk, lagspel & månadstävling där vinnaren får en personligt lasergraverad touchpenna!',
          badge: 'Gratis + Tillval',
        },
        campingchefen: {
          title: 'Crazy Camper: Campingchefen',
          description:
            'Ta över och rusta upp svenska campingplatser från Dals Långed till Piteå i ett mysigt tycoon-spel.',
          badge: 'Gratis + Tillval',
        },
        packnsurvive: {
          title: 'Packa & Överlev',
          description:
            'Pussla ihop packningen i husbilen och klara oväntade väder- och vägäventyr runt om i Sverige.',
          badge: 'Gratis + Tillval',
        },
        lastvikt: {
          title: 'Lastvikts- & Totalviktskollen',
          description:
            'Räkna ut exakt lastvikt i husbil, plåtis och husvagn så att du slipper överlast och böter på resan.',
          badge: '100 % Gratis',
        },
        resedagbok: {
          title: 'Resedagboken & Karta',
          description:
            'Logga dina övernattningar, rita ut din rutt på kartan, spara minnen och håll koll på alla dina besökta pärlor.',
          badge: 'Gratis + Tillval',
        },
        batteri: {
          title: 'Fricamping- & Batterikalkylatorn',
          description:
            'Räkna ut hur länge bodelsbatteriet och solcellerna räcker vid fricamping utifrån din elförbrukning.',
          badge: '100 % Gratis',
        },
        koket: {
          title: 'Campingköket',
          description:
            'Enkla, goda recept för Omnia-ugn, gasolkök och grill – med smart portionsräknare och inköpslista för resan.',
          badge: 'Gratis + Tillval',
        },
        hund: {
          title: 'Hund på Camping-guiden',
          description:
            'Allt om att campa med hund i Sverige och Europa – hundvänliga ställplatser, badplatser, packlista och viktiga råd.',
          badge: '100 % Gratis',
        },
      },
    },
    pwa: {
      installPwa: 'Installera PWA',
      installPwaTitle: 'Installera Crazy Camper som app',
      installIos: 'Installera på iOS',
      iosModalTitle: 'Installera på iPhone / iPad',
      iosStep1: 'Tryck på Dela-knappen (fyrkant med pil upp) i Safari-verktygsfältet.',
      iosStep2: 'Rulla ner i menyn och tryck på Lägg till på hemskärmen.',
      iosStep3: 'Tryck på Lägg till uppe till höger!',
      gotIt: 'Fattat!',
      installApp: 'Installera App',
      installAppTitle: 'Installera appen för helgen',
      genericGuideTitle: 'Installera som app',
      genericGuideBody:
        'Klicka på webbläsarens meny (⋮ eller …) och välj "Installera app" eller "Lägg till på startskärmen" så har du alltid Crazy Camper nära till hands!',
    },
    offline: {
      banner: 'Offline-läge — Sparade favoriter & cachade resmål är redo!',
    },
    legal: {
      privacyTitle: 'Integritetspolicy',
      termsTitle: 'Användarvillkor',
      subtitle: 'Crazy Camper • Resmålsslumparen för Sverige',
      close: 'Stäng',
      privacySections: [
        {
          heading: '1. Insamling av information',
          body: 'Crazy Camper (Resmålsslumparen) värnar om din personliga integritet. Appen använder enbart din enhets GPS-position (om du godkänner det i webbläsaren) eller ditt stadsval för att beräkna avstånd och körtid till svenska campingar och ställplatser i realtid.',
        },
        {
          heading: '2. Lagring i localStorage',
          body: 'Dina sparade favoritresmål och ditt språkval sparas lokalt i din webbläsare (localStorage). Vi lagrar inga personliga uppgifter på externa servrar.',
        },
        {
          heading: '3. Tredjepartslänkar & väderdata',
          body: 'Väderprognoser hämtas anonymt via Open-Meteo med destinationens koordinater. När du öppnar Campsite Swe eller andra Crazy Camper-appar öppnas respektive sida i en ny flik.',
        },
      ],
      termsSections: [
        {
          heading: '1. Allmänna villkor',
          body: 'Genom att använda Crazy Camper godkänner du dessa användarvillkor. Tjänsten tillhandahålls i befintligt skick för att underlätta planering av husbils- och husvagnsresor i Sverige.',
        },
        {
          heading: '2. Ansvarsbegränsning',
          body: 'Avstånd, körtider, väderprognoser och ställplatsinformation är uppskattningar. Kontrollera alltid aktuella trafikföreskrifter, vägskyltar och tillgänglighet på plats.',
        },
        {
          heading: '3. Immateriella rättigheter',
          body: 'Alla texter, designelement och funktioner i appen tillhör Crazy Camper och får inte kopieras eller återanvändas i kommersiellt syfte utan tillstånd.',
        },
      ],
    },
    footer: {
      tagline: 'Crazy Camper • Skapad för härliga helger på vägarna med husbil, husvagn & campervan 🚐✨',
      integratedBefore: 'Integrerad med',
      integratedAfter: 'för ställplatser i hela Sverige.',
      privacy: 'Integritetspolicy',
      terms: 'Användarvillkor',
    },
    coffee: {
      button: '☕ Bjud på en campingkaffe',
      modalTitle: '☕ Bjud på en campingkaffe',
      modalBody:
        'Detta verktyg är 100 % gratis och reklamfritt. Om appen hjälpte dig på resan får du gärna bjuda på en kopp kaffe så kan vi bygga ännu fler smarta campingappar!',
      ctaButton: '☕ Ge en valfri gåva (Kort / Apple Pay / Google Pay)',
      close: 'Stäng',
    },
    geo: {
      approxMin: (min) => `ca ${min} min`,
      approxHours: (hours) => `ca ${hours} tim`,
      approxHoursMin: (hours, min) => `ca ${hours} tim ${min} min`,
    },
  },

  en: {
    pageTitle: 'Crazy Camper: Where should we go this weekend?',
    countryBadge: 'Sweden',
    headerSubtitle: 'Where should we go this weekend? • Trip Spinner',
    universeButton: '🎪 Crazy Camper – More apps & games',
    favoritesButton: 'Favorites',
    languageLabel: 'Select language',
    heroBadge: "Sweden's ultimate weekend spinner for motorhomes & caravans",
    heroTitle: 'Where should we go this weekend?',
    heroSubtitle:
      'Skip the guesswork and spin up your next great Swedish campsite or camper stop adventure. Complete with drive times, local tips, live weather, and Campsite Swe!',
    filters: {
      startTitle: '1. Where is your motorhome / caravan starting from?',
      gpsActive: '📍 GPS location active',
      cityPrefix: 'City',
      gpsButton: '📍 Use my current location',
      gpsLoading: 'Finding location...',
      gpsUnsupported: 'Geolocation is not supported by your browser.',
      gpsError: 'Could not get your location. Please pick a Swedish city instead.',
      gpsCityName: 'My current location',
      cityPlaceholder: 'Or choose a starting city in Sweden...',
      citySelectAria: 'Choose a starting city in Sweden',
      driveTimeTitle: '2. Maximum drive time this weekend?',
      driveTimes: {
        1: { label: '1 hour', subtitle: '~80 km' },
        2: { label: '2 hours', subtitle: '~160 km' },
        3: { label: '3 hours', subtitle: '~250 km' },
        99: { label: 'All of Sweden', subtitle: 'Surprise!' },
      },
      vibeTitle: '3. Weekend vibe (Pick several or all)',
      allVibes: (count) => `All vibes (${count})`,
      vibes: {
        'Hav & Skärgård': 'Sea & Archipelago',
        'Djup Skog & Insjö': 'Deep Forest & Lakes',
        'Mysig Småstad & Fika': 'Cozy Town & Fika',
        'Fjäll & Vildmark': 'Mountains & Wilderness',
      },
      spinButton: 'Spin for a weekend destination!',
      spinButtonSpinning: 'Spinning up your weekend adventure...',
      matchCount: (count, city) => `${count} matching Swedish gems ready (${city})`,
    },
    slot: {
      badge: 'Spinning destinations',
      finishing: 'Landing on your weekend gem...',
      spinning: 'Where will the wheel stop?',
      subtitle: "Searching Sweden's finest campsites & camper stops...",
      calculating: 'Calculating distance & drive time...',
    },
    result: {
      winnerBadge: "This Weekend's Winning Spot!",
      addFavoriteTitle: 'Save as favorite',
      removeFavoriteTitle: 'Remove from favorites',
      startPoint: 'Start point',
      distance: 'Distance',
      driveTime: 'Drive time',
      formatDistance: (_mil, km) => `~${km} km`,
      whatToDo: 'What to do this weekend?',
      localTip: 'Local Café & Sightseeing Tip',
      recommendedSpot: 'Recommended camper stop',
      topRated: 'Top rated ⭐',
      openCampsiteSwe: '🗺 View camper stops & campsites in Campsite Swe',
      saveInDiary: '📓 Save to Travel Diary',
      shareButton: '📤 Share with travel buddies',
      shareCopied: 'Copied for SMS/Messenger!',
      shareText: (name, _mil, km, driveTime, url) =>
        `How about taking the camper to ${name} this weekend? About ${km} km away (${driveTime} drive)!\n\nCheck out campsites here: ${url}`,
      spinAgain: '🔄 Spin again',
    },
    weather: {
      loading: 'Fetching live weather forecast...',
      offlineError: 'Weather forecast requires an internet connection',
      missing: 'Weather forecast unavailable',
      liveTitle: 'Live Weather Forecast',
      windSpeed: 'Wind speed',
      campingCommentTitle: 'Camper Weather Note',
      today: 'Today',
      tomorrow: 'Tomorrow',
      dayFallback: (n) => `Day ${n}`,
      weekdays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
      conditions: {
        sunny: 'Sunny & clear',
        partlyCloudy: 'Partly cloudy',
        lightRain: 'Light rain',
        rainShowers: 'Rain showers',
        snow: 'Snowfall',
        thunder: 'Thunderstorms',
        changeable: 'Changeable',
      },
      comments: {
        rain: '🌧 Cozy reading weather in the camper – remember your rain jacket!',
        wind: '💨 Breezy conditions – secure the awning and tighten those storm straps!',
        sunnyWarm: '☀️ Perfect awning & swimming weather this weekend! Enjoy the sunshine.',
        chilly: '☕ Crisp air outside – ideal for the cabin heater and hot chocolate!',
        default: '🚐 Great touring weather! Pack some fika and hit the open road.',
      },
    },
    favorites: {
      title: 'Saved Favorites',
      subtitle: (count) => `Your dream camper destinations (${count})`,
      emptyTitle: 'No saved favorites yet',
      emptySubtitle:
        'Tap the heart on a destination card whenever you discover a gem worth saving for Friday!',
      showDestination: 'View spot',
      removeTitle: 'Remove favorite',
      close: 'Close',
    },
    universe: {
      eyebrow: 'The Crazy Camper Universe',
      title: '🎪 Discover the Crazy Camper Family – Games & tools for life on the road',
      closeAria: 'Close',
      youAreHere: '✓ You are here',
      openBtn: 'Open ↗',
      footerNote: 'All apps open in a new tab so you never lose your current destination.',
      close: 'Close',
      apps: {
        'campsite-swe': {
          title: 'Campsite Swe / Campsite Europe',
          description:
            'Discover thousands of Swedish camper stops, campsites, dump stations, and hidden gems on the map.',
          badge: 'Free + Add-ons',
        },
        campingcheck: {
          title: 'CampingCheck (Departure & Arrival Checks & Slalom)',
          description:
            'Smart departure & arrival checks to and from campsites/camper stops for summer & winter, plus the Camping Slalom mini-game in 6 languages.',
          badge: '100% Free',
        },
        slumpa: {
          title: 'Where should we go this weekend? (Trip Spinner)',
          description:
            'Spin up the perfect Swedish weekend camping spot based on your location, drive time, and live weather.',
          badge: '100% Free',
        },
        quiz: {
          title: 'The Big Camping & Motorhome Quiz',
          description:
            '550+ questions in 7 languages, team play & a monthly contest where the winner gets a custom laser-engraved stylus pen!',
          badge: 'Free + Add-ons',
        },
        campingchefen: {
          title: 'Crazy Camper: Camp Boss',
          description:
            'Take over and renovate Swedish campsites from Dals Långed to Piteå in a cozy tycoon game.',
          badge: 'Free + Add-ons',
        },
        packnsurvive: {
          title: 'Pack & Survive',
          description:
            'Fit all your gear into the motorhome and handle unexpected weather and road adventures across Sweden.',
          badge: 'Free + Add-ons',
        },
        lastvikt: {
          title: 'Payload & Total Weight Checker',
          description:
            'Calculate exact payload for your motorhome, campervan, or caravan to avoid overloading and fines.',
          badge: '100% Free',
        },
        resedagbok: {
          title: 'Travel Diary & Map',
          description:
            'Log your overnight stays, trace your route on the map, save memories, and track all your favorite stops.',
          badge: 'Free + Add-ons',
        },
        batteri: {
          title: 'Wild Camping & Battery Calculator',
          description:
            'Calculate how long your leisure battery and solar panels will last off-grid based on your power usage.',
          badge: '100% Free',
        },
        koket: {
          title: 'The Camp Kitchen',
          description:
            'Easy, tasty recipes for Omnia ovens, gas stoves, and grills – with portion scaling and a trip shopping list.',
          badge: 'Free + Add-ons',
        },
        hund: {
          title: 'Camping with Dogs Guide',
          description:
            'Everything about camping with dogs in Sweden & Europe – dog-friendly campsites, swimming spots, packing lists, and essential tips.',
          badge: '100% Free',
        },
      },
    },
    pwa: {
      installPwa: 'Install PWA',
      installPwaTitle: 'Install Crazy Camper as an app',
      installIos: 'Install on iOS',
      iosModalTitle: 'Install on iPhone / iPad',
      iosStep1: 'Tap the Share button (square with upward arrow) in the Safari toolbar.',
      iosStep2: 'Scroll down and tap Add to Home Screen.',
      iosStep3: 'Tap Add in the top right corner!',
      gotIt: 'Got it!',
      installApp: 'Install App',
      installAppTitle: 'Install app for the weekend',
      genericGuideTitle: 'Install as an app',
      genericGuideBody:
        'Open your browser menu (⋮ or …) and select "Install app" or "Add to Home Screen" to keep Crazy Camper one tap away!',
    },
    offline: {
      banner: 'Offline mode — Saved favorites & cached destinations are ready!',
    },
    legal: {
      privacyTitle: 'Privacy Policy',
      termsTitle: 'Terms of Use',
      subtitle: 'Crazy Camper • Sweden Weekend Spinner',
      close: 'Close',
      privacySections: [
        {
          heading: '1. Information Collection',
          body: 'Crazy Camper respects your privacy. The app only uses your device GPS location (when you allow it in your browser) or your chosen city to calculate distances and drive times to Swedish campsites in real time.',
        },
        {
          heading: '2. Local Storage',
          body: 'Your saved favorites and language preference are stored locally in your browser (localStorage). We do not store personal data on external servers.',
        },
        {
          heading: '3. Third-Party Links & Weather',
          body: 'Live weather forecasts are fetched anonymously from Open-Meteo using destination coordinates. Links to Campsite Swe and other Crazy Camper apps open in a new tab.',
        },
      ],
      termsSections: [
        {
          heading: '1. General Terms',
          body: 'By using Crazy Camper you agree to these terms. The service is provided as-is to help inspire and plan motorhome and caravan trips in Sweden.',
        },
        {
          heading: '2. Disclaimer',
          body: 'Distances, drive times, weather forecasts, and stop highlights are estimates. Always follow local traffic regulations, signage, and on-site availability.',
        },
        {
          heading: '3. Intellectual Property',
          body: 'All copy, design elements, and features belong to Crazy Camper and may not be copied or reused commercially without permission.',
        },
      ],
    },
    footer: {
      tagline: 'Crazy Camper • Built for memorable weekends on the road by motorhome, caravan & campervan 🚐✨',
      integratedBefore: 'Integrated with',
      integratedAfter: 'for camper stops all across Sweden.',
      privacy: 'Privacy Policy',
      terms: 'Terms of Use',
    },
    coffee: {
      button: '☕ Buy us a camp coffee',
      modalTitle: '☕ Buy us a camp coffee',
      modalBody:
        'This tool is 100% free and ad-free. If this app helped your journey, you are warmly welcome to buy us a cup of coffee so we can build even more smart camping apps!',
      ctaButton: '☕ Give an optional gift (Card / Apple Pay / Google Pay)',
      close: 'Close',
    },
    geo: {
      approxMin: (min) => `~${min} min`,
      approxHours: (hours) => `~${hours} h`,
      approxHoursMin: (hours, min) => `~${hours} h ${min} min`,
    },
  },

  de: {
    pageTitle: 'Crazy Camper: Wohin fahren wir am Wochenende?',
    countryBadge: 'Schweden',
    headerSubtitle: 'Wohin am Wochenende? • Reiseziel-Glücksrad',
    universeButton: '🎪 Crazy Camper – Mehr Apps & Spiele',
    favoritesButton: 'Favoriten',
    languageLabel: 'Sprache wählen',
    heroBadge: 'Schwedens ultimatives Glücksrad für Wohnmobil & Wohnwagen',
    heroTitle: 'Wohin fahren wir am Wochenende?',
    heroSubtitle:
      'Schluss mit langem Überlegen – dreh das Rad für dein nächstes Camping- oder Stellplatz-Abenteuer in Schweden. Mit Fahrzeiten, Ausflugstipps, Live-Wetter und Campsite Swe!',
    filters: {
      startTitle: '1. Von wo startet dein Wohnmobil / Wohnwagen?',
      gpsActive: '📍 GPS-Position aktiv',
      cityPrefix: 'Stadt',
      gpsButton: '📍 Meinen aktuellen Standort nutzen',
      gpsLoading: 'Standort wird ermittelt...',
      gpsUnsupported: 'Standortermittlung wird von deinem Browser nicht unterstützt.',
      gpsError: 'Standort konnte nicht ermittelt werden. Wähle stattdessen eine Stadt aus.',
      gpsCityName: 'Mein aktueller Standort',
      cityPlaceholder: 'Oder Startstadt in Schweden wählen...',
      citySelectAria: 'Startstadt in Schweden wählen',
      driveTimeTitle: '2. Maximale Fahrzeit am Wochenende?',
      driveTimes: {
        1: { label: '1 Stunde', subtitle: '~80 km' },
        2: { label: '2 Stunden', subtitle: '~160 km' },
        3: { label: '3 Stunden', subtitle: '~250 km' },
        99: { label: 'Ganz Schweden', subtitle: 'Überraschung!' },
      },
      vibeTitle: '3. Wochenend-Stimmung (Mehrere oder alle wählen)',
      allVibes: (count) => `Alle Stimmungen (${count})`,
      vibes: {
        'Hav & Skärgård': 'Meer & Schären',
        'Djup Skog & Insjö': 'Tiefer Wald & Seen',
        'Mysig Småstad & Fika': 'Gemütliche Kleinstadt & Fika',
        'Fjäll & Vildmark': 'Fjäll & Wildnis',
      },
      spinButton: 'Wochenendziel auswürfeln!',
      spinButtonSpinning: 'Das Wochenend-Abenteuer wird gedreht...',
      matchCount: (count, city) => `${count} passende Perlen in Schweden bereit (${city})`,
    },
    slot: {
      badge: 'Reiseziel wird gedreht',
      finishing: 'Landet auf dem Wochenend-Highlight...',
      spinning: 'Wohin rollt das Rad?',
      subtitle: 'Durchsucht Schwedens schönste Stell- & Campingplätze...',
      calculating: 'Berechne Entfernung & Fahrzeit...',
    },
    result: {
      winnerBadge: 'Das Gewinnerziel fürs Wochenende!',
      addFavoriteTitle: 'Als Favorit speichern',
      removeFavoriteTitle: 'Aus Favoriten entfernen',
      startPoint: 'Startpunkt',
      distance: 'Entfernung',
      driveTime: 'Fahrzeit',
      formatDistance: (_mil, km) => `ca. ${km} km`,
      whatToDo: 'Was kann man am Wochenende unternehmen?',
      localTip: 'Lokaler Café- & Ausflugstipp',
      recommendedSpot: 'Empfohlener Stellplatz',
      topRated: 'Top bewertet ⭐',
      openCampsiteSwe: '🗺 Stell- & Campingplätze hier in Campsite Swe zeigen',
      saveInDiary: '📓 Im Reisetagebuch speichern',
      shareButton: '📤 Mit Mitreisenden teilen',
      shareCopied: 'Für SMS/Messenger kopiert!',
      shareText: (name, _mil, km, driveTime, url) =>
        `Was hältst du davon, am Wochenende mit dem Camper nach ${name} zu fahren? Ca. ${km} km entfernt (${driveTime} Fahrzeit)!\n\nStellplätze ansehen: ${url}`,
      spinAgain: '🔄 Nochmal drehen',
    },
    weather: {
      loading: 'Live-Wettervorhersage wird geladen...',
      offlineError: 'Wettervorhersage erfordert eine Internetverbindung',
      missing: 'Keine Wettervorhersage verfügbar',
      liveTitle: 'Live-Wettervorhersage',
      windSpeed: 'Windstärke',
      campingCommentTitle: 'Camping-Wetterkommentar',
      today: 'Heute',
      tomorrow: 'Morgen',
      dayFallback: (n) => `Tag ${n}`,
      weekdays: ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'],
      conditions: {
        sunny: 'Sonnig & klar',
        partlyCloudy: 'Teils bewölkt',
        lightRain: 'Leichter Regen',
        rainShowers: 'Regenschauer',
        snow: 'Schneefall',
        thunder: 'Gewitter',
        changeable: 'Wechselhaft',
      },
      comments: {
        rain: '🌧 Gemütliches Lesewetter im Camper – Regenjacke nicht vergessen!',
        wind: '💨 Frischer Wind – Markise gut sichern und Sturmband spannen!',
        sunnyWarm: '☀️ Perfektes Markisen- und Badewetter am Wochenende! Genieß die Sonne.',
        chilly: '☕ Frisch draußen – perfekt für Standheizung und heißen Kakao!',
        default: '🚐 Herrliches Wohnmobilwetter! Fika einpacken und losrollen.',
      },
    },
    favorites: {
      title: 'Gespeicherte Favoriten',
      subtitle: (count) => `Deine Traumziele für den Camper (${count})`,
      emptyTitle: 'Noch keine Favoriten gespeichert',
      emptySubtitle:
        'Tippe auf das Herz einer Zielkarte, wenn du eine Perle für das nächste Wochenende merken möchtest!',
      showDestination: 'Ziel anzeigen',
      removeTitle: 'Favorit entfernen',
      close: 'Schließen',
    },
    universe: {
      eyebrow: 'Das Crazy Camper-Universum',
      title: '🎪 Entdecke die Crazy Camper-Familie – Spiele & Tools für das Leben unterwegs',
      closeAria: 'Schließen',
      youAreHere: '✓ Du bist hier',
      openBtn: 'Öffnen ↗',
      footerNote: 'Alle Apps öffnen sich in einem neuen Tab, damit dein aktuelles Ziel erhalten bleibt.',
      close: 'Schließen',
      apps: {
        'campsite-swe': {
          title: 'Campsite Swe / Campsite Europe',
          description:
            'Finde tausende schwedische Stellplätze, Campingplätze, Entsorgungsstationen und Geheimtipps auf der Karte.',
          badge: 'Kostenlos + Extras',
        },
        campingcheck: {
          title: 'CampingCheck (Abfahrts- & Ankunftschecks & Slalom)',
          description:
            'Smarte Abfahrts- & Ankunftskontrollen für Camping-/Stellplätze im Sommer & Winter sowie das Minispiel Camping-Slalom in 6 Sprachen.',
          badge: '100 % Kostenlos',
        },
        slumpa: {
          title: 'Wohin am Wochenende? (Reiseziel-Glücksrad)',
          description:
            'Dreh dir das perfekte schwedische Wochenendziel anhand von Standort, Fahrzeit und Live-Wetter.',
          badge: '100 % Kostenlos',
        },
        quiz: {
          title: 'Das große Camping- & Wohnmobil-Quiz',
          description:
            '550+ Fragen in 7 Sprachen, Teamspiel & Monatsgewinnspiel mit einem persönlich lasergravierten Touchpen als Preis!',
          badge: 'Kostenlos + Extras',
        },
        campingchefen: {
          title: 'Crazy Camper: Campingchef',
          description:
            'Übernimm und modernisiere schwedische Campingplätze von Dals Långed bis Piteå in einem gemütlichen Tycoon-Spiel.',
          badge: 'Kostenlos + Extras',
        },
        packnsurvive: {
          title: 'Packen & Überleben',
          description:
            'Puzzle das Gepäck ins Wohnmobil und meistere unerwartete Wetter- und Straßenabenteuer in ganz Schweden.',
          badge: 'Kostenlos + Extras',
        },
        lastvikt: {
          title: 'Zuladungs- & Gesamtgewichts-Check',
          description:
            'Berechne die exakte Zuladung für Wohnmobil, Kastenwagen und Wohnwagen – ohne Überladung und Bußgelder.',
          badge: '100 % Kostenlos',
        },
        resedagbok: {
          title: 'Reisetagebuch & Karte',
          description:
            'Dokumentiere Übernachtungen, zeichne deine Route auf der Karte nach und bewahre alle Camping-Erinnerungen.',
          badge: 'Kostenlos + Extras',
        },
        batteri: {
          title: 'Autark- & Batterierechner',
          description:
            'Berechne anhand deines Stromverbrauchs, wie lange Aufbaubatterie und Solaranlage beim Freistehen reichen.',
          badge: '100 % Kostenlos',
        },
        koket: {
          title: 'Die Campingküche',
          description:
            'Einfache, leckere Rezepte für Omnia-Backofen, Gaskocher und Grill – mit Portionsrechner und Einkaufsliste.',
          badge: 'Kostenlos + Extras',
        },
        hund: {
          title: 'Camping mit Hund – Der Ratgeber',
          description:
            'Alles rund ums Camping mit Hund in Schweden & Europa – hundefreundliche Stellplätze, Hundestrände, Packliste und wichtige Tipps.',
          badge: '100 % Kostenlos',
        },
      },
    },
    pwa: {
      installPwa: 'PWA installieren',
      installPwaTitle: 'Crazy Camper als App installieren',
      installIos: 'Auf iOS installieren',
      iosModalTitle: 'Auf iPhone / iPad installieren',
      iosStep1: 'Tippe in der Safari-Leiste auf das Teilen-Symbol (Quadrat mit Pfeil nach oben).',
      iosStep2: 'Scrolle nach unten und tippe auf „Zum Home-Bildschirm“.',
      iosStep3: 'Tippe oben rechts auf „Hinzufügen“!',
      gotIt: 'Verstanden!',
      installApp: 'App installieren',
      installAppTitle: 'App fürs Wochenende installieren',
      genericGuideTitle: 'Als App installieren',
      genericGuideBody:
        'Öffne das Browser-Menü (⋮ oder …) und wähle „App installieren“ oder „Zum Startbildschirm hinzufügen“, um Crazy Camper immer griffbereit zu haben!',
    },
    offline: {
      banner: 'Offline-Modus — Gespeicherte Favoriten & zwischengespeicherte Ziele sind bereit!',
    },
    legal: {
      privacyTitle: 'Datenschutzerklärung',
      termsTitle: 'Nutzungsbedingungen',
      subtitle: 'Crazy Camper • Reiseziel-Glücksrad für Schweden',
      close: 'Schließen',
      privacySections: [
        {
          heading: '1. Datenerfassung',
          body: 'Crazy Camper schützt deine Privatsphäre. Die App verwendet ausschließlich deinen GPS-Standort (nach deiner Zustimmung im Browser) oder deine gewählte Startstadt, um Entfernungen und Fahrzeiten in Echtzeit zu berechnen.',
        },
        {
          heading: '2. Lokale Speicherung (localStorage)',
          body: 'Deine Favoriten und Spracheinstellung werden ausschließlich lokal in deinem Browser gespeichert. Es werden keine personenbezogenen Daten auf externen Servern abgelegt.',
        },
        {
          heading: '3. Externe Links & Wetterdaten',
          body: 'Wetterdaten werden anonym über Open-Meteo anhand der Zielkoordinaten abgerufen. Links zu Campsite Swe und anderen Crazy Camper-Apps öffnen sich in einem neuen Tab.',
        },
      ],
      termsSections: [
        {
          heading: '1. Allgemeine Bedingungen',
          body: 'Mit der Nutzung von Crazy Camper akzeptierst du diese Bedingungen. Der Dienst wird wie besehen zur Inspiration für Wohnmobil- und Wohnwagenreisen in Schweden bereitgestellt.',
        },
        {
          heading: '2. Haftungsausschluss',
          body: 'Entfernungen, Fahrzeiten, Wetterdaten und Platzinfos sind Richtwerte. Bitte beachte stets örtliche Verkehrsregeln, Beschilderungen und Verfügbarkeiten vor Ort.',
        },
        {
          heading: '3. Urheberrecht',
          body: 'Alle Texte, Designelemente und Funktionen gehören Crazy Camper und dürfen ohne Genehmigung nicht kommerziell kopiert oder weiterverwendet werden.',
        },
      ],
    },
    footer: {
      tagline: 'Crazy Camper • Gemacht für herrliche Wochenenden mit Wohnmobil, Wohnwagen & Campervan 🚐✨',
      integratedBefore: 'Integriert mit',
      integratedAfter: 'für Stellplätze in ganz Schweden.',
      privacy: 'Datenschutz',
      terms: 'Nutzungsbedingungen',
    },
    coffee: {
      button: '☕ Spendier einen Camping-Kaffee',
      modalTitle: '☕ Spendier einen Camping-Kaffee',
      modalBody:
        'Dieses Tool ist 100 % kostenlos und werbefrei. Wenn dir die App bei deiner Reise geholfen hat, spendiere uns gerne eine Tasse Kaffee, damit wir noch mehr smarte Camping-Apps entwickeln können!',
      ctaButton: '☕ Freiwillige Spende geben (Karte / Apple Pay / Google Pay)',
      close: 'Schließen',
    },
    geo: {
      approxMin: (min) => `ca. ${min} Min.`,
      approxHours: (hours) => `ca. ${hours} Std.`,
      approxHoursMin: (hours, min) => `ca. ${hours} Std. ${min} Min.`,
    },
  },

  nl: {
    pageTitle: 'Crazy Camper: Waar gaan we dit weekend heen?',
    countryBadge: 'Zweden',
    headerSubtitle: 'Waar gaan we dit weekend heen? • Bestemmingsrad',
    universeButton: '🎪 Crazy Camper – Meer apps & spellen',
    favoritesButton: 'Favorieten',
    languageLabel: 'Kies taal',
    heroBadge: 'Het ultieme Zweedse weekendrad voor camper & caravan',
    heroTitle: 'Waar gaan we dit weekend heen?',
    heroSubtitle:
      'Geen keuzestress meer – draai aan het rad voor je volgende Zweedse camping- of camperplaatsavontuur. Compleet met rijtijden, tips, live weer en Campsite Swe!',
    filters: {
      startTitle: '1. Waar vertrekt je camper / caravan?',
      gpsActive: '📍 GPS-locatie actief',
      cityPrefix: 'Stad',
      gpsButton: '📍 Gebruik mijn huidige locatie',
      gpsLoading: 'Locatie ophalen...',
      gpsUnsupported: 'Geolocatie wordt niet ondersteund door je browser.',
      gpsError: 'Kon je locatie niet ophalen. Kies een Zweedse stad uit de lijst.',
      gpsCityName: 'Mijn huidige locatie',
      cityPlaceholder: 'Of kies een startstad in Zweden...',
      citySelectAria: 'Kies een startstad in Zweden',
      driveTimeTitle: '2. Maximale rijtijd dit weekend?',
      driveTimes: {
        1: { label: '1 uur', subtitle: '~80 km' },
        2: { label: '2 uur', subtitle: '~160 km' },
        3: { label: '3 uur', subtitle: '~250 km' },
        99: { label: 'Heel Zweden', subtitle: 'Verrassing!' },
      },
      vibeTitle: '3. Weekendsfeer (Kies meerdere of allemaal)',
      allVibes: (count) => `Alle sferen (${count})`,
      vibes: {
        'Hav & Skärgård': 'Zee & Archipel',
        'Djup Skog & Insjö': 'Diep Bos & Meren',
        'Mysig Småstad & Fika': 'Gezellig Stadje & Fika',
        'Fjäll & Vildmark': 'Bergen & Wildernis',
      },
      spinButton: 'Draai voor een weekendbestemming!',
      spinButtonSpinning: 'Jouw weekendavontuur wordt gedraaid...',
      matchCount: (count, city) => `${count} passende parels in Zweden klaar (${city})`,
    },
    slot: {
      badge: 'Bestemming kiezen',
      finishing: 'Landt op de parel van dit weekend...',
      spinning: 'Waar stopt het rad?',
      subtitle: 'Zoekt tussen de mooiste Zweedse camperplaatsen & campings...',
      calculating: 'Afstand & rijtijd berekenen...',
    },
    result: {
      winnerBadge: 'De Winnende Weekendbestemming!',
      addFavoriteTitle: 'Opslaan als favoriet',
      removeFavoriteTitle: 'Verwijderen uit favorieten',
      startPoint: 'Vertrekpunt',
      distance: 'Afstand',
      driveTime: 'Rijtijd',
      formatDistance: (_mil, km) => `ca. ${km} km`,
      whatToDo: 'Wat is er dit weekend te doen?',
      localTip: 'Lokale Fika- & Uitstapjestip',
      recommendedSpot: 'Aanbevolen camperplaats',
      topRated: 'Topbeoordeling ⭐',
      openCampsiteSwe: '🗺 Bekijk camperplaatsen & campings in Campsite Swe',
      saveInDiary: '📓 Opslaan in Reisdagboek',
      shareButton: '📤 Deel met reisgenoten',
      shareCopied: 'Gekopieerd voor SMS/Messenger!',
      shareText: (name, _mil, km, driveTime, url) =>
        `Zullen we dit weekend met de camper naar ${name} gaan? Ongeveer ${km} km verderop (${driveTime} rijden)!\n\nBekijk camperplaatsen hier: ${url}`,
      spinAgain: '🔄 Nog een keer draaien',
    },
    weather: {
      loading: 'Live weersvoorspelling ophalen...',
      offlineError: 'Weersvoorspelling vereist een internetverbinding',
      missing: 'Weersvoorspelling niet beschikbaar',
      liveTitle: 'Live Weersvoorspelling',
      windSpeed: 'Windsnelheid',
      campingCommentTitle: 'Camper-weeradvies',
      today: 'Vandaag',
      tomorrow: 'Morgen',
      dayFallback: (n) => `Dag ${n}`,
      weekdays: ['Zo', 'Ma', 'Di', 'Wo', 'Do', 'Vr', 'Za'],
      conditions: {
        sunny: 'Zonnig & helder',
        partlyCloudy: 'Licht bewolkt',
        lightRain: 'Lichte regen',
        rainShowers: 'Regenbuien',
        snow: 'Sneeuwval',
        thunder: 'Onweer',
        changeable: 'Wisselvallig',
      },
      comments: {
        rain: '🌧 Gezellig leesweer in de camper – vergeet je regenjas niet!',
        wind: '💨 Stevige wind – zet de luifel goed vast en span de stormbanden!',
        sunnyWarm: '☀️ Perfect luifel- en zwemweer dit weekend! Geniet van de zon.',
        chilly: '☕ Fris buiten – heerlijk voor de kachel en warme chocolademelk!',
        default: '🚐 Heerlijk camperweer! Pak wat fika in en ga op pad.',
      },
    },
    favorites: {
      title: 'Opgeslagen Favorieten',
      subtitle: (count) => `Jouw droombestemmingen voor de camper (${count})`,
      emptyTitle: 'Nog geen favorieten opgeslagen',
      emptySubtitle:
        'Tik op het hartje op een bestemmingskaart om een parel te bewaren voor vrijdag!',
      showDestination: 'Bekijk plek',
      removeTitle: 'Favoriet verwijderen',
      close: 'Sluiten',
    },
    universe: {
      eyebrow: 'Het Crazy Camper-universum',
      title: '🎪 Ontdek de hele Crazy Camper-familie – Spellen & tools voor onderweg',
      closeAria: 'Sluiten',
      youAreHere: '✓ Je bent hier',
      openBtn: 'Openen ↗',
      footerNote: 'Alle apps openen in een nieuw tabblad zodat je je huidige bestemming niet verliest.',
      close: 'Sluiten',
      apps: {
        'campsite-swe': {
          title: 'Campsite Swe / Campsite Europe',
          description:
            'Vind duizenden Zweedse camperplaatsen, campings, loosplekken en verborgen parels op de kaart.',
          badge: 'Gratis + Extra’s',
        },
        campingcheck: {
          title: 'CampingCheck (Vertrek- & Aankomstchecks & Slalom)',
          description:
            'Slimme vertrek- & aankomstcontroles van en naar camping/camperplaats voor zomer & winter, plus het minispel Camping-slalom in 6 talen.',
          badge: '100% Gratis',
        },
        slumpa: {
          title: 'Waar gaan we dit weekend heen? (Bestemmingsrad)',
          description:
            'Draai het perfecte Zweedse weekenddoel op basis van je locatie, rijtijd en live weer.',
          badge: '100% Gratis',
        },
        quiz: {
          title: 'De Grote Camping- & Camperquiz',
          description:
            '550+ vragen in 7 talen, teamspel & maandwedstrijd waarbij de winnaar een persoonlijk lasergegraveerde touchpen wint!',
          badge: 'Gratis + Extra’s',
        },
        campingchefen: {
          title: 'Crazy Camper: Campingbaas',
          description:
            'Neem Zweedse campings van Dals Långed tot Piteå over en knap ze op in een gezellig tycoon-spel.',
          badge: 'Gratis + Extra’s',
        },
        packnsurvive: {
          title: 'Inpakken & Overleven',
          description:
            'Puzzel de bagage in de camper en doorsta onverwachte weer- en wegavonturen in heel Zweden.',
          badge: 'Gratis + Extra’s',
        },
        lastvikt: {
          title: 'Laadvermogen- & Totaalgewichtcheck',
          description:
            'Bereken exact het laadvermogen van je camper, buscamper of caravan om overbelading en boetes te voorkomen.',
          badge: '100% Gratis',
        },
        resedagbok: {
          title: 'Reisdagboek & Kaart',
          description:
            'Log je overnachtingen, teken je route op de kaart, bewaar herinneringen en houd al je bezochte parels bij.',
          badge: 'Gratis + Extra’s',
        },
        batteri: {
          title: 'Vrijkampeer- & Accucalculator',
          description:
            'Bereken hoe lang je huishoudaccu en zonnepanelen meegaan tijdens het vrijkamperen op basis van je stroomverbruik.',
          badge: '100% Gratis',
        },
        koket: {
          title: 'De Campingkeuken',
          description:
            'Simpele, lekkere recepten voor Omnia-oven, gasstel en BBQ – met portiecalculator en boodschappenlijst.',
          badge: 'Gratis + Extra’s',
        },
        hund: {
          title: 'Kamperen met de Hond – Gids',
          description:
            'Alles over kamperen met honden in Zweden en Europa – hondvriendelijke camperplaatsen, zwemplekken, paklijst en handige tips.',
          badge: '100% Gratis',
        },
      },
    },
    pwa: {
      installPwa: 'Installeer PWA',
      installPwaTitle: 'Installeer Crazy Camper als app',
      installIos: 'Installeer op iOS',
      iosModalTitle: 'Installeren op iPhone / iPad',
      iosStep1: 'Tik op de Deel-knop (vierkant met pijl omhoog) in de Safari-balk.',
      iosStep2: 'Scroll naar beneden en tik op Zet op beginscherm.',
      iosStep3: 'Tik rechtsboven op Voeg toe!',
      gotIt: 'Begrepen!',
      installApp: 'App installeren',
      installAppTitle: 'Installeer de app voor het weekend',
      genericGuideTitle: 'Installeren als app',
      genericGuideBody:
        'Open het browsermenu (⋮ of …) en kies "App installeren" of "Toevoegen aan startscherm" zodat Crazy Camper altijd binnen handbereik is!',
    },
    offline: {
      banner: 'Offline modus — Opgeslagen favorieten & gecachte bestemmingen staan klaar!',
    },
    legal: {
      privacyTitle: 'Privacybeleid',
      termsTitle: 'Gebruiksvoorwaarden',
      subtitle: 'Crazy Camper • Weekendrad voor Zweden',
      close: 'Sluiten',
      privacySections: [
        {
          heading: '1. Gegevensverzameling',
          body: 'Crazy Camper respecteert je privacy. De app gebruikt alleen je GPS-locatie (als je daarvoor toestemming geeft) of je gekozen startstad om afstanden en rijtijden in realtime te berekenen.',
        },
        {
          heading: '2. Lokale opslag (localStorage)',
          body: 'Je favoriete bestemmingen en taalkeuze worden lokaal in je browser opgeslagen. We slaan geen persoonsgegevens op externe servers op.',
        },
        {
          heading: '3. Externe links & weerdata',
          body: 'Weersvoorspellingen worden anoniem opgehaald bij Open-Meteo via de coördinaten van de bestemming. Links naar Campsite Swe en andere Crazy Camper-apps openen in een nieuw tabblad.',
        },
      ],
      termsSections: [
        {
          heading: '1. Algemene voorwaarden',
          body: 'Door Crazy Camper te gebruiken ga je akkoord met deze voorwaarden. De dienst wordt aangeboden ter inspiratie voor camper- en caravanreizen in Zweden.',
        },
        {
          heading: '2. Aansprakelijkheid',
          body: 'Afstanden, rijtijden, weersvoorspellingen en plaatsinformatie zijn schattingen. Controleer ter plaatse altijd de geldende verkeersregels, borden en beschikbaarheid.',
        },
        {
          heading: '3. Intellectueel eigendom',
          body: 'Alle teksten, ontwerpelementen en functies zijn eigendom van Crazy Camper en mogen zonder toestemming niet commercieel worden gekopieerd.',
        },
      ],
    },
    footer: {
      tagline: 'Crazy Camper • Gemaakt voor heerlijke weekenden op pad met camper, caravan & buscamper 🚐✨',
      integratedBefore: 'Geïntegreerd met',
      integratedAfter: 'voor camperplaatsen in heel Zweden.',
      privacy: 'Privacybeleid',
      terms: 'Voorwaarden',
    },
    coffee: {
      button: '☕ Trakteer op een campingkoffie',
      modalTitle: '☕ Trakteer op een campingkoffie',
      modalBody:
        'Deze tool is 100% gratis en advertentievrij. Als de app je op weg heeft geholpen, trakteer ons dan gerust op een kop koffie zodat we nog meer handige camping-apps kunnen maken!',
      ctaButton: '☕ Doe een vrijwillige gift (Kaart / Apple Pay / Google Pay)',
      close: 'Sluiten',
    },
    geo: {
      approxMin: (min) => `ca. ${min} min`,
      approxHours: (hours) => `ca. ${hours} uur`,
      approxHoursMin: (hours, min) => `ca. ${hours} u ${min} min`,
    },
  },

  fr: {
    pageTitle: 'Crazy Camper : Où partir ce week-end ?',
    countryBadge: 'Suède',
    headerSubtitle: 'Où partir ce week-end ? • Roue des destinations',
    universeButton: '🎪 Crazy Camper – Plus d’apps & jeux',
    favoritesButton: 'Favoris',
    languageLabel: 'Choisir la langue',
    heroBadge: 'La roue ultime des week-ends en Suède pour camping-car & caravane',
    heroTitle: 'Où partir ce week-end ?',
    heroSubtitle:
      'Laissez le hasard décider de votre prochaine escapade en camping ou aire de camping-car en Suède. Avec temps de trajet, bons plans locaux, météo en direct et Campsite Swe !',
    filters: {
      startTitle: '1. D’où part votre camping-car / caravane ?',
      gpsActive: '📍 Position GPS active',
      cityPrefix: 'Ville',
      gpsButton: '📍 Utiliser ma position actuelle',
      gpsLoading: 'Localisation en cours...',
      gpsUnsupported: 'La géolocalisation n’est pas prise en charge par votre navigateur.',
      gpsError: 'Impossible d’obtenir votre position. Choisissez une ville dans la liste.',
      gpsCityName: 'Ma position actuelle',
      cityPlaceholder: 'Ou choisissez une ville de départ en Suède...',
      citySelectAria: 'Choisir une ville de départ en Suède',
      driveTimeTitle: '2. Temps de route max ce week-end ?',
      driveTimes: {
        1: { label: '1 heure', subtitle: '~80 km' },
        2: { label: '2 heures', subtitle: '~160 km' },
        3: { label: '3 heures', subtitle: '~250 km' },
        99: { label: 'Toute la Suède', subtitle: 'Surprise !' },
      },
      vibeTitle: '3. Ambiance du week-end (Une ou plusieurs)',
      allVibes: (count) => `Toutes les ambiances (${count})`,
      vibes: {
        'Hav & Skärgård': 'Mer & Archipel',
        'Djup Skog & Insjö': 'Forêt profonde & Lacs',
        'Mysig Småstad & Fika': 'Petite ville & Fika',
        'Fjäll & Vildmark': 'Montagnes & Nature sauvage',
      },
      spinButton: 'Lancer la roue du week-end !',
      spinButtonSpinning: 'Sélection de votre escapade...',
      matchCount: (count, city) => `${count} pépites suédoises prêtes (${city})`,
    },
    slot: {
      badge: 'Tirage en cours',
      finishing: 'Atterrissage sur votre pépite...',
      spinning: 'Où va s’arrêter la roue ?',
      subtitle: 'Recherche parmi les plus beaux campings et aires de Suède...',
      calculating: 'Calcul de la distance et du trajet...',
    },
    result: {
      winnerBadge: 'Destination gagnante du week-end !',
      addFavoriteTitle: 'Ajouter aux favoris',
      removeFavoriteTitle: 'Retirer des favoris',
      startPoint: 'Point de départ',
      distance: 'Distance',
      driveTime: 'Temps de route',
      formatDistance: (_mil, km) => `env. ${km} km`,
      whatToDo: 'Que faire ce week-end ?',
      localTip: 'Bon plan café & découverte',
      recommendedSpot: 'Aire recommandée',
      topRated: 'Très bien noté ⭐',
      openCampsiteSwe: '🗺 Voir les aires & campings dans Campsite Swe',
      saveInDiary: '📓 Enregistrer dans le Carnet de voyage',
      shareButton: '📤 Partager avec vos compagnons',
      shareCopied: 'Copié pour SMS/Messenger !',
      shareText: (name, _mil, km, driveTime, url) =>
        `Et si on partait en camping-car à ${name} ce week-end ? Environ ${km} km (${driveTime} de route) !\n\nVoir les aires ici : ${url}`,
      spinAgain: '🔄 Relancer la roue',
    },
    weather: {
      loading: 'Chargement de la météo en direct...',
      offlineError: 'La météo nécessite une connexion Internet',
      missing: 'Météo indisponible',
      liveTitle: 'Météo en direct',
      windSpeed: 'Vent',
      campingCommentTitle: 'Conseil météo camping-car',
      today: 'Aujourd’hui',
      tomorrow: 'Demain',
      dayFallback: (n) => `Jour ${n}`,
      weekdays: ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'],
      conditions: {
        sunny: 'Ensoleillé & dégagé',
        partlyCloudy: 'Partiellement nuageux',
        lightRain: 'Pluie légère',
        rainShowers: 'Averses',
        snow: 'Neige',
        thunder: 'Orage',
        changeable: 'Variable',
      },
      comments: {
        rain: '🌧 Temps cocooning dans le camping-car – n’oubliez pas l’imperméable !',
        wind: '💨 Vent soutenu – sécurisez bien le store et les sangles tempête !',
        sunnyWarm: '☀️ Temps idéal pour sortir le store et se baigner ! Profitez du soleil.',
        chilly: '☕ Air frais – parfait pour le chauffage et un bon chocolat chaud !',
        default: '🚐 Super météo pour la route ! Préparez le fika et en avant.',
      },
    },
    favorites: {
      title: 'Favoris enregistrés',
      subtitle: (count) => `Vos destinations de rêve (${count})`,
      emptyTitle: 'Aucun favori pour le moment',
      emptySubtitle:
        'Touchez le cœur sur une carte de destination pour garder une pépite sous la main pour vendredi !',
      showDestination: 'Voir le lieu',
      removeTitle: 'Retirer des favoris',
      close: 'Fermer',
    },
    universe: {
      eyebrow: 'L’univers Crazy Camper',
      title: '🎪 Découvrez toute la famille Crazy Camper – Jeux & outils pour la vie sur la route',
      closeAria: 'Fermer',
      youAreHere: '✓ Vous êtes ici',
      openBtn: 'Ouvrir ↗',
      footerNote: 'Toutes les applis s’ouvrent dans un nouvel onglet pour préserver votre destination.',
      close: 'Fermer',
      apps: {
        'campsite-swe': {
          title: 'Campsite Swe / Campsite Europe',
          description:
            'Trouvez des milliers d’aires de camping-car, campings, bornes de vidange et pépites suédoises sur la carte.',
          badge: 'Gratuit + Options',
        },
        campingcheck: {
          title: 'CampingCheck (Contrôles départ/arrivée & Slalom)',
          description:
            'Contrôles intelligents de départ et d’arrivée au camping/aire été comme hiver, plus le mini-jeu Camping-slalom en 6 langues.',
          badge: '100 % Gratuit',
        },
        slumpa: {
          title: 'Où partir ce week-end ? (Roue des destinations)',
          description:
            'Tirez au sort votre prochaine escapade suédoise selon votre position, temps de route et météo en direct.',
          badge: '100 % Gratuit',
        },
        quiz: {
          title: 'Le Grand Quiz Camping & Camping-car',
          description:
            '550+ questions en 7 langues, mode équipe & concours mensuel avec un stylet gravé au laser à gagner !',
          badge: 'Gratuit + Options',
        },
        campingchefen: {
          title: 'Crazy Camper : Chef de Camping',
          description:
            'Reprenez et rénovez des campings suédois de Dals Långed à Piteå dans un jeu de gestion chaleureux.',
          badge: 'Gratuit + Options',
        },
        packnsurvive: {
          title: 'Pack & Survie',
          description:
            'Rangez tout votre équipement dans le camping-car et surmontez les imprévus météo et routiers en Suède.',
          badge: 'Gratuit + Options',
        },
        lastvikt: {
          title: 'Calculateur de Charge Utile & PTAC',
          description:
            'Calculez précisément la charge utile de votre camping-car, fourgon ou caravane pour éviter toute surcharge.',
          badge: '100 % Gratuit',
        },
        resedagbok: {
          title: 'Carnet de voyage & Carte',
          description:
            'Enregistrez vos nuitées, tracez votre itinéraire sur la carte, gardez vos souvenirs et suivez vos étapes.',
          badge: 'Gratuit + Options',
        },
        batteri: {
          title: 'Calculateur Bivouac & Batterie',
          description:
            'Estimez l’autonomie de votre batterie cellule et de vos panneaux solaires en bivouac selon votre consommation.',
          badge: '100 % Gratuit',
        },
        koket: {
          title: 'La Cuisine Camping',
          description:
            'Recettes simples et gourmandes pour four Omnia, réchaud gaz et barbecue – avec calculateur de portions et liste de courses.',
          badge: 'Gratuit + Options',
        },
        hund: {
          title: 'Guide Camping avec Chien',
          description:
            'Tout pour camper avec son chien en Suède et en Europe – aires adaptées, plages autorisées, check-list et conseils vétérinaires.',
          badge: '100 % Gratuit',
        },
      },
    },
    pwa: {
      installPwa: 'Installer l’app',
      installPwaTitle: 'Installer Crazy Camper comme application',
      installIos: 'Installer sur iOS',
      iosModalTitle: 'Installer sur iPhone / iPad',
      iosStep1: 'Touchez le bouton Partager (carré avec flèche vers le haut) dans Safari.',
      iosStep2: 'Faites défiler et touchez Sur l’écran d’accueil.',
      iosStep3: 'Touchez Ajouter en haut à droite !',
      gotIt: 'Compris !',
      installApp: 'Installer l’app',
      installAppTitle: 'Installer l’application pour le week-end',
      genericGuideTitle: 'Installer comme application',
      genericGuideBody:
        'Ouvrez le menu de votre navigateur (⋮ ou …) et choisissez « Installer l’application » ou « Ajouter à l’écran d’accueil ».',
    },
    offline: {
      banner: 'Mode hors ligne — Vos favoris et destinations en cache restent prêts !',
    },
    legal: {
      privacyTitle: 'Politique de confidentialité',
      termsTitle: 'Conditions d’utilisation',
      subtitle: 'Crazy Camper • Roue des destinations en Suède',
      close: 'Fermer',
      privacySections: [
        {
          heading: '1. Collecte d’informations',
          body: 'Crazy Camper respecte votre vie privée. L’application utilise uniquement votre position GPS (avec votre accord) ou la ville sélectionnée pour calculer distances et temps de trajet en temps réel.',
        },
        {
          heading: '2. Stockage local (localStorage)',
          body: 'Vos destinations favorites et votre choix de langue sont stockés localement dans votre navigateur. Aucune donnée personnelle n’est conservée sur des serveurs externes.',
        },
        {
          heading: '3. Liens tiers & météo',
          body: 'Les prévisions météo sont récupérées de manière anonyme via Open-Meteo grâce aux coordonnées du lieu. Les liens vers Campsite Swe et les autres apps s’ouvrent dans un nouvel onglet.',
        },
      ],
      termsSections: [
        {
          heading: '1. Conditions générales',
          body: 'En utilisant Crazy Camper, vous acceptez ces conditions. Le service est fourni tel quel pour inspirer vos voyages en camping-car et caravane en Suède.',
        },
        {
          heading: '2. Limitation de responsabilité',
          body: 'Les distances, durées, prévisions météo et informations d’aires sont des estimations. Vérifiez toujours la signalisation, la réglementation locale et la disponibilité sur place.',
        },
        {
          heading: '3. Propriété intellectuelle',
          body: 'Tous les textes, éléments graphiques et fonctionnalités appartiennent à Crazy Camper et ne peuvent être reproduits à des fins commerciales sans autorisation.',
        },
      ],
    },
    footer: {
      tagline: 'Crazy Camper • Créé pour de superbes week-ends en camping-car, caravane & van 🚐✨',
      integratedBefore: 'Intégré avec',
      integratedAfter: 'pour les aires de camping-car dans toute la Suède.',
      privacy: 'Confidentialité',
      terms: 'Conditions',
    },
    coffee: {
      button: '☕ Offrez un café de camping',
      modalTitle: '☕ Offrez un café de camping',
      modalBody:
        'Cet outil est 100 % gratuit et sans publicité. Si cette application vous a aidé dans votre voyage, vous pouvez nous offrir un café pour nous encourager à créer encore plus d’applications pour le camping !',
      ctaButton: '☕ Faire un don facultatif (Carte / Apple Pay / Google Pay)',
      close: 'Fermer',
    },
    geo: {
      approxMin: (min) => `env. ${min} min`,
      approxHours: (hours) => `env. ${hours} h`,
      approxHoursMin: (hours, min) => `env. ${hours} h ${min}`,
    },
  },

  it: {
    pageTitle: 'Crazy Camper: Dove andiamo questo weekend?',
    countryBadge: 'Svezia',
    headerSubtitle: 'Dove andiamo questo weekend? • Ruota delle mete',
    universeButton: '🎪 Crazy Camper – Altre app e giochi',
    favoritesButton: 'Preferiti',
    languageLabel: 'Scegli lingua',
    heroBadge: 'La ruota perfetta per weekend in Svezia in camper e roulotte',
    heroTitle: 'Dove andiamo questo weekend?',
    heroSubtitle:
      'Basta indecisioni: gira la ruota per la tua prossima avventura in campeggio o area sosta in Svezia. Completo di tempi di guida, consigli locali, meteo live e Campsite Swe!',
    filters: {
      startTitle: '1. Da dove parte il tuo camper / roulotte?',
      gpsActive: '📍 Posizione GPS attiva',
      cityPrefix: 'Città',
      gpsButton: '📍 Usa la mia posizione attuale',
      gpsLoading: 'Rilevamento posizione...',
      gpsUnsupported: 'La geolocalizzazione non è supportata dal tuo browser.',
      gpsError: 'Impossibile rilevare la posizione. Scegli una città dalla lista.',
      gpsCityName: 'La mia posizione attuale',
      cityPlaceholder: 'Oppure scegli una città di partenza in Svezia...',
      citySelectAria: 'Scegli una città di partenza in Svezia',
      driveTimeTitle: '2. Tempo di guida massimo per il weekend?',
      driveTimes: {
        1: { label: '1 ora', subtitle: '~80 km' },
        2: { label: '2 ore', subtitle: '~160 km' },
        3: { label: '3 ore', subtitle: '~250 km' },
        99: { label: 'Tutta la Svezia', subtitle: 'Sorpresa!' },
      },
      vibeTitle: '3. Atmosfera del weekend (Una o più scelte)',
      allVibes: (count) => `Tutte le atmosfere (${count})`,
      vibes: {
        'Hav & Skärgård': 'Mare e Arcipelago',
        'Djup Skog & Insjö': 'Foreste e Laghi',
        'Mysig Småstad & Fika': 'Borghi e Fika',
        'Fjäll & Vildmark': 'Montagne e Natura',
      },
      spinButton: 'Gira per la meta del weekend!',
      spinButtonSpinning: 'Stiamo estraendo la tua avventura...',
      matchCount: (count, city) => `${count} perle svedesi pronte (${city})`,
    },
    slot: {
      badge: 'Estrazione meta',
      finishing: 'In arrivo la perla del weekend...',
      spinning: 'Dove si fermerà la ruota?',
      subtitle: 'Cerchiamo tra i migliori campeggi e aree sosta della Svezia...',
      calculating: 'Calcolo distanza e tempo di guida...',
    },
    result: {
      winnerBadge: 'La Meta Vincente del Weekend!',
      addFavoriteTitle: 'Salva nei preferiti',
      removeFavoriteTitle: 'Rimuovi dai preferiti',
      startPoint: 'Partenza',
      distance: 'Distanza',
      driveTime: 'Tempo di guida',
      formatDistance: (_mil, km) => `circa ${km} km`,
      whatToDo: 'Cosa fare questo weekend?',
      localTip: 'Consiglio locale per caffè e gita',
      recommendedSpot: 'Area sosta consigliata',
      topRated: 'Molto apprezzata ⭐',
      openCampsiteSwe: '🗺 Mostra aree sosta e campeggi in Campsite Swe',
      saveInDiary: '📓 Salva nel Diario di Viaggio',
      shareButton: '📤 Condividi con i compagni',
      shareCopied: 'Copiato per SMS/Messenger!',
      shareText: (name, _mil, km, driveTime, url) =>
        `Che ne dici di andare in camper a ${name} questo weekend? Circa ${km} km (${driveTime} di guida)!\n\nGuarda le aree sosta qui: ${url}`,
      spinAgain: '🔄 Gira di nuovo',
    },
    weather: {
      loading: 'Caricamento meteo in tempo reale...',
      offlineError: 'Le previsioni meteo richiedono una connessione Internet',
      missing: 'Previsioni meteo non disponibili',
      liveTitle: 'Meteo in Tempo Reale',
      windSpeed: 'Vento',
      campingCommentTitle: 'Consiglio meteo camper',
      today: 'Oggi',
      tomorrow: 'Domani',
      dayFallback: (n) => `Giorno ${n}`,
      weekdays: ['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'],
      conditions: {
        sunny: 'Soleggiato e sereno',
        partlyCloudy: 'Parzialmente nuvoloso',
        lightRain: 'Pioggia leggera',
        rainShowers: 'Rovesci',
        snow: 'Neve',
        thunder: 'Temporale',
        changeable: 'Variabile',
      },
      comments: {
        rain: '🌧 Clima accogliente da lettura in camper – non dimenticare la giacca antipioggia!',
        wind: '💨 Vento vivace – fissa bene il tendalino e stringi le cinghie antitempesta!',
        sunnyWarm: '☀️ Tempo perfetto per tendalino e bagni nel weekend! Goditi il sole.',
        chilly: '☕ Aria fresca – ideale per il riscaldamento e una cioccolata calda!',
        default: '🚐 Ottimo meteo per viaggiare in camper! Prepara la merenda e parti.',
      },
    },
    favorites: {
      title: 'Preferiti Salvati',
      subtitle: (count) => `Le tue mete da sogno in camper (${count})`,
      emptyTitle: 'Nessun preferito salvato',
      emptySubtitle:
        'Tocca il cuore sulla scheda di una meta quando trovi una perla da salvare per venerdì!',
      showDestination: 'Vedi meta',
      removeTitle: 'Rimuovi preferito',
      close: 'Chiudi',
    },
    universe: {
      eyebrow: 'L’universo Crazy Camper',
      title: '🎪 Scopri tutta la famiglia Crazy Camper – Giochi e strumenti per la vita on the road',
      closeAria: 'Chiudi',
      youAreHere: '✓ Sei qui',
      openBtn: 'Apri ↗',
      footerNote: 'Tutte le app si aprono in una nuova scheda per non perdere la tua meta attuale.',
      close: 'Chiudi',
      apps: {
        'campsite-swe': {
          title: 'Campsite Swe / Campsite Europe',
          description:
            'Trova migliaia di aree sosta, campeggi, punti camper service e gemme nascoste in Svezia sulla mappa.',
          badge: 'Gratis + Extra',
        },
        campingcheck: {
          title: 'CampingCheck (Controlli partenza/arrivo & Slalom)',
          description:
            'Controlli intelligenti di partenza e arrivo in campeggio/area sosta per estate e inverno, più il minigioco Camping-slalom in 6 lingue.',
          badge: '100% Gratis',
        },
        slumpa: {
          title: 'Dove andiamo questo weekend? (Ruota delle mete)',
          description:
            'Estrai la meta svedese perfetta per il weekend in base a posizione, tempo di guida e meteo live.',
          badge: '100% Gratis',
        },
        quiz: {
          title: 'Il Grande Quiz Campeggio & Camper',
          description:
            'Oltre 550 domande in 7 lingue, gioco a squadre e sfida mensile con una penna touch incisa al laser in palio!',
          badge: 'Gratis + Extra',
        },
        campingchefen: {
          title: 'Crazy Camper: Direttore di Campeggio',
          description:
            'Rileva e rinnova campeggi svedesi da Dals Långed a Piteå in un rilassante gioco gestionale.',
          badge: 'Gratis + Extra',
        },
        packnsurvive: {
          title: 'Carica e Sopravvivi',
          description:
            'Sistema i bagagli nel camper come un puzzle e affronta imprevisti meteo e stradali in tutta la Svezia.',
          badge: 'Gratis + Extra',
        },
        lastvikt: {
          title: 'Calcolatore Carico Utile e Peso Totale',
          description:
            'Calcola con precisione il carico utile di camper, van e roulotte per evitare sovrappeso e multe.',
          badge: '100% Gratis',
        },
        resedagbok: {
          title: 'Diario di Viaggio & Mappa',
          description:
            'Registra i tuoi pernottamenti, traccia il percorso sulla mappa, salva i ricordi e tieni traccia di ogni tappa.',
          badge: 'Gratis + Extra',
        },
        batteri: {
          title: 'Calcolatore Sosta Libera & Batteria',
          description:
            'Calcola l’autonomia della batteria servizi e dei pannelli solari in sosta libera in base ai tuoi consumi.',
          badge: '100% Gratis',
        },
        koket: {
          title: 'La Cucina da Campeggio',
          description:
            'Ricette semplici e gustose per forno Omnia, fornello a gas e griglia – con dosatore porzioni e lista della spesa.',
          badge: 'Gratis + Extra',
        },
        hund: {
          title: 'Guida al Campeggio con il Cane',
          description:
            'Tutto sul campeggio con il cane in Svezia e in Europa – aree camper dog-friendly, spiagge per cani, lista bagagli e consigli utili.',
          badge: '100% Gratis',
        },
      },
    },
    pwa: {
      installPwa: 'Installa PWA',
      installPwaTitle: 'Installa Crazy Camper come app',
      installIos: 'Installa su iOS',
      iosModalTitle: 'Installa su iPhone / iPad',
      iosStep1: 'Tocca il pulsante Condividi (quadrato con freccia verso l’alto) in Safari.',
      iosStep2: 'Scorri verso il basso e tocca Aggiungi alla schermata Home.',
      iosStep3: 'Tocca Aggiungi in alto a destra!',
      gotIt: 'Capito!',
      installApp: 'Installa App',
      installAppTitle: 'Installa l’app per il weekend',
      genericGuideTitle: 'Installa come app',
      genericGuideBody:
        'Apri il menu del browser (⋮ o …) e seleziona "Installa app" o "Aggiungi alla schermata Home" per avere Crazy Camper sempre a portata di mano!',
    },
    offline: {
      banner: 'Modalità offline — Preferiti salvati e mete in cache sono pronti!',
    },
    legal: {
      privacyTitle: 'Informativa sulla privacy',
      termsTitle: 'Termini di utilizzo',
      subtitle: 'Crazy Camper • Ruota delle mete in Svezia',
      close: 'Chiudi',
      privacySections: [
        {
          heading: '1. Raccolta delle informazioni',
          body: 'Crazy Camper tutela la tua privacy. L’app utilizza esclusivamente la posizione GPS del dispositivo (se autorizzata) o la città scelta per calcolare distanze e tempi di guida in tempo reale.',
        },
        {
          heading: '2. Archiviazione locale (localStorage)',
          body: 'I tuoi preferiti e la lingua scelta vengono salvati localmente nel browser. Non memorizziamo dati personali su server esterni.',
        },
        {
          heading: '3. Link esterni e dati meteo',
          body: 'Le previsioni meteo sono fornite in forma anonima da Open-Meteo usando le coordinate della meta. I link a Campsite Swe e alle altre app si aprono in una nuova scheda.',
        },
      ],
      termsSections: [
        {
          heading: '1. Condizioni generali',
          body: 'Utilizzando Crazy Camper accetti questi termini. Il servizio è fornito così com’è per ispirare i viaggi in camper e roulotte in Svezia.',
        },
        {
          heading: '2. Limitazione di responsabilità',
          body: 'Distanze, tempi di guida, meteo e indicazioni sulle soste sono stime. Rispetta sempre il codice della strada, la segnaletica e la disponibilità sul posto.',
        },
        {
          heading: '3. Proprietà intellettuale',
          body: 'Tutti i testi, elementi grafici e funzionalità appartengono a Crazy Camper e non possono essere copiati o riutilizzati a fini commerciali senza autorizzazione.',
        },
      ],
    },
    footer: {
      tagline: 'Crazy Camper • Creato per fantastici weekend on the road in camper, roulotte e van 🚐✨',
      integratedBefore: 'Integrato con',
      integratedAfter: 'per aree sosta in tutta la Svezia.',
      privacy: 'Privacy',
      terms: 'Termini di utilizzo',
    },
    coffee: {
      button: '☕ Offrici un caffè da campeggio',
      modalTitle: '☕ Offrici un caffè da campeggio',
      modalBody:
        'Questo strumento è al 100% gratuito e senza pubblicità. Se l’app ti è stata utile durante il viaggio, puoi offrirci un caffè per aiutarci a sviluppare altre utili app per camperisti!',
      ctaButton: '☕ Fai una donazione libera (Carta / Apple Pay / Google Pay)',
      close: 'Chiudi',
    },
    geo: {
      approxMin: (min) => `circa ${min} min`,
      approxHours: (hours) => `circa ${hours} h`,
      approxHoursMin: (hours, min) => `circa ${hours} h ${min} min`,
    },
  },

  es: {
    pageTitle: 'Crazy Camper: ¿Adónde vamos este fin de semana?',
    countryBadge: 'Suecia',
    headerSubtitle: '¿Adónde vamos el finde? • Ruleta de destinos',
    universeButton: '🎪 Crazy Camper – Más apps y juegos',
    favoritesButton: 'Favoritos',
    languageLabel: 'Elegir idioma',
    heroBadge: 'La ruleta definitiva de Suecia para autocaravana y caravana',
    heroTitle: '¿Adónde vamos este fin de semana?',
    heroSubtitle:
      'Deja de darle vueltas y gira la ruleta para tu próxima escapada en camping o área de autocaravanas en Suecia. ¡Con tiempos de ruta, consejos locales, clima en vivo y Campsite Swe!',
    filters: {
      startTitle: '1. ¿Desde dónde sale tu autocaravana / caravana?',
      gpsActive: '📍 Ubicación GPS activa',
      cityPrefix: 'Ciudad',
      gpsButton: '📍 Usar mi ubicación actual',
      gpsLoading: 'Obteniendo ubicación...',
      gpsUnsupported: 'Tu navegador no admite la geolocalización.',
      gpsError: 'No se pudo obtener tu ubicación. Elige una ciudad de la lista.',
      gpsCityName: 'Mi ubicación actual',
      cityPlaceholder: 'O elige una ciudad de salida en Suecia...',
      citySelectAria: 'Elegir una ciudad de salida en Suecia',
      driveTimeTitle: '2. ¿Tiempo máximo de conducción este finde?',
      driveTimes: {
        1: { label: '1 hora', subtitle: '~80 km' },
        2: { label: '2 horas', subtitle: '~160 km' },
        3: { label: '3 horas', subtitle: '~250 km' },
        99: { label: 'Toda Suecia', subtitle: '¡Sorpresa!' },
      },
      vibeTitle: '3. Ambiente del fin de semana (Uno o varios)',
      allVibes: (count) => `Todos los ambientes (${count})`,
      vibes: {
        'Hav & Skärgård': 'Mar y Archipiélago',
        'Djup Skog & Insjö': 'Bosques y Lagos',
        'Mysig Småstad & Fika': 'Pueblos con encanto y Fika',
        'Fjäll & Vildmark': 'Montañas y Naturaleza',
      },
      spinButton: '¡Girar destino del fin de semana!',
      spinButtonSpinning: 'Girando tu próxima aventura...',
      matchCount: (count, city) => `${count} joyas suecas listas (${city})`,
    },
    slot: {
      badge: 'Girando destinos',
      finishing: 'Aterrizando en tu joya del finde...',
      spinning: '¿Dónde caerá la ruleta?',
      subtitle: 'Buscando entre los mejores campings y áreas de Suecia...',
      calculating: 'Calculando distancia y tiempo de ruta...',
    },
    result: {
      winnerBadge: '¡Destino ganador del fin de semana!',
      addFavoriteTitle: 'Guardar en favoritos',
      removeFavoriteTitle: 'Quitar de favoritos',
      startPoint: 'Punto de salida',
      distance: 'Distancia',
      driveTime: 'Tiempo de ruta',
      formatDistance: (_mil, km) => `aprox. ${km} km`,
      whatToDo: '¿Qué hacer este fin de semana?',
      localTip: 'Consejo local de café y visita',
      recommendedSpot: 'Área recomendada',
      topRated: 'Muy valorada ⭐',
      openCampsiteSwe: '🗺 Ver áreas y campings aquí en Campsite Swe',
      saveInDiary: '📓 Guardar en el Diario de Viaje',
      shareButton: '📤 Compartir con compañeros',
      shareCopied: '¡Copiado para SMS/Messenger!',
      shareText: (name, _mil, km, driveTime, url) =>
        `¿Qué te parece ir en autocaravana a ${name} este finde? ¡A unos ${km} km (${driveTime} de ruta)!\n\nMira las áreas aquí: ${url}`,
      spinAgain: '🔄 Girar de nuevo',
    },
    weather: {
      loading: 'Cargando previsión meteorológica en vivo...',
      offlineError: 'La previsión meteorológica requiere conexión a Internet',
      missing: 'Previsión no disponible',
      liveTitle: 'Clima en Vivo',
      windSpeed: 'Viento',
      campingCommentTitle: 'Consejo meteo camper',
      today: 'Hoy',
      tomorrow: 'Mañana',
      dayFallback: (n) => `Día ${n}`,
      weekdays: ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'],
      conditions: {
        sunny: 'Soleado y despejado',
        partlyCloudy: 'Parcialmente nublado',
        lightRain: 'Lluvia ligera',
        rainShowers: 'Chubascos',
        snow: 'Nieve',
        thunder: 'Tormenta',
        changeable: 'Variable',
      },
      comments: {
        rain: '🌧 Tiempo acogedor para leer en la camper – ¡no olvides el chubasquero!',
        wind: '💨 Viento fuerte – ¡asegura bien el toldo y tensa las cinchas antitormenta!',
        sunnyWarm: '☀️ ¡Tiempo perfecto de toldo y baño este finde! Disfruta del sol.',
        chilly: '☕ Aire fresco – ¡ideal para la calefacción y un chocolate caliente!',
        default: '🚐 ¡Gran clima camper! Prepara el café y a rodar.',
      },
    },
    favorites: {
      title: 'Favoritos Guardados',
      subtitle: (count) => `Tus destinos soñados en camper (${count})`,
      emptyTitle: 'Aún no hay favoritos guardados',
      emptySubtitle:
        '¡Pulsa el corazón en una tarjeta de destino cuando encuentres una joya para guardar para el viernes!',
      showDestination: 'Ver destino',
      removeTitle: 'Eliminar favorito',
      close: 'Cerrar',
    },
    universe: {
      eyebrow: 'El universo Crazy Camper',
      title: '🎪 Descubre toda la familia Crazy Camper – Juegos y herramientas para la vida en ruta',
      closeAria: 'Cerrar',
      youAreHere: '✓ Estás aquí',
      openBtn: 'Abrir ↗',
      footerNote: 'Todas las apps se abren en una nueva pestaña para que nunca pierdas tu destino actual.',
      close: 'Cerrar',
      apps: {
        'campsite-swe': {
          title: 'Campsite Swe / Campsite Europe',
          description:
            'Encuentra miles de áreas de autocaravanas, campings, puntos de vaciado y joyas suecas en el mapa.',
          badge: 'Gratis + Extras',
        },
        campingcheck: {
          title: 'CampingCheck (Controles de salida/llegada y Slalom)',
          description:
            'Controles inteligentes de salida y llegada al camping/área en verano e invierno, más el minijuego Camping-slalom en 6 idiomas.',
          badge: '100 % Gratis',
        },
        slumpa: {
          title: '¿Adónde vamos el finde? (Ruleta de destinos)',
          description:
            'Gira la ruleta para encontrar tu destino perfecto en Suecia según ubicación, tiempo de conducción y clima en vivo.',
          badge: '100 % Gratis',
        },
        quiz: {
          title: 'El Gran Quiz de Camping y Autocaravanas',
          description:
            'Más de 550 preguntas en 7 idiomas, juego en equipo y concurso mensual con un bolígrafo táctil grabado con láser.',
          badge: 'Gratis + Extras',
        },
        campingchefen: {
          title: 'Crazy Camper: Jefe de Camping',
          description:
            'Toma las riendas y renueva campings suecos desde Dals Långed hasta Piteå en un acogedor juego de gestión.',
          badge: 'Gratis + Extras',
        },
        packnsurvive: {
          title: 'Empaca y Sobrevive',
          description:
            'Encaja todo el equipaje en la autocaravana y supera imprevistos climáticos y de carretera por toda Suecia.',
          badge: 'Gratis + Extras',
        },
        lastvikt: {
          title: 'Calculadora de Carga Útil y Peso Total',
          description:
            'Calcula el peso exacto de carga en autocaravana, camper y caravana para evitar sobrecarga y multas.',
          badge: '100 % Gratis',
        },
        resedagbok: {
          title: 'Diario de Viaje y Mapa',
          description:
            'Registra tus pernoctas, dibuja tu ruta en el mapa, guarda recuerdos y controla todos tus lugares visitados.',
          badge: 'Gratis + Extras',
        },
        batteri: {
          title: 'Calculadora de Acampada Libre y Batería',
          description:
            'Calcula cuánto durarán la batería auxiliar y las placas solares en acampada libre según tu consumo.',
          badge: '100 % Gratis',
        },
        koket: {
          title: 'La Cocina Camper',
          description:
            'Recetas fáciles y ricas para horno Omnia, hornillo de gas y parrilla – con calculadora de raciones y lista de compra.',
          badge: 'Gratis + Extras',
        },
        hund: {
          title: 'Guía de Camping con Perro',
          description:
            'Todo sobre acampar con perro en Suecia y Europa – áreas de autocaravanas pet-friendly, playas para perros, lista de equipaje y consejos.',
          badge: '100 % Gratis',
        },
      },
    },
    pwa: {
      installPwa: 'Instalar PWA',
      installPwaTitle: 'Instalar Crazy Camper como app',
      installIos: 'Instalar en iOS',
      iosModalTitle: 'Instalar en iPhone / iPad',
      iosStep1: 'Pulsa el botón Compartir (cuadrado con flecha arriba) en Safari.',
      iosStep2: 'Desliza hacia abajo y pulsa Añadir a pantalla de inicio.',
      iosStep3: '¡Pulsa Añadir arriba a la derecha!',
      gotIt: '¡Entendido!',
      installApp: 'Instalar App',
      installAppTitle: 'Instalar app para el fin de semana',
      genericGuideTitle: 'Instalar como app',
      genericGuideBody:
        'Abre el menú del navegador (⋮ o …) y elige "Instalar aplicación" o "Añadir a la pantalla de inicio" para tener Crazy Camper siempre a mano.',
    },
    offline: {
      banner: 'Modo sin conexión — ¡Favoritos guardados y destinos en caché listos!',
    },
    legal: {
      privacyTitle: 'Política de privacidad',
      termsTitle: 'Términos de uso',
      subtitle: 'Crazy Camper • Ruleta de destinos en Suecia',
      close: 'Cerrar',
      privacySections: [
        {
          heading: '1. Recopilación de datos',
          body: 'Crazy Camper protege tu privacidad. La app solo utiliza la ubicación GPS de tu dispositivo (si lo permites) o tu ciudad elegida para calcular distancias y tiempos de ruta en tiempo real.',
        },
        {
          heading: '2. Almacenamiento local (localStorage)',
          body: 'Tus destinos favoritos y tu idioma se guardan localmente en tu navegador. No almacenamos datos personales en servidores externos.',
        },
        {
          heading: '3. Enlaces externos y datos meteorológicos',
          body: 'La previsión del tiempo se obtiene de forma anónima desde Open-Meteo usando las coordenadas del destino. Los enlaces a Campsite Swe y otras apps se abren en una nueva pestaña.',
        },
      ],
      termsSections: [
        {
          heading: '1. Condiciones generales',
          body: 'Al usar Crazy Camper aceptas estos términos. El servicio se ofrece tal cual para inspirar viajes en autocaravana y caravana por Suecia.',
        },
        {
          heading: '2. Limitación de responsabilidad',
          body: 'Las distancias, tiempos, previsiones y referencias de áreas son estimaciones. Comprueba siempre la normativa local, la señalización y la disponibilidad in situ.',
        },
        {
          heading: '3. Propiedad intelectual',
          body: 'Todos los textos, elementos de diseño y funciones pertenecen a Crazy Camper y no pueden copiarse ni reutilizarse comercialmente sin permiso.',
        },
      ],
    },
    footer: {
      tagline: 'Crazy Camper • Creado para grandes fines de semana en autocaravana, caravana y camper 🚐✨',
      integratedBefore: 'Integrado con',
      integratedAfter: 'para áreas de autocaravanas en toda Suecia.',
      privacy: 'Privacidad',
      terms: 'Términos de uso',
    },
    coffee: {
      button: '☕ Invítanos a un café de camping',
      modalTitle: '☕ Invítanos a un café de camping',
      modalBody:
        'Esta herramienta es 100 % gratuita y libre de publicidad. Si la aplicación te ayudó en tu viaje, ¡te invitamos a apoyarnos con un café para que podamos crear aún más aplicaciones de camping!',
      ctaButton: '☕ Hacer una contribución voluntaria (Tarjeta / Apple Pay / Google Pay)',
      close: 'Cerrar',
    },
    geo: {
      approxMin: (min) => `aprox. ${min} min`,
      approxHours: (hours) => `aprox. ${hours} h`,
      approxHoursMin: (hours, min) => `aprox. ${hours} h ${min} min`,
    },
  },
};
