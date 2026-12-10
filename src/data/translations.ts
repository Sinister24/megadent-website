import { Language } from '../types';

export const LANG_META: Record<Language, { flag: string; code: string; name: string }> = {
  sq: { flag: '🇦🇱', code: 'SQ', name: 'Shqip' },
  en: { flag: '🇬🇧', code: 'EN', name: 'English' },
  de: { flag: '🇩🇪', code: 'DE', name: 'Deutsch' },
  it: { flag: '🇮🇹', code: 'IT', name: 'Italiano' },
  es: { flag: '🇪🇸', code: 'ES', name: 'Español' },
};

export interface Translations {
  nav: {
    services: string;
    implants: string;
    results: string;
    videos: string;
    team: string;
    tourism: string;
    contact: string;
    book: string;
  };
  hero: {
    tagline: string;
    leadRole: string;
    titleStart: string;
    titleHighlight: string;
    titleEnd: string;
    desc: string;
    cta: string;
    cta2: string;
    stat1: string;
    stat2: string;
    stat3: string;
    partnerBadge: string;
  };
  services: {
    badge: string;
    title: string;
    subtitle: string;
    more: string;
  };
  megagen: {
    badge: string;
    title: string;
    desc: string;
    f1Title: string;
    f1Desc: string;
    f2Title: string;
    f2Desc: string;
    f3Title: string;
    f3Desc: string;
    f4Title: string;
    f4Desc: string;
    liveCaption: string;
  };
  timeline: {
    badge: string;
    title: string;
    subtitle: string;
    phases: { phase: string; title: string; desc: string }[];
  };
  ba: {
    badge: string;
    title: string;
    subtitle: string;
    before: string;
    after: string;
    dragHint: string;
  };
  videos: {
    badge: string;
    title: string;
    subtitle: string;
    tapSound: string;
    watchFull: string;
  };
  gallery: {
    badge: string;
    title: string;
    subtitle: string;
  };
  team: {
    badge: string;
    title: string;
    subtitle: string;
  };
  tourism: {
    badge: string;
    title: string;
    subtitle: string;
    bannerTitle: string;
    bannerDesc: string;
    cards: { title: string; desc: string }[];
  };
  reviews: {
    badge: string;
    title: string;
    subtitle: string;
    cta: string;
  };
  contact: {
    badge: string;
    title: string;
    subtitle: string;
    address: string;
    hours: string;
    monFri: string;
    sat: string;
    sun: string;
    closed: string;
    formTitle: string;
    fname: string;
    fnamePlaceholder: string;
    lname: string;
    lnamePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    phone: string;
    phonePlaceholder: string;
    serviceLabel: string;
    serviceDefault: string;
    serviceOptions: { value: string; label: string }[];
    message: string;
    messagePlaceholder: string;
    submit: string;
    sending: string;
    sent: string;
    toastMsg: string;
    errorMsg: string;
  };
  footer: {
    desc: string;
    services: string;
    s1: string;
    s2: string;
    s3: string;
    s4: string;
    s5: string;
    clinic: string;
    c1: string;
    c2: string;
    c3: string;
    c4: string;
    contactTitle: string;
    rights: string;
    made: string;
  };
  cookies: {
    title: string;
    desc: string;
    acceptAll: string;
    essentialOnly: string;
    settings: string;
    mapTitle: string;
    mapDesc: string;
    loadMap: string;
    openMaps: string;
  };
}

export const translations: Record<Language, Translations> = {
  sq: {
    nav: {
      services: 'Shërbimet',
      implants: 'Implante',
      results: 'Para & Pas',
      videos: 'Video',
      team: 'Ekipi',
      tourism: 'Turizëm',
      contact: 'Kontakt',
      book: 'Rezervo',
    },
    hero: {
      tagline: 'BE CONFIDENT',
      leadRole: 'Drejtues Klinik · Implantologji & Kirurgji',
      titleStart: 'Buzëqeshja Juaj e ',
      titleHighlight: 'Përsosur',
      titleEnd: '',
      desc: 'Klinika Dentare Megadent në Tiranë — teknologji e avancuar, ekip i specializuar dhe kujdes premium për çdo trajtim dentar.',
      cta: 'Rezervo Konsultën',
      cta2: 'Shërbimet Tona',
      stat1: 'Vite Eksperiencë',
      stat2: 'Pacientë',
      stat3: 'Specialistë',
      partnerBadge: 'MegaGen Partner',
    },
    services: {
      badge: 'Shërbimet Tona',
      title: 'Trajtime Dentare Gjithëpërfshirëse',
      subtitle: 'Nga trajtimet parandaluese deri te kirurgjia komplekse — ofrojmë çdo shërbim dentar me teknologjinë më të re.',
      more: 'Më shumë',
    },
    megagen: {
      badge: 'Teknologji Premium',
      title: 'Implante Megagen',
      desc: 'Përdorim implante Megagen — një nga markat lidere botërore në implantologji, me teknologji të avancuar për integrim optimal me kockën dhe rezultate afatgjata.',
      f1Title: 'Sipërfaqja XPEED®',
      f1Desc: 'Trajtim hidro-termal me jone kalciumi që përshpejton ndjeshëm osteointegrimin dhe formimin e kockës së re.',
      f2Title: 'KnifeThread® & AnyRidge',
      f2Desc: 'Dizajn unik i filetës që siguron stabilitet të lartë primar edhe në kockë të butë, duke shmangur nevojën për grafte kockore.',
      f3Title: 'Ngarkesë e Menjëhershme',
      f3Desc: 'Mundëson vendosjen e dhëmbëve provizorë brenda ditës, duke reduktuar kohën e trajtimit dhe vizitat.',
      f4Title: 'Garanci Ndërkombëtare',
      f4Desc: 'Çdo implant shoqërohet me garanci ndërkombëtare dhe certifikatë autenticiteti Megagen.',
      liveCaption: 'Kirurgji precize me protokolle sterile të certifikuara',
    },
    timeline: {
      badge: 'Procesi i Implantit',
      title: 'Faza e Shërimit pas Implantit',
      subtitle: 'Nga konsulta e parë deri te buzëqeshja përfundimtare — ja si zhvillohet procesi hap pas hapi.',
      phases: [
        { phase: 'Dita 1', title: 'Konsulta & Vendosja e Implantit', desc: 'Pas vlerësimit me skanim 3D CBCT, implanti vendoset në kockën e nofullës me saktësi kirurgjikale. Mund të vendoset një protezë e përkohshme brenda ditës.' },
        { phase: 'Java 1 – 2', title: 'Shërimi i Indeve të Buta', desc: 'Mishrat fillojnë të shërohen rreth implantit. Ënjtja dhe sikleti i lehtë janë normale dhe zbuten brenda disa ditëve.' },
        { phase: 'Muaji 1 – 3', title: 'Osteointegrimi', desc: 'Kocka fillon të bashkohet me sipërfaqen e implantit prej titani, duke krijuar një themel të fortë biologjik. Kjo fazë është kyçe për suksesin afatgjatë.' },
        { phase: 'Muaji 3 – 6', title: 'Maturimi i Kockës', desc: 'Kocka e pjekur lamelare zëvendëson kockën e re, duke forcuar bashkimin implant-kockë. Nofulla e sipërme zakonisht kërkon 4–6 muaj.' },
        { phase: 'Faza Finale', title: 'Kurora Përfundimtare', desc: 'Pas konfirmimit të osteointegrimit, vendoset abutmenti dhe kurora përfundimtare e porcelanit ose zirkonit — buzëqeshja juaj e re është gati!' },
      ],
    },
    ba: {
      badge: 'Transformime Reale',
      title: 'Para & Pas',
      subtitle: 'Zvarritni shiritin majtas ose djathtas për të parë rezultatet reale te pacientët tanë në Megadent.',
      before: 'Para',
      after: 'Pas',
      dragHint: 'Zvarrit për të krahasuar',
    },
    videos: {
      badge: 'Histori Pacientësh & Klinika',
      title: 'Në Veprim te Megadent',
      subtitle: 'Shikoni eksperienca reale të pacientëve ndërkombëtarë, konsultat dhe transformimet me Invisalign, All-on-6 e ortodonci.',
      tapSound: 'Kliko për zë',
      watchFull: 'Shiko të plotë',
    },
    gallery: {
      badge: 'Atmosfera e Klinikës',
      title: 'Kujdes i Avancuar, Buzëqeshje Reale',
      subtitle: 'Një vështrim brenda ambienteve tona moderne në Tiranë — nga salla e kirurgjisë deri te gëzimi i pacientëve.',
    },
    team: {
      badge: 'Ekipi Ynë',
      title: 'Specialistët e Skuadrës Megadent',
      subtitle: 'Profesionistë të përkushtuar me vite eksperiencë, të gatshëm t\'ju ofrojnë kujdesin më të mirë dentar.',
    },
    tourism: {
      badge: 'Turizëm Dentar',
      title: 'Buzëqeshja Juaj, Pushimi Juaj',
      subtitle: 'Kombinoni trajtimet dentare me cilësi europiane me një udhëtim të paharrueshëm në Tiranë. Ne kujdesemi për gjithçka.',
      bannerTitle: 'Buzëqeshje Brenda Ditës në Tiranë',
      bannerDesc: 'Pacientë nga Italia, Gjermania, Britania dhe mbarë bota zgjedhin Megadent për mikpritjen, saktësinë dhe rezultatet e garantuara.',
      cards: [
        { title: 'Transfer Aeroporti', desc: 'Ju presim në Aeroportin Ndërkombëtar të Tiranës me transfer privat direkt në akomodimin tuaj.' },
        { title: 'Akomodim Airbnb', desc: 'Organizojmë qëndrimin tuaj në apartamente moderne Airbnb pranë klinikës, për t\'u ndier si në shtëpinë tuaj.' },
        { title: 'Plan Parandalues', desc: 'Vlerësim i plotë dentar pas mbërritjes: skanim 3D, panoramikë, pastrim profesional dhe plan individual trajtimi.' },
        { title: 'Mbështetje Shumëgjuhëshe', desc: 'Stafi ynë flet shqip, anglisht, italisht, gjermanisht dhe spanjisht — komunikimi nuk është kurrë problem.' },
        { title: 'Kursime deri në 70%', desc: 'Merrni trajtimin e njëjtë me cilësi premium, por me çmime deri në 70% më të ulëta se në Europën Perëndimore.' },
        { title: 'Garanci Ndërkombëtare', desc: 'Çdo punim shoqërohet me garanci të shkruar ndërkombëtare që mbron investimin tuaj kudo në botë.' },
      ],
    },
    reviews: {
      badge: 'Vlerësime',
      title: 'Çfarë Thonë Pacientët',
      subtitle: 'Vlerësimet tona në Google Maps — pacientë të kënaqur nga Shqipëria dhe mbarë bota.',
      cta: 'Shiko të Gjitha në Google',
    },
    contact: {
      badge: 'Na Kontaktoni',
      title: 'Rezervoni Konsultën Tuaj',
      subtitle: 'Na shkruani ose na telefononi — jemi këtu për t\'ju ndihmuar të merrni buzëqeshjen që meritoni.',
      address: 'Adresa',
      hours: 'Orari i Punës',
      monFri: 'E Hënë – E Premte',
      sat: 'E Shtunë',
      sun: 'E Dielë',
      closed: 'Mbyllur',
      formTitle: 'Dërgoni Mesazh',
      fname: 'Emri',
      fnamePlaceholder: 'Emri juaj',
      lname: 'Mbiemri',
      lnamePlaceholder: 'Mbiemri juaj',
      email: 'Email',
      emailPlaceholder: 'email@shembull.com',
      phone: 'Telefon',
      phonePlaceholder: '+355 68...',
      serviceLabel: 'Shërbimi i Dëshiruar',
      serviceDefault: 'Zgjidh shërbimin...',
      serviceOptions: [
        { value: 'implante', label: 'Implante Dentare' },
        { value: 'all-on-4-6', label: 'All-on-4 / All-on-6' },
        { value: 'veneers', label: 'Faseta E-Max / Kompoziti' },
        { value: 'zirkon', label: 'Kurora Zirkoni' },
        { value: 'kirurgji', label: 'Kirurgji Orale' },
        { value: 'ortodonci', label: 'Ortodonci / Invisalign' },
        { value: 'zbardhi', label: 'Zbardhim Dhëmbësh' },
        { value: 'turizem', label: 'Turizëm Dentar' },
        { value: 'tjeter', label: 'Tjetër' },
      ],
      message: 'Mesazhi',
      messagePlaceholder: 'Përshkruani nevojën tuaj dentare...',
      submit: 'Dërgo Mesazhin',
      sending: 'Duke dërguar...',
      sent: 'Mesazhi u dërgua!',
      toastMsg: 'Faleminderit! Mesazhi juaj u dërgua me sukses te klinika jonë. Do t\'ju kontaktojmë së shpejti.',
      errorMsg: 'Nuk u dërgua dot tani. Ju lutemi provoni përsëri ose na shkruani në WhatsApp / Email.',
    },
    footer: {
      desc: 'Klinika Dentare Megadent — destinacioni juaj i besueshëm për kujdes dentar premium në Tiranë, Shqipëri. BE CONFIDENT.',
      services: 'Shërbimet',
      s1: 'Implante Dentare',
      s2: 'All-on-4 / All-on-6',
      s3: 'Faseta E-Max',
      s4: 'Kirurgji Orale',
      s5: 'Zbardhim',
      clinic: 'Klinika',
      c1: 'Ekipi Ynë',
      c2: 'Teknologjia',
      c3: 'Turizëm Dentar',
      c4: 'Vlerësime',
      contactTitle: 'Kontakt',
      rights: 'Të gjitha të drejtat e rezervuara.',
      made: 'Dizajnuar me kujdes në Tiranë',
    },
    cookies: {
      title: 'Preferencat e Cookies',
      desc: 'Përdorim cookies funksionale për gjuhën e zgjedhur dhe shërbime të palëve të treta (Google Maps) për hartën e klinikës.',
      acceptAll: 'Prano të Gjitha',
      essentialOnly: 'Vetëm Esenciale',
      settings: 'Cookies',
      mapTitle: 'Harta Google Maps',
      mapDesc: 'Shfaqja e hartës interaktive ngarkon përmbajtje nga Google Maps.',
      loadMap: 'Ngarko Hartën',
      openMaps: 'Hap në Google Maps',
    },
  },
  en: {
    nav: {
      services: 'Services',
      implants: 'Implants',
      results: 'Before & After',
      videos: 'Videos',
      team: 'Team',
      tourism: 'Tourism',
      contact: 'Contact',
      book: 'Book',
    },
    hero: {
      tagline: 'BE CONFIDENT',
      leadRole: 'Lead Clinician · Implantology & Surgery',
      titleStart: 'Your ',
      titleHighlight: 'Perfect',
      titleEnd: ' Smile',
      desc: 'Megadent Dental Clinic in Tirana — advanced technology, specialized team, and premium care for every dental treatment.',
      cta: 'Book Consultation',
      cta2: 'Our Services',
      stat1: 'Years Experience',
      stat2: 'Patients',
      stat3: 'Specialists',
      partnerBadge: 'MegaGen Partner',
    },
    services: {
      badge: 'Our Services',
      title: 'Comprehensive Dental Treatments',
      subtitle: 'From preventive care to complex surgery — we offer every dental service with the latest technology.',
      more: 'Learn more',
    },
    megagen: {
      badge: 'Premium Technology',
      title: 'Megagen Implants',
      desc: 'We use Megagen implants — one of the world\'s leading implant brands, with advanced technology for optimal bone integration and long-term results.',
      f1Title: 'XPEED® Surface',
      f1Desc: 'Hydro-thermal treatment with calcium ions that significantly accelerates osseointegration and new bone formation.',
      f2Title: 'KnifeThread® & AnyRidge',
      f2Desc: 'Unique thread design ensuring high primary stability even in soft bone, avoiding the need for bone grafts.',
      f3Title: 'Immediate Loading',
      f3Desc: 'Enables placement of provisional teeth within the same day, reducing treatment time and visits.',
      f4Title: 'International Warranty',
      f4Desc: 'Every implant comes with an international warranty and Megagen authenticity certificate.',
      liveCaption: 'Precision surgery with certified sterile protocols',
    },
    timeline: {
      badge: 'Implant Process',
      title: 'Healing Phases After Implant',
      subtitle: 'From your first consultation to your final smile — here is how the process unfolds step by step.',
      phases: [
        { phase: 'Day 1', title: 'Consultation & Implant Placement', desc: 'After evaluation with 3D CBCT scan, the implant is placed in the jawbone with surgical precision. A temporary prosthesis can be placed the same day.' },
        { phase: 'Week 1 – 2', title: 'Soft Tissue Healing', desc: 'The gums begin to heal around the implant. Mild swelling and discomfort are normal and subside within a few days.' },
        { phase: 'Month 1 – 3', title: 'Osseointegration', desc: 'The bone begins to fuse with the titanium implant surface, creating a strong biological foundation. This phase is key to long-term success.' },
        { phase: 'Month 3 – 6', title: 'Bone Maturation', desc: 'Mature lamellar bone replaces new bone, strengthening the implant-bone bond. The upper jaw typically requires 4–6 months.' },
        { phase: 'Final Phase', title: 'Final Crown', desc: 'After confirming osseointegration, the abutment and final porcelain or zirconia crown are placed — your new smile is ready!' },
      ],
    },
    ba: {
      badge: 'Real Transformations',
      title: 'Before & After',
      subtitle: 'Drag the handle left or right to compare real smile transformations crafted at Megadent.',
      before: 'Before',
      after: 'After',
      dragHint: 'Drag to compare',
    },
    videos: {
      badge: 'Patient Stories & Clinic',
      title: 'Inside Megadent',
      subtitle: 'Watch real international patient journeys, consultations, All-on-6 restorations, braces, and Invisalign stories.',
      tapSound: 'Tap for sound',
      watchFull: 'Watch full',
    },
    gallery: {
      badge: 'Clinic Atmosphere',
      title: 'Advanced Care, Genuine Smiles',
      subtitle: 'A glimpse inside our modern Tirana clinic — from our surgical suite to joyful final mirror moments.',
    },
    team: {
      badge: 'Our Team',
      title: 'The Megadent Team Specialists',
      subtitle: 'Dedicated professionals with years of experience, ready to provide you with the finest dental care.',
    },
    tourism: {
      badge: 'Dental Tourism',
      title: 'Your Smile, Your Vacation',
      subtitle: 'Combine European-quality dental treatment with an unforgettable trip to Tirana. We take care of everything.',
      bannerTitle: 'One Day Smile in Tirana',
      bannerDesc: 'Patients from Italy, Germany, the UK, and worldwide choose Megadent for warm hospitality, surgical precision, and lasting results.',
      cards: [
        { title: 'Airport Transfer', desc: 'We welcome you at Tirana International Airport with a private transfer directly to your accommodation.' },
        { title: 'Airbnb Accommodation', desc: 'We arrange your stay in modern Airbnb apartments near the clinic, as comfortable as your own home.' },
        { title: 'Preventive Plan', desc: 'Complete dental assessment upon arrival: 3D scan, panoramic X-ray, professional cleaning, and individual treatment plan.' },
        { title: 'Multilingual Support', desc: 'Our staff speaks Albanian, English, Italian, German, and Spanish — communication is never a problem.' },
        { title: 'Savings up to 70%', desc: 'Get the same premium quality treatment at prices up to 70% lower than in Western Europe.' },
        { title: 'International Warranty', desc: 'Every procedure comes with a written international warranty that protects your investment worldwide.' },
      ],
    },
    reviews: {
      badge: 'Reviews',
      title: 'What Patients Say',
      subtitle: 'Our Google Maps reviews — satisfied patients from Albania and around the world.',
      cta: 'See All on Google',
    },
    contact: {
      badge: 'Contact Us',
      title: 'Book Your Consultation',
      subtitle: 'Write to us or call — we are here to help you get the smile you deserve.',
      address: 'Address',
      hours: 'Working Hours',
      monFri: 'Monday – Friday',
      sat: 'Saturday',
      sun: 'Sunday',
      closed: 'Closed',
      formTitle: 'Send Message',
      fname: 'First Name',
      fnamePlaceholder: 'Your first name',
      lname: 'Last Name',
      lnamePlaceholder: 'Your last name',
      email: 'Email',
      emailPlaceholder: 'you@example.com',
      phone: 'Phone',
      phonePlaceholder: '+355 68...',
      serviceLabel: 'Desired Service',
      serviceDefault: 'Select a service...',
      serviceOptions: [
        { value: 'implante', label: 'Dental Implants' },
        { value: 'all-on-4-6', label: 'All-on-4 / All-on-6' },
        { value: 'veneers', label: 'E-Max / Composite Veneers' },
        { value: 'zirkon', label: 'Zirconia Crowns' },
        { value: 'kirurgji', label: 'Oral Surgery' },
        { value: 'ortodonci', label: 'Orthodontics / Invisalign' },
        { value: 'zbardhi', label: 'Teeth Whitening' },
        { value: 'turizem', label: 'Dental Tourism' },
        { value: 'tjeter', label: 'Other' },
      ],
      message: 'Message',
      messagePlaceholder: 'Describe your dental goals...',
      submit: 'Send Message',
      sending: 'Sending...',
      sent: 'Message sent!',
      toastMsg: 'Thank you! Your message has been sent directly to our clinic. We will reply shortly.',
      errorMsg: 'Could not send right now. Please try again or reach us via WhatsApp / Email.',
    },
    footer: {
      desc: 'Megadent Dental Clinic — your trusted destination for premium dental care in Tirana, Albania. BE CONFIDENT.',
      services: 'Services',
      s1: 'Dental Implants',
      s2: 'All-on-4 / All-on-6',
      s3: 'E-Max Veneers',
      s4: 'Oral Surgery',
      s5: 'Teeth Whitening',
      clinic: 'Clinic',
      c1: 'Our Team',
      c2: 'Technology',
      c3: 'Dental Tourism',
      c4: 'Reviews',
      contactTitle: 'Contact',
      rights: 'All rights reserved.',
      made: 'Designed with care in Tirana',
    },
    cookies: {
      title: 'Cookie Preferences',
      desc: 'We use functional cookies to remember your language and third-party embeds (Google Maps) for clinic directions.',
      acceptAll: 'Accept All',
      essentialOnly: 'Essential Only',
      settings: 'Cookies',
      mapTitle: 'Google Maps Embed',
      mapDesc: 'Displaying the interactive map loads content from Google Maps.',
      loadMap: 'Load Map',
      openMaps: 'Open in Google Maps',
    },
  },
  de: {
    nav: {
      services: 'Leistungen',
      implants: 'Implantate',
      results: 'Vorher & Nachher',
      videos: 'Videos',
      team: 'Team',
      tourism: 'Zahntourismus',
      contact: 'Kontakt',
      book: 'Buchen',
    },
    hero: {
      tagline: 'BE CONFIDENT',
      leadRole: 'Leitender Arzt · Implantologie & Chirurgie',
      titleStart: 'Ihr ',
      titleHighlight: 'Perfektes',
      titleEnd: ' Lächeln',
      desc: 'Megadent Zahnklinik in Tirana — fortschrittliche Technologie, spezialisiertes Team und erstklassige Versorgung für jede Zahnbehandlung.',
      cta: 'Beratung Buchen',
      cta2: 'Unsere Leistungen',
      stat1: 'Jahre Erfahrung',
      stat2: 'Patienten',
      stat3: 'Spezialisten',
      partnerBadge: 'MegaGen Partner',
    },
    services: {
      badge: 'Unsere Leistungen',
      title: 'Umfassende Zahnbehandlungen',
      subtitle: 'Von der Vorsorge bis zur komplexen Chirurgie — wir bieten jede zahnärztliche Leistung mit modernster Technologie.',
      more: 'Mehr erfahren',
    },
    megagen: {
      badge: 'Premium-Technologie',
      title: 'Megagen Implantate',
      desc: 'Wir verwenden Megagen-Implantate — eine der weltweit führenden Implantatmarken mit fortschrittlicher Technologie für optimale Knochenintegration.',
      f1Title: 'XPEED®-Oberfläche',
      f1Desc: 'Hydrothermale Behandlung mit Kalziumionen, die die Osseointegration und Knochenneubildung deutlich beschleunigt.',
      f2Title: 'KnifeThread® & AnyRidge',
      f2Desc: 'Einzigartiges Gewindedesign für hohe Primärstabilität auch in weichem Knochen, ohne Knochentransplantate.',
      f3Title: 'Sofortbelastung',
      f3Desc: 'Ermöglicht das Einsetzen provisorischer Zähne am selben Tag und reduziert Behandlungszeit und Besuche.',
      f4Title: 'Internationale Garantie',
      f4Desc: 'Jedes Implantat wird mit internationaler Garantie und Megagen-Echtheitszertifikat geliefert.',
      liveCaption: 'Präzisionschirurgie nach zertifizierten Sterilprotokollen',
    },
    timeline: {
      badge: 'Implantat-Prozess',
      title: 'Heilungsphasen nach dem Implantat',
      subtitle: 'Von der ersten Beratung bis zum endgültigen Lächeln — so verläuft der Prozess Schritt für Schritt.',
      phases: [
        { phase: 'Tag 1', title: 'Beratung & Implantateinbringung', desc: 'Nach einer 3D-CBCT-Untersuchung wird das Implantat präzise in den Kieferknochen eingesetzt. Am selben Tag kann eine provisorische Versorgung erfolgen.' },
        { phase: 'Woche 1 – 2', title: 'Weichteilheilung', desc: 'Das Zahnfleisch beginnt, sich um das Implantat zu schließen. Leichte Schwellungen und Beschwerden sind normal.' },
        { phase: 'Monat 1 – 3', title: 'Osseointegration', desc: 'Der Knochen beginnt mit der Titanoberfläche zu verschmelzen und schafft ein starkes biologisches Fundament.' },
        { phase: 'Monat 3 – 6', title: 'Knochenreifung', desc: 'Reifer Lamellenknochen ersetzt den neuen Knochen. Der Oberkiefer benötigt typischerweise 4–6 Monate.' },
        { phase: 'Endphase', title: 'Endgültige Krone', desc: 'Nach Bestätigung der Osseointegration werden Abutment und endgültige Porzellan- oder Zirkonkrone eingesetzt — Ihr neues Lächeln ist bereit!' },
      ],
    },
    ba: {
      badge: 'Echte Transformationen',
      title: 'Vorher & Nachher',
      subtitle: 'Ziehen Sie den Regler nach links oder rechts, um echte Ergebnisse unserer Patienten bei Megadent zu sehen.',
      before: 'Vorher',
      after: 'Nachher',
      dragHint: 'Ziehen zum Vergleichen',
    },
    videos: {
      badge: 'Patienten & Klinik',
      title: 'Einblicke in Megadent',
      subtitle: 'Erleben Sie echte Geschichten internationaler Patienten, Beratungen, All-on-6 und Invisalign-Behandlungen.',
      tapSound: 'Für Ton tippen',
      watchFull: 'Vollbild',
    },
    gallery: {
      badge: 'Klinik-Atmosphäre',
      title: 'Moderne Pflege, Echte Freude',
      subtitle: 'Ein Blick in unsere moderne Klinik in Tirana — vom OP-Saal bis zum ersten Spiegelblick.',
    },
    team: {
      badge: 'Unser Team',
      title: 'Die Megadent-Spezialisten',
      subtitle: 'Engagierte Fachleute mit langjähriger Erfahrung, bereit Ihnen die beste Zahnversorgung zu bieten.',
    },
    tourism: {
      badge: 'Zahntourismus',
      title: 'Ihr Lächeln, Ihr Urlaub',
      subtitle: 'Kombinieren Sie Zahnbehandlungen europäischer Qualität mit einer unvergesslichen Reise nach Tirana.',
      bannerTitle: 'One Day Smile in Tirana',
      bannerDesc: 'Patienten aus Deutschland, Österreich, der Schweiz und ganz Europa wählen Megadent für Herzlichkeit und Spitzenmedizin.',
      cards: [
        { title: 'Flughafentransfer', desc: 'Wir empfangen Sie am Flughafen Tirana mit einem privaten Transfer direkt zu Ihrer Unterkunft.' },
        { title: 'Airbnb-Unterkunft', desc: 'Wir organisieren Ihren Aufenthalt in modernen Airbnb-Apartments nahe der Klinik.' },
        { title: 'Vorsorgeprogramm', desc: 'Vollständige zahnärztliche Untersuchung bei Ankunft: 3D-Scan, Panorama, professionelle Reinigung und individueller Behandlungsplan.' },
        { title: 'Mehrsprachiger Support', desc: 'Unser Team spricht Albanisch, Englisch, Italienisch, Deutsch und Spanisch.' },
        { title: 'Einsparungen bis zu 70%', desc: 'Erhalten Sie die gleiche Premium-Qualität zu Preisen, die bis zu 70% unter westeuropäischem Niveau liegen.' },
        { title: 'Internationale Garantie', desc: 'Jede Behandlung wird mit einer schriftlichen internationalen Garantie geliefert.' },
      ],
    },
    reviews: {
      badge: 'Bewertungen',
      title: 'Was Patienten Sagen',
      subtitle: 'Unsere Google Maps Bewertungen — zufriedene Patienten aus aller Welt.',
      cta: 'Alle auf Google Ansehen',
    },
    contact: {
      badge: 'Kontaktieren Sie Uns',
      title: 'Buchen Sie Ihre Beratung',
      subtitle: 'Schreiben Sie uns oder rufen Sie an — wir helfen Ihnen zum Lächeln, das Sie verdienen.',
      address: 'Adresse',
      hours: 'Öffnungszeiten',
      monFri: 'Montag – Freitag',
      sat: 'Samstag',
      sun: 'Sonntag',
      closed: 'Geschlossen',
      formTitle: 'Nachricht Senden',
      fname: 'Vorname',
      fnamePlaceholder: 'Ihr Vorname',
      lname: 'Nachname',
      lnamePlaceholder: 'Ihr Nachname',
      email: 'E-Mail',
      emailPlaceholder: 'sie@beispiel.de',
      phone: 'Telefon',
      phonePlaceholder: '+49...',
      serviceLabel: 'Gewünschte Leistung',
      serviceDefault: 'Leistung wählen...',
      serviceOptions: [
        { value: 'implante', label: 'Zahnimplantate' },
        { value: 'all-on-4-6', label: 'All-on-4 / All-on-6' },
        { value: 'veneers', label: 'E-Max / Komposit-Veneers' },
        { value: 'zirkon', label: 'Zirkonkronen' },
        { value: 'kirurgji', label: 'Oralchirurgie' },
        { value: 'ortodonci', label: 'Kieferorthopädie / Invisalign' },
        { value: 'zbardhi', label: 'Zahnaufhellung' },
        { value: 'turizem', label: 'Zahntourismus' },
        { value: 'tjeter', label: 'Sonstiges' },
      ],
      message: 'Nachricht',
      messagePlaceholder: 'Beschreiben Sie Ihr Anliegen...',
      submit: 'Nachricht Senden',
      sending: 'Wird gesendet...',
      sent: 'Nachricht gesendet!',
      toastMsg: 'Vielen Dank! Ihre Nachricht wurde direkt an unsere Klinik gesendet. Wir melden uns in Kürze.',
      errorMsg: 'Senden derzeit nicht möglich. Bitte versuchen Sie es erneut oder schreiben Sie uns auf WhatsApp / E-Mail.',
    },
    footer: {
      desc: 'Megadent Zahnklinik — Ihr Vertrauenspartner für erstklassige Zahnversorgung in Tirana, Albanien. BE CONFIDENT.',
      services: 'Leistungen',
      s1: 'Zahnimplantate',
      s2: 'All-on-4 / All-on-6',
      s3: 'E-Max Veneers',
      s4: 'Oralchirurgie',
      s5: 'Zahnaufhellung',
      clinic: 'Klinik',
      c1: 'Unser Team',
      c2: 'Technologie',
      c3: 'Zahntourismus',
      c4: 'Bewertungen',
      contactTitle: 'Kontakt',
      rights: 'Alle Rechte vorbehalten.',
      made: 'Gestaltet mit Sorgfalt in Tirana',
    },
    cookies: {
      title: 'Cookie-Einstellungen',
      desc: 'Wir verwenden funktionale Cookies für Ihre Sprachauswahl sowie Google Maps für den Standort unserer Klinik.',
      acceptAll: 'Alle Akzeptieren',
      essentialOnly: 'Nur Notwendige',
      settings: 'Cookies',
      mapTitle: 'Google Maps Karte',
      mapDesc: 'Beim Laden der interaktiven Karte werden Inhalte von Google Maps geladen.',
      loadMap: 'Karte Laden',
      openMaps: 'In Google Maps öffnen',
    },
  },
  it: {
    nav: {
      services: 'Servizi',
      implants: 'Impianti',
      results: 'Prima & Dopo',
      videos: 'Video',
      team: 'Team',
      tourism: 'Turismo',
      contact: 'Contatto',
      book: 'Prenota',
    },
    hero: {
      tagline: 'BE CONFIDENT',
      leadRole: 'Direttore Clinico · Implantologia & Chirurgia',
      titleStart: 'Il Vostro Sorriso ',
      titleHighlight: 'Perfetto',
      titleEnd: '',
      desc: 'Clinica Dentale Megadent a Tirana — tecnologia avanzata, team specializzato e cura premium per ogni trattamento dentale.',
      cta: 'Prenota Consulenza',
      cta2: 'I Nostri Servizi',
      stat1: 'Anni di Esperienza',
      stat2: 'Pazienti',
      stat3: 'Specialisti',
      partnerBadge: 'MegaGen Partner',
    },
    services: {
      badge: 'I Nostri Servizi',
      title: 'Trattamenti Dentali Completi',
      subtitle: 'Dalla prevenzione alla chirurgia complessa — offriamo ogni servizio dentale con la tecnologia più recente.',
      more: 'Scopri di più',
    },
    megagen: {
      badge: 'Tecnologia Premium',
      title: 'Impianti Megagen',
      desc: 'Utilizziamo impianti Megagen — uno dei marchi leader mondiali nell\'implantologia, con tecnologia avanzata per un\'integrazione ossea ottimale.',
      f1Title: 'Superficie XPEED®',
      f1Desc: 'Trattamento idro-termale con ioni di calcio che accelera significativamente l\'osteointegrazione.',
      f2Title: 'KnifeThread® & AnyRidge',
      f2Desc: 'Design unico della filettatura che garantisce alta stabilità primaria anche in osso morbido.',
      f3Title: 'Carico Immediato',
      f3Desc: 'Permette il posizionamento di denti provvisori lo stesso giorno, riducendo tempi e visite.',
      f4Title: 'Garanzia Internazionale',
      f4Desc: 'Ogni impianto è accompagnato da garanzia internazionale e certificato di autenticità Megagen.',
      liveCaption: 'Chirurgia di precisione con protocolli sterili certificati',
    },
    timeline: {
      badge: 'Processo Implantare',
      title: 'Fasi di Guarigione dopo l\'Impianto',
      subtitle: 'Dalla prima consulenza al sorriso finale — ecco come si sviluppa il processo passo dopo passo.',
      phases: [
        { phase: 'Giorno 1', title: 'Consulenza & Posizionamento', desc: 'Dopo la valutazione con scansione 3D CBCT, l\'impianto viene posizionato nella mascella con precisione chirurgica.' },
        { phase: 'Settimana 1 – 2', title: 'Guarigione dei Tessuti Molli', desc: 'Le gengive iniziano a guarire intorno all\'impianto. Leggero gonfiore e disagio sono normali.' },
        { phase: 'Mese 1 – 3', title: 'Osteointegrazione', desc: 'L\'osso inizia a fondersi con la superficie in titanio dell\'impianto, creando una base biologica solida.' },
        { phase: 'Mese 3 – 6', title: 'Maturazione Ossea', desc: 'L\'osso lamellare maturo sostituisce quello nuovo. La mascella superiore richiede tipicamente 4–6 mesi.' },
        { phase: 'Fase Finale', title: 'Corona Definitiva', desc: 'Dopo la conferma dell\'osteointegrazione, vengono posizionati l\'abutment e la corona definitiva — il vostro nuovo sorriso è pronto!' },
      ],
    },
    ba: {
      badge: 'Trasformazioni Reali',
      title: 'Prima & Dopo',
      subtitle: 'Trascina il cursore a sinistra o a destra per confrontare i risultati reali dei nostri pazienti.',
      before: 'Prima',
      after: 'Dopo',
      dragHint: 'Trascina per confrontare',
    },
    videos: {
      badge: 'Storie & Clinica',
      title: 'Dentro Megadent',
      subtitle: 'Guarda le storie reali di pazienti internazionali, consulenze, All-on-6, apparecchi e Invisalign.',
      tapSound: 'Tocca per audio',
      watchFull: 'Schermo intero',
    },
    gallery: {
      badge: 'Atmosfera Clinica',
      title: 'Cura Avanzata, Sorrisi Veri',
      subtitle: 'Uno sguardo dentro la nostra clinica moderna a Tirana — dalla sala operatoria alla felicità allo specchio.',
    },
    team: {
      badge: 'Il Nostro Team',
      title: 'Gli Specialisti del Team Megadent',
      subtitle: 'Professionisti dedicati con anni di esperienza, pronti ad offrirvi la migliore cura dentale.',
    },
    tourism: {
      badge: 'Turismo Dentale',
      title: 'Il Vostro Sorriso, La Vostra Vacanza',
      subtitle: 'Combinate trattamenti dentali di qualità europea con un viaggio indimenticabile a Tirana.',
      bannerTitle: 'Sorriso in Un Giorno a Tirana',
      bannerDesc: 'Pazienti dall\'Italia e da tutta Europa scelgono Megadent per l\'accoglienza, la precisione e i risultati duraturi.',
      cards: [
        { title: 'Transfer Aeroporto', desc: 'Vi accogliamo all\'Aeroporto di Tirana con transfer privato diretto al vostro alloggio.' },
        { title: 'Alloggio Airbnb', desc: 'Organizziamo il vostro soggiorno in moderni appartamenti Airbnb vicino alla clinica.' },
        { title: 'Piano Preventivo', desc: 'Valutazione dentale completa all\'arrivo: scansione 3D, panoramica, pulizia professionale e piano di trattamento individuale.' },
        { title: 'Supporto Multilingue', desc: 'Il nostro staff parla albanese, inglese, italiano, tedesco e spagnolo.' },
        { title: 'Risparmi fino al 70%', desc: 'Ottenete la stessa qualità premium a prezzi fino al 70% inferiori rispetto all\'Europa occidentale.' },
        { title: 'Garanzia Internazionale', desc: 'Ogni procedura è accompagnata da una garanzia scritta internazionale.' },
      ],
    },
    reviews: {
      badge: 'Recensioni',
      title: 'Cosa Dicono i Pazienti',
      subtitle: 'Le nostre recensioni su Google Maps — pazienti soddisfatti da tutto il mondo.',
      cta: 'Vedi Tutte su Google',
    },
    contact: {
      badge: 'Contattaci',
      title: 'Prenota la Tua Consulenza',
      subtitle: 'Scrivici o chiamaci — siamo qui per aiutarvi ad ottenere il sorriso che meritate.',
      address: 'Indirizzo',
      hours: 'Orari di Apertura',
      monFri: 'Lunedì – Venerdì',
      sat: 'Sabato',
      sun: 'Domenica',
      closed: 'Chiuso',
      formTitle: 'Invia Messaggio',
      fname: 'Nome',
      fnamePlaceholder: 'Il tuo nome',
      lname: 'Cognome',
      lnamePlaceholder: 'Il tuo cognome',
      email: 'Email',
      emailPlaceholder: 'tu@esempio.it',
      phone: 'Telefono',
      phonePlaceholder: '+39...',
      serviceLabel: 'Servizio Desiderato',
      serviceDefault: 'Seleziona un servizio...',
      serviceOptions: [
        { value: 'implante', label: 'Impianti Dentali' },
        { value: 'all-on-4-6', label: 'All-on-4 / All-on-6' },
        { value: 'veneers', label: 'Faccette E-Max / Composito' },
        { value: 'zirkon', label: 'Corone in Zirconio' },
        { value: 'kirurgji', label: 'Chirurgia Orale' },
        { value: 'ortodonci', label: 'Ortodonzia / Invisalign' },
        { value: 'zbardhi', label: 'Sbiancamento Dentale' },
        { value: 'turizem', label: 'Turismo Dentale' },
        { value: 'tjeter', label: 'Altro' },
      ],
      message: 'Messaggio',
      messagePlaceholder: 'Descrivi le tue esigenze dentali...',
      submit: 'Invia Messaggio',
      sending: 'Invio in corso...',
      sent: 'Messaggio inviato!',
      toastMsg: 'Grazie! Il tuo messaggio è stato inviato direttamente alla nostra clinica. Ti risponderemo al più presto.',
      errorMsg: 'Invio non riuscito al momento. Riprova o contattaci su WhatsApp / Email.',
    },
    footer: {
      desc: 'Clinica Dentale Megadent — la vostra destinazione affidabile per cure dentali premium a Tirana, Albania. BE CONFIDENT.',
      services: 'Servizi',
      s1: 'Impianti Dentali',
      s2: 'All-on-4 / All-on-6',
      s3: 'Faccette E-Max',
      s4: 'Chirurgia Orale',
      s5: 'Sbiancamento',
      clinic: 'Clinica',
      c1: 'Il Nostro Team',
      c2: 'Tecnologia',
      c3: 'Turismo Dentale',
      c4: 'Recensioni',
      contactTitle: 'Contatto',
      rights: 'Tutti i diritti riservati.',
      made: 'Progettato con cura a Tirana',
    },
    cookies: {
      title: 'Preferenze Cookie',
      desc: 'Utilizziamo cookie funzionali per ricordare la tua lingua e Google Maps per mostrare la posizione della clinica.',
      acceptAll: 'Accetta Tutti',
      essentialOnly: 'Solo Essenziali',
      settings: 'Cookies',
      mapTitle: 'Mappa Google Maps',
      mapDesc: 'La visualizzazione della mappa interattiva carica contenuti da Google Maps.',
      loadMap: 'Carica Mappa',
      openMaps: 'Apri in Google Maps',
    },
  },
  es: {
    nav: {
      services: 'Servicios',
      implants: 'Implantes',
      results: 'Antes & Después',
      videos: 'Videos',
      team: 'Equipo',
      tourism: 'Turismo',
      contact: 'Contacto',
      book: 'Reservar',
    },
    hero: {
      tagline: 'BE CONFIDENT',
      leadRole: 'Director Clínico · Implantología & Cirugía',
      titleStart: 'Tu Sonrisa ',
      titleHighlight: 'Perfecta',
      titleEnd: '',
      desc: 'Clínica Dental Megadent en Tirana — tecnología avanzada, equipo especializado y atención premium para cada tratamiento dental.',
      cta: 'Reservar Consulta',
      cta2: 'Nuestros Servicios',
      stat1: 'Años de Experiencia',
      stat2: 'Pacientes',
      stat3: 'Especialistas',
      partnerBadge: 'MegaGen Partner',
    },
    services: {
      badge: 'Nuestros Servicios',
      title: 'Tratamientos Dentales Integrales',
      subtitle: 'Desde la prevención hasta la cirugía compleja — ofrecemos cada servicio dental con la última tecnología.',
      more: 'Más información',
    },
    megagen: {
      badge: 'Tecnología Premium',
      title: 'Implantes Megagen',
      desc: 'Utilizamos implantes Megagen — una de las marcas líderes mundiales en implantología, con tecnología avanzada para una integración ósea óptima.',
      f1Title: 'Superficie XPEED®',
      f1Desc: 'Tratamiento hidro-termal con iones de calcio que acelera significativamente la osteointegración.',
      f2Title: 'KnifeThread® & AnyRidge',
      f2Desc: 'Diseño único de rosca que asegura alta estabilidad primaria incluso en hueso blando.',
      f3Title: 'Carga Inmediata',
      f3Desc: 'Permite la colocación de dientes provisionales el mismo día, reduciendo tiempo y visitas.',
      f4Title: 'Garantía Internacional',
      f4Desc: 'Cada implante incluye garantía internacional y certificado de autenticidad Megagen.',
      liveCaption: 'Cirugía de precisión con protocolos estériles certificados',
    },
    timeline: {
      badge: 'Proceso de Implante',
      title: 'Fases de Curación del Implante',
      subtitle: 'Desde la primera consulta hasta la sonrisa final — así se desarrolla el proceso paso a paso.',
      phases: [
        { phase: 'Día 1', title: 'Consulta & Colocación', desc: 'Tras la evaluación con escáner 3D CBCT, el implante se coloca en el hueso maxilar con precisión quirúrgica.' },
        { phase: 'Semana 1 – 2', title: 'Curación de Tejidos Blandos', desc: 'Las encías comienzan a sanar alrededor del implante. La leve hinchazón y molestias son normales.' },
        { phase: 'Mes 1 – 3', title: 'Osteointegración', desc: 'El hueso comienza a fusionarse con la superficie de titanio del implante, creando una base biológica sólida.' },
        { phase: 'Mes 3 – 6', title: 'Maduración Ósea', desc: 'El hueso lamelar maduro reemplaza al nuevo. El maxilar superior requiere típicamente 4–6 meses.' },
        { phase: 'Fase Final', title: 'Corona Definitiva', desc: 'Tras confirmar la osteointegración, se colocan el pilar y la corona definitiva de porcelana o circonio — ¡su nueva sonrisa está lista!' },
      ],
    },
    ba: {
      badge: 'Transformaciones Reales',
      title: 'Antes & Después',
      subtitle: 'Desliza el control hacia la izquierda o derecha para comparar transformaciones reales en Megadent.',
      before: 'Antes',
      after: 'Después',
      dragHint: 'Desliza para comparar',
    },
    videos: {
      badge: 'Historias & Clínica',
      title: 'En Acción en Megadent',
      subtitle: 'Descubre experiencias reales de pacientes internacionales, consultas, All-on-6, ortodoncia e Invisalign.',
      tapSound: 'Toca para audio',
      watchFull: 'Ver completo',
    },
    gallery: {
      badge: 'Ambiente Clínico',
      title: 'Cuidado Avanzado, Sonrisas Reales',
      subtitle: 'Un vistazo dentro de nuestra moderna clínica en Tirana — desde el quirófano hasta la sonrisa frente al espejo.',
    },
    team: {
      badge: 'Nuestro Equipo',
      title: 'Los Especialistas del Equipo Megadent',
      subtitle: 'Profesionales dedicados con años de experiencia, listos para ofrecerle la mejor atención dental.',
    },
    tourism: {
      badge: 'Turismo Dental',
      title: 'Tu Sonrisa, Tus Vacaciones',
      subtitle: 'Combine tratamientos dentales de calidad europea con un viaje inolvidable a Tirana.',
      bannerTitle: 'Sonrisa en Un Día en Tirana',
      bannerDesc: 'Pacientes de España, Italia, Alemania y todo el mundo eligen Megadent por su hospitalidad, precisión y resultados.',
      cards: [
        { title: 'Transfer Aeropuerto', desc: 'Le recibimos en el Aeropuerto de Tirana con transfer privado directo a su alojamiento.' },
        { title: 'Alojamiento Airbnb', desc: 'Organizamos su estancia en apartamentos Airbnb modernos cerca de la clínica.' },
        { title: 'Plan Preventivo', desc: 'Evaluación dental completa a su llegada: escaneo 3D, panorámica, limpieza profesional y plan de tratamiento individual.' },
        { title: 'Soporte Multilingüe', desc: 'Nuestro equipo habla albanés, inglés, italiano, alemán y español.' },
        { title: 'Ahorro hasta 70%', desc: 'Obtenga la misma calidad premium a precios hasta un 70% inferiores a Europa Occidental.' },
        { title: 'Garantía Internacional', desc: 'Cada procedimiento incluye una garantía internacional escrita.' },
      ],
    },
    reviews: {
      badge: 'Reseñas',
      title: 'Lo Que Dicen los Pacientes',
      subtitle: 'Nuestras reseñas en Google Maps — pacientes satisfechos de todo el mundo.',
      cta: 'Ver Todas en Google',
    },
    contact: {
      badge: 'Contáctenos',
      title: 'Reserve Su Consulta',
      subtitle: 'Escríbanos o llámenos — estamos aquí para ayudarle a obtener la sonrisa que merece.',
      address: 'Dirección',
      hours: 'Horario de Atención',
      monFri: 'Lunes – Viernes',
      sat: 'Sábado',
      sun: 'Domingo',
      closed: 'Cerrado',
      formTitle: 'Enviar Mensaje',
      fname: 'Nombre',
      fnamePlaceholder: 'Tu nombre',
      lname: 'Apellido',
      lnamePlaceholder: 'Tu apellido',
      email: 'Correo',
      emailPlaceholder: 'tu@ejemplo.es',
      phone: 'Teléfono',
      phonePlaceholder: '+34...',
      serviceLabel: 'Servicio Deseado',
      serviceDefault: 'Seleccione un servicio...',
      serviceOptions: [
        { value: 'implante', label: 'Implantes Dentales' },
        { value: 'all-on-4-6', label: 'All-on-4 / All-on-6' },
        { value: 'veneers', label: 'Carillas E-Max / Composite' },
        { value: 'zirkon', label: 'Coronas de Circonio' },
        { value: 'kirurgji', label: 'Cirugía Oral' },
        { value: 'ortodonci', label: 'Ortodoncia / Invisalign' },
        { value: 'zbardhi', label: 'Blanqueamiento Dental' },
        { value: 'turizem', label: 'Turismo Dental' },
        { value: 'tjeter', label: 'Otro' },
      ],
      message: 'Mensaje',
      messagePlaceholder: 'Describa su necesidad dental...',
      submit: 'Enviar Mensaje',
      sending: 'Enviando...',
      sent: '¡Mensaje enviado!',
      toastMsg: '¡Gracias! Su mensaje ha sido enviado directamente a nuestra clínica. Le responderemos pronto.',
      errorMsg: 'No se pudo enviar en este momento. Inténtelo de nuevo o escríbanos por WhatsApp / Email.',
    },
    footer: {
      desc: 'Clínica Dental Megadent — su destino de confianza para atención dental premium en Tirana, Albania. BE CONFIDENT.',
      services: 'Servicios',
      s1: 'Implantes Dentales',
      s2: 'All-on-4 / All-on-6',
      s3: 'Carillas E-Max',
      s4: 'Cirugía Oral',
      s5: 'Blanqueamiento',
      clinic: 'Clínica',
      c1: 'Nuestro Equipo',
      c2: 'Tecnología',
      c3: 'Turismo Dental',
      c4: 'Reseñas',
      contactTitle: 'Contacto',
      rights: 'Todos los derechos reservados.',
      made: 'Diseñado con cariño en Tirana',
    },
    cookies: {
      title: 'Preferencias de Cookies',
      desc: 'Usamos cookies funcionales para recordar tu idioma y Google Maps para mostrar la ubicación de la clínica.',
      acceptAll: 'Aceptar Todas',
      essentialOnly: 'Solo Esenciales',
      settings: 'Cookies',
      mapTitle: 'Mapa de Google Maps',
      mapDesc: 'Mostrar el mapa interactivo carga contenido de Google Maps.',
      loadMap: 'Cargar Mapa',
      openMaps: 'Abrir en Google Maps',
    },
  },
};
