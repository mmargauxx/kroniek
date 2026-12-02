export const site = {
  brand: {
    name: 'De Kroniek',
    tagline: 'Restaurant, zondagsbrunch & keramiek in Deinze',
    reserveUrl: 'https://book.restomanager.net/reservations/68d140af576d10cd47ff2af0',
    menuPdfUrl:
      'https://www.kroniekdeinze.be/wp-content/uploads/2026/09/September-2026-2-Hersteld.pdf',
    shopUrl: 'https://www.kroniekdeinze.be/shop/',
    kerstTakeawayUrl:
      'https://www.kroniekdeinze.be/product-categorie/takeaway-kerst-2026/',
  },

  nav: [
    { label: 'Over ons', href: '#over-ons' },
    { label: 'Anne kookt', href: '#anne-kookt' },
    { label: 'Brunch', href: '#brunch' },
    { label: 'Keramiek', href: '#keramiek' },
    { label: 'Uw feest', href: '#uw-feest' },
    { label: 'Contact', href: '#contact' },
  ],

  notice: {
    active: true,
    text: 'Verlof van 25 december t.e.m. 2 januari',
    ctaLabel: 'Kerst takeaway',
    ctaHref:
      'https://www.kroniekdeinze.be/product-categorie/takeaway-kerst-2026/',
  },

  hero: {
    headline: 'Deel je verhaal en je bord in Deinze',
    lead: 'Een gezellig huiskamerrestaurant in een jaren 30-villa waar Anne kookt op het ritme van het seizoen, geserveerd op handgemaakt keramiek.',
    primaryCta: 'Reserveer een tafel',
    secondaryCta: 'Bekijk de kaart',
    facts: [
      { label: 'Keuken', value: 'Di, do & vr lunch · di t.e.m. vr diner' },
      { label: 'Brunch', value: 'Elke eerste zondag van de maand' },
      { label: 'Adres', value: 'Oudenaardsesteenweg 131, Deinze' },
    ],
  },

  overOns: {
    title: 'Een huis vol verhalen, kunst en goed eten',
    paragraphs: [
      'Wij zijn Anne en Karsten. Na twaalf jaar samen praatcafé De Saga in Deinze uit te baten, begonnen we in 2019 aan ons Kroniek-avontuur in deze karaktervolle jaren 30-villa. Onze achtergrond in het kunstonderwijs leeft hier volop verder: schilderijen aan de muur, eigen handgemaakt servies op tafel en een warme sfeer waarin je meteen thuis bent.',
      'In De Kroniek stil je zowel je honger als je goesting. We kiezen bewust voor een kleine kaart die meebeweegt met het seizoen, aangevuld met een dagverse lunch to share op dinsdag, donderdag en vrijdag. Een plek om bourgondisch te genieten van ’t goede leven — met spijs, drank, verhalen en borden om te delen.',
    ],
    highlights: [
      {
        title: 'Kleine seizoenskaart',
        text: 'Verse bereidingen op het ritme van het jaar, naast een wekelijks wisselende lunch to share.',
      },
      {
        title: 'Kunst & eigen keramiek',
        text: 'Elk bord en elke kom vertelt mee het verhaal van ons huis en Anne’s atelier.',
      },
      {
        title: 'Huiskamer & terras',
        text: 'Binnen bij kaarslicht of buiten onder ons grote overdekte terras in Deinze.',
      },
    ],
  },

  menus: {
    title: 'Anne kookt',
    intro:
      'We werken met een kleine, seizoensgebonden kaart die regelmatig wisselt. Hieronder ontdek je onze drie formules aan de hand van recente voorbeeldmenu’s.',
    groupNote:
      'Vanaf 8 personen bieden wij enkel Anne’s Keuzemenu of het Sharing Menu aan.',
    tabs: [
      {
        id: 'lunch',
        label: 'Lunch – to share',
        subtitle: 'Dinsdag, donderdag & vrijdag',
        period: 'Voorbeeldweek · 1 dec. – 4 dec.',
        price: '€ 35 p.p.',
        intro:
          'Een dagverse viergangenlunch in het midden van de tafel om samen van te proeven.',
        courses: [
          ['Thaise kippensoep – soja – rode curry'],
          ['Tataki tonijn – zalm – gember – soja – sesam – wakame'],
          ['Bavette gegrild – verse frietjes – slaatje – dragonboter'],
          ['Crème brûlée'],
        ],
      },
      {
        id: 'keuzemenu',
        label: 'Anne’s Keuzemenu',
        subtitle: 'Voorbeeldmenu',
        period:
          'Kies per persoon 1 gerechtje om te delen, hoofdgerecht en dessert',
        price: '€ 66 p.p.',
        intro:
          'Stel per persoon je eigen driegangenmenu samen, te beginnen met gedeelde voorgerechtjes aan tafel.',
        courses: [
          [
            'Mosselen in de oven – look-roomsaus – Noilly Prat',
            'Carpaccio Holstein – parmezaan – truffelmayonaise – pijnboompitten',
            'Focaccia – tomaat – burrata – pesto – basilicummayonaise',
            'Traag gegaard buikspek – bloemkool – pickles – bearnaise',
            'Gepekelde zalm – rode biet – mierikswortel – zure room – dille',
          ],
          [
            'Thaise soep – kokos – paksoi – soja – edamame – puntpaprika – lente-ui',
            'Ierse ribeye – verse frietjes – slaatje – sausje naar keuze (supplement € 7)',
            'Vol-au-vent – videe – handgesneden frietjes – slaatje',
            'Gamba’s à la plancha – limoenrijst – slaatje',
          ],
          ['Dessert naar keuze'],
        ],
      },
      {
        id: 'sharing',
        label: 'Sharing Menu',
        subtitle: 'Voorbeeldmenu',
        period: 'Vijf gerechtjes doorheen de tafel om samen te delen',
        price: '€ 55 p.p.',
        intro:
          'Vijf seizoensgerechtjes doorheen de tafel om rustig met z’n allen te delen.',
        courses: [
          [
            'Coquille – kruidenolie – zure room – oesterblad – sesamzout – sojacrumble',
          ],
          ['Mosselen – chorizo – look – witte wijn – paprika'],
          ['Toast champignon – gepocheerd ei – lardo – brioche – hollandaise'],
          [
            'Stoofpotje van hert – peperkoek – knolselder – aardpeer – shiitake',
          ],
          ['Appelcrumble – vanille-ijs – sabayon'],
        ],
      },
    ],
  },

  brunch: {
    title: 'Zondagsbrunch',
    cadence: 'Elke eerste zondag van de maand',
    price: '€ 36 p.p.',
    intro:
      'Spijs, drank en gezelschap op zondag. Eén keer per maand zetten we onze deuren wijd open voor een uitgebreide brunch in drie stappen.',
    stages: [
      {
        step: '01',
        title: 'Ontbijttafel',
        text: 'Croissant, boerenbrood, Griekse yoghurt met huisgemaakte granola, coulis en rode vruchten, twee soorten kaas en twee soorten gedroogde ham.',
      },
      {
        step: '02',
        title: 'Twee hartige gerechtjes',
        text: 'Daarna zetten we twee warme, hartige seizoensgerechtjes op tafel om samen van te proeven.',
      },
      {
        step: '03',
        title: 'Zoete afsluiter & drank',
        text: 'We sluiten af met een huisgemaakt dessertje. Eén vers fruitsap en één koffie zijn inbegrepen in de prijs.',
      },
    ],
    privateNote:
      'Vanaf 35 personen kan je bij ons ook terecht voor een privébrunch.',
    cancellationNote:
      'Indien er minder personen aanwezig zijn dan gereserveerd zonder verwittigen (24u op voorhand), wordt € 30 per afwezig persoon aangerekend.',
  },

  keramiek: {
    title: 'Handgemaakt keramiek & kunst',
    quote:
      'Elke maandag kruip ik in mijn keramiekatelier. Met mijn handen in de klei, verstand op nul en gaan. Oprecht gelukkig word ik ervan.',
    quoteAuthor: 'Anne',
    description:
      'De plek voor handgemaakt keramiek: van gepersonaliseerde stukken voor speciale gebeurtenissen tot servies voor kleine gelukjes elke dag. Je ontdekt Anne’s werk op tafel in het restaurant en in onze creatieve shop.',
    offerings: [
      'Gepersonaliseerd keramiek',
      'Servies voor dagelijks gebruik',
      'Keramiek Zondag',
      'Totaalconcept doopsuiker',
    ],
    ctaLabel: 'Ontdek de creatieve shop',
    ctaHref: 'https://www.kroniekdeinze.be/shop/',
  },

  feest: {
    title: 'Uw feest of groepsdiner',
    text: 'Iets te vieren met familie, vrienden of collega’s? In onze gezellige eetzaal of onder het grote overdekte buitenterras ontvangen we graag groepen. Vanaf 8 personen serveren we Anne’s Keuzemenu of het Sharing Menu; vanaf 35 personen openen we onze deuren voor een privébrunch of feest op maat.',
    holidayNotice: 'Verlof van 25 december t.e.m. 2 januari.',
    contactNote:
      'Mail of bel ons met je voorkeursdatum en gezelschap, dan bekijken we samen de mogelijkheden.',
  },

  contact: {
    title: 'Kom langs of reserveer',
    addressLine1: 'Oudenaardsesteenweg 131',
    addressLine2: '9800 Deinze',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Oudenaardsesteenweg+131+9800+Deinze',
    phoneDisplay: '09 430 65 06',
    phoneHref: 'tel:+3294306506',
    email: 'info@kroniekdeinze.be',
    emailHref: 'mailto:info@kroniekdeinze.be',
    hours: [
      { day: 'Maandag', time: 'Gesloten' },
      { day: 'Dinsdag', time: '12u00 – 14u00 · 18u00 – 21u30' },
      { day: 'Woensdag', time: '18u00 – 21u30' },
      { day: 'Donderdag', time: '12u00 – 14u00 · 18u00 – 21u30' },
      { day: 'Vrijdag', time: '12u00 – 14u00 · 18u00 – 21u30' },
      { day: 'Zaterdag', time: 'Gesloten' },
      { day: 'Zondag', time: 'Zondagsbrunch (1e zondag van de maand)' },
    ],
    socials: [
      { label: 'Instagram', href: 'https://www.instagram.com/kroniekdeinze/' },
      { label: 'Facebook', href: 'https://www.facebook.com/kroniekdeinze/' },
    ],
    photoCredits: 'Foto’s door Studio Germaine, Louis Bruyneel & Bretel',
  },

  images: {
    hero: {
      src: './images/hero-1400.webp',
      srcSet:
        './images/hero-600.webp 600w, ./images/hero-900.webp 900w, ./images/hero-1400.webp 1400w, ./images/hero-2000.webp 2000w',
      width: 1400,
      height: 933,
      alt: 'Gedekte houten restauranttafel met brandende kaarsen, veldbloemen in aardewerken vazen, wijnglazen en gedeelde gerechten op keramieken borden',
      objectPosition: 'center 55%',
    },
    overOnsInterieur: {
      src: './images/overOnsInterieur-1400.webp',
      srcSet:
        './images/overOnsInterieur-600.webp 600w, ./images/overOnsInterieur-900.webp 900w, ./images/overOnsInterieur-1400.webp 1400w, ./images/overOnsInterieur-2000.webp 2000w',
      width: 1400,
      height: 1120,
      alt: 'Lange houten restauranttafel voor petrolgroene lambrisering en handgeschreven krijtbord, gedekt met borden, glazen en kaarsen',
      objectPosition: 'center 50%',
    },
    overOnsDetail: {
      src: './images/overOnsDetail-1400.webp',
      srcSet:
        './images/overOnsDetail-600.webp 600w, ./images/overOnsDetail-900.webp 900w, ./images/overOnsDetail-1400.webp 1400w',
      width: 1400,
      height: 2098,
      alt: 'Kom met vongole en verse kruiden op een houten tafel naast een brandende kaars, wijnglazen en veldbloemen',
      objectPosition: 'center 60%',
    },
    anneKooktHoofd: {
      src: './images/anneKooktHoofd-1400.webp',
      srcSet:
        './images/anneKooktHoofd-600.webp 600w, ./images/anneKooktHoofd-900.webp 900w, ./images/anneKooktHoofd-1400.webp 1400w, ./images/anneKooktHoofd-2000.webp 2000w',
      width: 1400,
      height: 933,
      alt: "Aangesneden côte à l'os op een keramieken bord met frietjes, salade en jus die over het vlees wordt geschonken",
      objectPosition: 'center 55%',
    },
    anneKooktDetail: {
      src: './images/anneKooktDetail-1400.webp',
      srcSet:
        './images/anneKooktDetail-600.webp 600w, ./images/anneKooktDetail-900.webp 900w, ./images/anneKooktDetail-1400.webp 1400w, ./images/anneKooktDetail-2000.webp 2000w',
      width: 1400,
      height: 1750,
      alt: 'Rundstartaar met kwartelei, krokante aardappel en bloemkool op een oudroze keramieken bord bij kaarslicht',
      objectPosition: 'center 50%',
    },
    brunch: {
      src: './images/brunch-1400.webp',
      srcSet:
        './images/brunch-600.webp 600w, ./images/brunch-900.webp 900w, ./images/brunch-1400.webp 1400w, ./images/brunch-2000.webp 2000w',
      width: 1400,
      height: 934,
      alt: 'Burrata met gekleurde tomaatjes en verse kruiden in een keramieken kom naast reepjes geroosterde focaccia',
      objectPosition: 'center 50%',
    },
    keramiekAtelier: {
      src: './images/keramiekAtelier-900.webp',
      srcSet:
        './images/keramiekAtelier-600.webp 600w, ./images/keramiekAtelier-900.webp 900w',
      width: 900,
      height: 1349,
      alt: 'Anne in haar zonovergoten keramiekatelier met een handgemaakt kopje en een houten rek vol servies',
      objectPosition: 'center 35%',
    },
    keramiekStilleven: {
      src: './images/keramiekStilleven-900.webp',
      srcSet:
        './images/keramiekStilleven-600.webp 600w, ./images/keramiekStilleven-900.webp 900w',
      width: 900,
      height: 1349,
      alt: 'Handgemaakte keramieken vaas met bloeiende takjes, gespikkelde beker, kommen en duimpotjes op hout',
      objectPosition: 'center 65%',
    },
    terras: {
      src: './images/terras-900.webp',
      srcSet: './images/terras-600.webp 600w, ./images/terras-900.webp 900w',
      width: 900,
      height: 1346,
      alt: 'Lange gedekte marmeren tafel met rotan bistrostoelen en keramieken servies onder het overdekte buitenterras',
      objectPosition: 'center 55%',
    },
  },
};
