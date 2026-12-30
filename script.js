/* ==========================================================================
   SAMMA SATHI MEDITATION CENTER — PADUA, ITALY
   Modular Vanilla JavaScript: Bilingual i18n (IT/EN), Lightbox, Navigation
   ========================================================================== */

(function () {
  'use strict';

  const WHATSAPP_NUMBER = '393277786511';
  const STORAGE_KEY = 'sammasati_lang';

  const TRANSLATIONS = {
    it: {
      meta: {
        title: 'Samma Sathi Meditation Center — Padova, Italia | Tempio Buddhista Theravada',
        description:
          'Samma Sathi Meditation Center a Padova, Italia. Tempio buddhista Theravada fondato nel 2016 dal Rev. Gammedagama Piyadassi Thero, dedicato alla meditazione, al Dhamma e alla comunità.'
      },
      whatsapp: {
        donate:
          'Buongiorno, vorrei ricevere informazioni su come sostenere il Samma Sathi Meditation Center con una donazione. Grazie.',
        contact:
          'Buongiorno, vorrei ricevere maggiori informazioni sul Samma Sathi Meditation Center di Padova. Grazie.'
      },
      a11y: {
        skip: 'Vai al contenuto principale',
        brandHome: 'Samma Sathi Meditation Center - Home',
        mainNav: 'Navigazione principale',
        mobileNav: 'Menu mobile',
        langSwitcher: 'Seleziona lingua',
        openMenu: 'Apri menu di navigazione',
        closeMenu: 'Chiudi menu di navigazione',
        whatsapp: 'Contatta il Samma Sathi Meditation Center su WhatsApp',
        facebook: 'Visita la pagina Facebook ufficiale del Samma Sathi Meditation Center',
        youtube: 'Visita il canale YouTube ufficiale del Samma Sathi Meditation Center',
        footerNav: 'Navigazione footer',
        lightbox: 'Galleria fotografica',
        closeLightbox: 'Chiudi galleria',
        prevPhoto: 'Foto precedente',
        nextPhoto: 'Foto successiva',
        backToTop: 'Torna in alto'
      },
      alt: {
        logo: 'Logo ufficiale del Samma Sathi Meditation Center',
        founderHero:
          'Ritratto del Rev. Gammedagama Piyadassi Thero, Fondatore e Abate del Samma Sathi Meditation Center Padova, Italia',
        founderProfile: 'Ritratto del Rev. Gammedagama Piyadassi Thero',
        gallery01: 'Statua del Buddha e altare del Samma Sathi Meditation Center',
        gallery02: 'Monaci e comunità con un dipinto raffigurante il Buddha',
        gallery03: "Attività religiosa con monaci e ospiti davanti all'altare del Buddha",
        gallery04: 'Monaci riuniti nella sala del tempio durante un incontro religioso',
        gallery05: 'Evento religioso al tempio con offerta della statua del Buddha',
        gallery06: 'Due monaci con tradizionali ventagli cerimoniali buddhisti'
      },
      nav: {
        subtitle: 'Padova, Italia',
        home: 'Home',
        about: 'Il Centro',
        leader: 'Il Monaco',
        programs: 'Attività',
        gallery: 'Galleria',
        contact: 'Contatti',
        support: 'Sostieni',
        supportFull: 'Sostieni il Centro',
        languageLabel: 'Lingua'
      },
      hero: {
        eyebrow: 'SAMMA SATHI MEDITATION CENTER',
        titleStart: 'UN CAMMINO DI',
        titleAccent: 'PACE, SAGGEZZA',
        titleEnd: 'E COMPASSIONE',
        description:
          'Un luogo di pace dedicato agli insegnamenti del Buddha, alla meditazione, alla consapevolezza e alla crescita spirituale.',
        ctaPrimary: 'SCOPRI IL CENTRO',
        ctaSecondary: 'CONTATTACI',
        locLabel: 'SEDE',
        location: 'PADOVA, ITALIA',
        estLabel: 'FONDAZIONE',
        estValue: '2016 • THERAVADA'
      },
      about: {
        eyebrow: '01 — IL CENTRO',
        title: 'LA NOSTRA STORIA',
        estKicker: 'FONDATO NEL',
        estPlace: 'Padova, Italia',
        photoCaption: 'Altare e statua del Buddha — Samma Sathi Meditation Center, Padova',
        statement:
          "Un rifugio spirituale radicato nella tradizione buddhista Theravada, dedicato alla pratica della meditazione, all'educazione al Dhamma e al servizio verso la comunità.",
        p1: 'Fondato nel 2016 a Padova, il Samma Sathi Meditation Center Padua Italy offre un ambiente silenzioso e accogliente in cui coltivare consapevolezza, saggezza e compassione attraverso gli insegnamenti autentici del Buddha.',
        p2: 'Il Centro sostiene la crescita spirituale di individui e famiglie mediante incontri di meditazione, studio del Dhamma, attività religiose tradizionali e iniziative di sostegno comunitario aperte a tutti.',
        fact1Label: 'Nome Ufficiale',
        fact2Label: 'Località',
        fact2Val: 'Padova (Padua), Italia',
        fact3Label: 'Tradizione',
        fact3Val: 'Buddhismo Theravada'
      },
      leader: {
        eyebrow: '02 — GUIDA SPIRITUALE',
        sectionTitle: 'IL MONACO FONDATORE',
        role: 'Fondatore e Abate',
        bio1: 'Fondatore e guida spirituale (Chief Incumbent) del Samma Sathi Meditation Center di Padova, il Rev. Gammedagama Piyadassi Thero accompagna la comunità nella pratica della meditazione, nello studio del Dhamma e nelle osservanze della tradizione buddhista Theravada.',
        bio2: "Ordinato monaco buddhista l'8 ottobre 1981, ha ricevuto l'Ordinazione Superiore (Upasampada) il 27 luglio 1993. Giunto in Italia nel 2002, ha fondato nel 2016 il Samma Sathi Meditation Center a Padova.",
        timelineHeading: 'PERCORSO MONASTICO',
        t1Date: '08 Ottobre 1981',
        t1Desc: 'Ordinazione come monaco buddhista',
        t2Date: '27 Luglio 1993',
        t2Desc: 'Ordinazione Superiore (Upasampada)',
        t3Date: '2002',
        t3Desc: 'Arrivo in Italia',
        t4Date: '2016',
        t4Desc: 'Fondazione del Samma Sathi Meditation Center Padova, Italia'
      },
      programs: {
        eyebrow: '03 — ATTIVITÀ E SERVIZI',
        title: 'PROGRAMMI E SERVIZI',
        intro:
          'Un percorso armonioso di pratica contemplativa, studio del Dhamma, cerimonie tradizionali e servizio alla comunità, aperto a chiunque desideri avvicinarsi agli insegnamenti del Buddha.',
        asideCaption: 'Incontro monastico nella sala del tempio',
        s1Title: 'Programmi di Meditazione',
        s1Desc:
          'Pratiche di consapevolezza e meditazione che favoriscono presenza mentale, quiete interiore e crescita spirituale.',
        s2Title: 'Discussioni sul Dhamma',
        s2Desc:
          'Incontri di dialogo, approfondimento e riflessione condivisa sugli insegnamenti del Buddha.',
        s3Title: 'Insegnamenti del Dhamma',
        s3Desc:
          "Discorsi spirituali e orientamento etico fondati sull'autentica tradizione Theravada.",
        s4Title: 'Recitazione dei Paritta',
        s4Desc:
          'Canti protettivi tradizionali e cerimonie religiose di raccoglimento e serenità.',
        s5Title: 'Scuola di Dhamma',
        s5Desc:
          'Educazione buddhista e coltivazione di valori positivi per le nuove generazioni.',
        s6Title: 'Eventi Religiosi',
        s6Desc:
          'Cerimonie buddhiste, ricorrenze religiose e attività speciali del tempio.',
        s7Title: 'Benedizioni Religiose',
        s7Desc:
          'Benedizioni tradizionali e sostegno spirituale dedicati a individui e famiglie.',
        s8Title: 'Servizi alla Comunità',
        s8Desc:
          'Attività che promuovono compassione, generosità, unità e benessere condiviso.'
      },
      gallery: {
        eyebrow: '04 — ARCHIVIO FOTOGRAFICO',
        title: 'GALLERIA DEL TEMPIO',
        intro:
          "Fotografie autentiche dell'altare, degli incontri monastici e dei momenti condivisi con la comunità a Padova.",
        c1: 'Statua del Buddha e Altare del Tempio',
        c2: 'Incontro Monastico nella Sala del Tempio',
        c3: 'Evento Religioso e Comunità',
        c4: 'Vita del Tempio e Comunità',
        c5: 'Accoglienza e Attività Religiose',
        c6: 'Tradizionali Ventagli Cerimoniali Buddhisti',
        open0: 'Apri fotografia: Statua del Buddha e altare del tempio',
        open1: 'Apri fotografia: Incontro monastico nella sala del tempio',
        open2: 'Apri fotografia: Evento religioso e comunità',
        open3: 'Apri fotografia: Vita del tempio e comunità',
        open4: 'Apri fotografia: Accoglienza e attività religiose',
        open5: 'Apri fotografia: Tradizionali ventagli cerimoniali buddhisti'
      },
      donations: {
        eyebrow: '05 — DANA • GENEROSITÀ',
        title: 'SOSTIENI IL CENTRO',
        description:
          "Il vostro generoso sostegno aiuta il nostro centro a continuare le attività religiose, i programmi di meditazione, l'educazione al Dhamma e i servizi alla comunità.",
        cta: 'CONTATTACI PER FARE UNA DONAZIONE',
        note: 'Per informazioni sulle donazioni vi invitiamo a contattarci direttamente tramite WhatsApp.'
      },
      social: {
        heading: 'CANALI DIGITALI UFFICIALI',
        facebookSub: 'Pagina Ufficiale'
      },
      contact: {
        eyebrow: '06 — CONTATTI E CANALI UFFICIALI',
        title: 'RESTA IN CONTATTO',
        intro:
          'Per informazioni sulle attività del tempio, sui programmi di meditazione o per richieste di benedizioni religiose, contattateci attraverso i nostri canali ufficiali.',
        centerLabel: 'Centro',
        locationLabel: 'Località',
        locationValue: 'Padova (Padua), Italia'
      },
      footer: {
        intro:
          'Tempio buddhista Theravada a Padova, fondato nel 2016 — un luogo di pace, consapevolezza, saggezza e compassione.',
        rights: 'Tutti i diritti riservati.'
      },
      newYear: {
        eyebrow: 'AVVISO SPECIALE · 31 DICEMBRE 2026 — 1 GENNAIO 2027',
        title: 'CAPODANNO 2027',
        intro: 'Recitazione del Pirit di Benedizione e Programma Spirituale Speciale',
        decDay: 'GIOVEDÌ',
        decDate: '31 DICEMBRE 2026',
        dec31_7: 'Offerta di Kiribath (piatto tradizionale)',
        dec31_1030: 'Venerazione del Buddha di Mezzogiorno (Offerta e Preghiera)',
        dec31_17: 'Venerazione del Buddha, Meditazione e Recitazione del Pirit di Benedizione',
        janDay: 'VENERDÌ',
        janDate: '1 GENNAIO 2027',
        jan1_7: 'Offerta di Kiribath, Venerazione del Buddha e Recitazione del Pirit di Benedizione',
        jan1_930: 'Programma di Meditazione',
        jan1_10: 'Venerazione del Buddha di Mezzogiorno (Offerta e Preghiera)',
        jan1_14: 'Recitazione del Pirit di Benedizione',
        jan1_17: 'Offerta di Bevande e Recitazione del Pirit di Benedizione',
        venueLabel: 'LUOGO'
      }
    },

    en: {
      meta: {
        title: 'Samma Sathi Meditation Center — Padua, Italy | Theravada Buddhist Temple',
        description:
          'Samma Sathi Meditation Center in Padua, Italy. A Theravada Buddhist temple established in 2016 by Rev. Gammedagama Piyadassi Thero, dedicated to meditation, Dhamma education, and community service.'
      },
      whatsapp: {
        donate:
          'Hello, I would like to receive information about supporting Samma Sathi Meditation Center through a donation. Thank you.',
        contact:
          'Hello, I would like to receive more information about Samma Sathi Meditation Center in Padua, Italy. Thank you.'
      },
      a11y: {
        skip: 'Skip to main content',
        brandHome: 'Samma Sathi Meditation Center - Home',
        mainNav: 'Main navigation',
        mobileNav: 'Mobile menu',
        langSwitcher: 'Select language',
        openMenu: 'Open navigation menu',
        closeMenu: 'Close navigation menu',
        whatsapp: 'Contact Samma Sathi Meditation Center on WhatsApp',
        facebook: 'Visit the official Facebook page of Samma Sathi Meditation Center',
        youtube: 'Visit the official YouTube channel of Samma Sathi Meditation Center',
        footerNav: 'Footer navigation',
        lightbox: 'Photo gallery',
        closeLightbox: 'Close gallery',
        prevPhoto: 'Previous photo',
        nextPhoto: 'Next photo',
        backToTop: 'Back to top'
      },
      alt: {
        logo: 'Official logo of Samma Sathi Meditation Center',
        founderHero:
          'Portrait of Rev. Gammedagama Piyadassi Thero, Founder and Chief Incumbent of Samma Sathi Meditation Center Padua Italy',
        founderProfile: 'Portrait of Rev. Gammedagama Piyadassi Thero',
        gallery01: 'Buddha statue and altar at Samma Sathi Meditation Center',
        gallery02: 'Monks and community members with a Buddha painting at the temple',
        gallery03: 'Religious activity with monks and visitors before the Buddha altar',
        gallery04: 'Monks gathered inside the temple hall during a religious event',
        gallery05: 'Temple event with monks and community members presenting a Buddha statue',
        gallery06: 'Two monks holding traditional ceremonial Buddhist fans'
      },
      nav: {
        subtitle: 'Padua, Italy',
        home: 'Home',
        about: 'About',
        leader: 'Spiritual Leader',
        programs: 'Programs',
        gallery: 'Gallery',
        contact: 'Contact',
        support: 'Support',
        supportFull: 'Support Our Temple',
        languageLabel: 'Language'
      },
      hero: {
        eyebrow: 'SAMMA SATHI MEDITATION CENTER',
        titleStart: 'A JOURNEY OF',
        titleAccent: 'PEACE, WISDOM',
        titleEnd: '& COMPASSION',
        description:
          'A peaceful place dedicated to the teachings of the Buddha, meditation, mindfulness, and spiritual growth.',
        ctaPrimary: 'EXPLORE OUR CENTER',
        ctaSecondary: 'CONTACT US',
        locLabel: 'LOCATION',
        location: 'PADUA, ITALY',
        estLabel: 'ESTABLISHED',
        estValue: '2016 • THERAVADA'
      },
      about: {
        eyebrow: '01 — THE CENTER',
        title: 'OUR STORY',
        estKicker: 'ESTABLISHED',
        estPlace: 'Padua, Italy',
        photoCaption: 'Buddha statue and shrine — Samma Sathi Meditation Center, Padua',
        statement:
          'A Theravada Buddhist spiritual sanctuary dedicated to the teachings of the Buddha, meditation, Dhamma education, and compassionate service to the community.',
        p1: 'Established in 2016 in Padua, Italy, Samma Sathi Meditation Center Padua Italy offers a quiet, welcoming refuge for cultivating mindfulness, wisdom, and compassion through authentic Buddhist practice.',
        p2: 'The center supports individuals and families through guided meditation, Dhamma study, traditional religious observances, and community initiatives open to all.',
        fact1Label: 'Official Name',
        fact2Label: 'Location',
        fact2Val: 'Padua (Padova), Italy',
        fact3Label: 'Tradition',
        fact3Val: 'Theravada Buddhism'
      },
      leader: {
        eyebrow: '02 — SPIRITUAL LEADER',
        sectionTitle: 'OUR SPIRITUAL LEADER',
        role: 'Founder & Chief Incumbent',
        bio1: 'Founder and Chief Incumbent of Samma Sathi Meditation Center Padua Italy, Rev. Gammedagama Piyadassi Thero guides the community in meditation practice, Dhamma study, and the observances of the Theravada Buddhist tradition.',
        bio2: 'Ordained as a Buddhist monk on 08 October 1981, he received Higher Ordination (Upasampada) on 27 July 1993. Arriving in Italy in 2002, he established Samma Sathi Meditation Center in Padua in 2016.',
        timelineHeading: 'MONASTIC JOURNEY',
        t1Date: '08 October 1981',
        t1Desc: 'Ordination as a Buddhist monk',
        t2Date: '27 July 1993',
        t2Desc: 'Higher Ordination (Upasampada)',
        t3Date: '2002',
        t3Desc: 'Arrival in Italy',
        t4Date: '2016',
        t4Desc: 'Establishment of Samma Sathi Meditation Center Padua Italy'
      },
      programs: {
        eyebrow: '03 — PROGRAMS & SERVICES',
        title: 'PROGRAMS & SERVICES',
        intro:
          'A balanced rhythm of contemplative practice, Dhamma education, traditional ceremonies, and community care — open to everyone wishing to explore the teachings of the Buddha.',
        asideCaption: 'Monastic gathering inside the temple hall',
        s1Title: 'Meditation Programs',
        s1Desc:
          'Mindfulness and meditation practices that encourage awareness, inner stillness, and spiritual development.',
        s2Title: 'Dhamma Discussions',
        s2Desc:
          'Opportunities to learn, converse, and reflect together on the teachings of the Buddha.',
        s3Title: 'Dhamma Sermons',
        s3Desc:
          'Buddhist teachings and ethical guidance rooted in the Theravada tradition.',
        s4Title: 'Pirith Chanting',
        s4Desc:
          'Traditional Buddhist protective chanting and serene religious ceremonies.',
        s5Title: 'Dhamma School',
        s5Desc:
          'Buddhist education and the cultivation of positive values for younger generations.',
        s6Title: 'Religious Events',
        s6Desc:
          'Buddhist ceremonies, religious observances, and special temple gatherings.',
        s7Title: 'Blessing Services',
        s7Desc:
          'Traditional religious blessings and spiritual support for individuals and families.',
        s8Title: 'Community Services',
        s8Desc:
          'Activities fostering compassion, generosity, unity, and shared community wellbeing.'
      },
      gallery: {
        eyebrow: '04 — PHOTOGRAPHIC ARCHIVE',
        title: 'TEMPLE GALLERY',
        intro:
          'Authentic photographs of the temple shrine, monastic gatherings, and community moments in Padua.',
        c1: 'Buddha Statue & Temple Altar',
        c2: 'Monks Gathering in the Temple Hall',
        c3: 'Religious Event & Community',
        c4: 'Temple & Community Fellowship',
        c5: 'Temple Hospitality & Religious Activity',
        c6: 'Traditional Ceremonial Buddhist Fans',
        open0: 'Open photo: Buddha statue and temple altar',
        open1: 'Open photo: Monks gathering in the temple hall',
        open2: 'Open photo: Religious event and community',
        open3: 'Open photo: Temple and community fellowship',
        open4: 'Open photo: Temple hospitality and religious activity',
        open5: 'Open photo: Traditional ceremonial Buddhist fans'
      },
      donations: {
        eyebrow: '05 — DANA • GENEROSITY',
        title: 'SUPPORT OUR TEMPLE',
        description:
          'Your generosity helps our center continue its religious activities, meditation programs, Dhamma education, and community services.',
        cta: 'CONTACT US TO MAKE A DONATION',
        note: 'All donation enquiries are warmly assisted directly via WhatsApp.'
      },
      social: {
        heading: 'OFFICIAL DIGITAL CHANNELS',
        facebookSub: 'Official Page'
      },
      contact: {
        eyebrow: '06 — CONTACT & OFFICIAL CHANNELS',
        title: 'GET IN TOUCH',
        intro:
          'For enquiries regarding meditation programs, temple activities, or religious blessings, please connect with us through our official channels.',
        centerLabel: 'Center',
        locationLabel: 'Location',
        locationValue: 'Padua (Padova), Italy'
      },
      footer: {
        intro:
          'Theravada Buddhist temple in Padua, established in 2016 — a sanctuary of peace, mindfulness, wisdom, and compassion.',
        rights: 'All rights reserved.'
      },
      newYear: {
        eyebrow: 'SPECIAL NOTICE · 31 DECEMBER 2026 — 1 JANUARY 2027',
        title: 'NEW YEAR 2027',
        intro: 'Blessing Pirit Chanting and Special Spiritual Programme',
        decDay: 'THURSDAY',
        decDate: '31 DECEMBER 2026',
        dec31_7: 'Kiribath offering (traditional milk-rice dish)',
        dec31_1030: 'Midday Buddha Vandana (offering and worship)',
        dec31_17: 'Buddha Vandana, meditation and blessing Pirit chanting',
        janDay: 'FRIDAY',
        janDate: '1 JANUARY 2027',
        jan1_7: 'Kiribath offering, Buddha Vandana and blessing Pirit chanting',
        jan1_930: 'Meditation programme',
        jan1_10: 'Midday Buddha Vandana (offering and worship)',
        jan1_14: 'Blessing Pirit chanting',
        jan1_17: 'Beverage offering and blessing Pirit chanting',
        venueLabel: 'VENUE'
      }
    }
  };

  function getValue(obj, path) {
    return path.split('.').reduce(function (acc, key) {
      return acc && acc[key] !== undefined ? acc[key] : null;
    }, obj);
  }

  function getSavedLang() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'it' || saved === 'en') return saved;
    } catch (e) {
      /* ignore sandbox storage restrictions */
    }
    return 'it';
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* ignore sandbox storage restrictions */
    }
  }

  let currentLang = getSavedLang();
  let currentLightboxIndex = 0;

  /* Dynamic Copyright Year */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    const yr = new Date().getFullYear();
    yearEl.textContent = yr > 2016 ? String(yr) : '2026';
  }

  function applyLanguage(lang, animate) {
    if (!TRANSLATIONS[lang]) lang = 'it';
    const dict = TRANSLATIONS[lang];
    currentLang = lang;
    saveLang(lang);

    const updateDOM = function () {
      document.documentElement.lang = lang;
      document.title = dict.meta.title;

      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', dict.meta.description);

      const ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) ogTitle.setAttribute('content', dict.meta.title);
      const ogDescription = document.querySelector('meta[property="og:description"]');
      if (ogDescription) ogDescription.setAttribute('content', dict.meta.description);
      const twitterTitle = document.querySelector('meta[name="twitter:title"]');
      if (twitterTitle) twitterTitle.setAttribute('content', dict.meta.title);
      const twitterDescription = document.querySelector('meta[name="twitter:description"]');
      if (twitterDescription) twitterDescription.setAttribute('content', dict.meta.description);

      document.querySelectorAll('[data-i18n]').forEach(function (el) {
        const val = getValue(dict, el.getAttribute('data-i18n'));
        if (val !== null) el.textContent = val;
      });

      document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
        const val = getValue(dict, el.getAttribute('data-i18n-aria'));
        if (val !== null) el.setAttribute('aria-label', val);
      });

      document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
        const val = getValue(dict, el.getAttribute('data-i18n-alt'));
        if (val !== null) el.setAttribute('alt', val);
      });

      const donateUrl =
        'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(dict.whatsapp.donate);
      const contactUrl =
        'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(dict.whatsapp.contact);

      document.querySelectorAll('.js-whatsapp-donate').forEach(function (a) {
        a.setAttribute('href', donateUrl);
      });
      document.querySelectorAll('.js-whatsapp-contact').forEach(function (a) {
        a.setAttribute('href', contactUrl);
      });

      document.querySelectorAll('.lang-btn').forEach(function (btn) {
        const active = btn.getAttribute('data-lang') === lang;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      const lightbox = document.getElementById('lightbox');
      if (lightbox && lightbox.classList.contains('open')) {
        updateLightbox(currentLightboxIndex);
      }
    };

    if (animate) {
      document.body.classList.add('lang-fading');
      window.setTimeout(function () {
        updateDOM();
        document.body.classList.remove('lang-fading');
      }, 150);
    } else {
      updateDOM();
    }
  }

  document.querySelectorAll('.lang-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const target = btn.getAttribute('data-lang');
      if (target && target !== currentLang) {
        applyLanguage(target, true);
      }
    });
  });

  /* Mobile Drawer */
  const mobileToggle = document.getElementById('mobileMenuToggle');
  const mobileClose = document.getElementById('mobileMenuClose');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileBackdrop = document.getElementById('mobileBackdrop');

  function openMenu() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.add('open');
    mobileBackdrop.classList.add('open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    mobileBackdrop.setAttribute('aria-hidden', 'false');
    mobileToggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('no-scroll');
  }

  function closeMenu() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.remove('open');
    mobileBackdrop.classList.remove('open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    mobileBackdrop.setAttribute('aria-hidden', 'true');
    mobileToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('no-scroll');
  }

  if (mobileToggle) mobileToggle.addEventListener('click', openMenu);
  if (mobileClose) mobileClose.addEventListener('click', closeMenu);
  if (mobileBackdrop) mobileBackdrop.addEventListener('click', closeMenu);
  document.querySelectorAll('.drawer-link').forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  /* Scroll State: Header, Active Nav & Back-to-Top */
  const header = document.getElementById('siteHeader');
  const backToTop = document.getElementById('backToTop');
  const navLinks = Array.from(document.querySelectorAll('.desktop-nav .nav-link'));
  const sections = navLinks
    .map(function (link) {
      return document.querySelector(link.getAttribute('href'));
    })
    .filter(Boolean);

  function onScroll() {
    const y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('scrolled', y > 28);
    if (backToTop) backToTop.classList.toggle('visible', y > 460);

    const pos = y + 150;
    sections.forEach(function (sec, idx) {
      if (pos >= sec.offsetTop && pos < sec.offsetTop + sec.offsetHeight) {
        navLinks.forEach(function (l) {
          l.classList.remove('active');
        });
        navLinks[idx].classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* IntersectionObserver Scroll Reveals */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
    );
    reveals.forEach(function (el) {
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add('in-view');
    });
  }

  /* Museum-Grade Gallery Lightbox */
  const galleryCards = Array.from(document.querySelectorAll('.g-card'));
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  function updateLightbox(index) {
    const total = galleryCards.length;
    currentLightboxIndex = ((index % total) + total) % total;
    const card = galleryCards[currentLightboxIndex];
    const img = card.querySelector('img');
    const textEl = card.querySelector('.g-text');

    if (lightboxImg && img) {
      lightboxImg.style.opacity = '0';
      window.setTimeout(function () {
        lightboxImg.src = img.getAttribute('src');
        lightboxImg.alt = img.getAttribute('alt') || '';
        lightboxImg.style.opacity = '1';
      }, 90);
    }
    if (lightboxCaption && textEl) {
      lightboxCaption.textContent = textEl.textContent;
    }
    if (lightboxCounter) {
      lightboxCounter.textContent = '0' + (currentLightboxIndex + 1) + ' / 0' + total;
    }
  }

  function openLightbox(index) {
    if (!lightbox) return;
    updateLightbox(index);
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  }

  galleryCards.forEach(function (card, idx) {
    card.addEventListener('click', function () {
      openLightbox(idx);
    });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(idx);
      }
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', function () {
      updateLightbox(currentLightboxIndex - 1);
    });
  }
  if (lightboxNext) {
    lightboxNext.addEventListener('click', function () {
      updateLightbox(currentLightboxIndex + 1);
    });
  }
  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (lightbox && lightbox.classList.contains('open')) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') updateLightbox(currentLightboxIndex - 1);
      if (e.key === 'ArrowRight') updateLightbox(currentLightboxIndex + 1);
    } else if (e.key === 'Escape' && mobileDrawer && mobileDrawer.classList.contains('open')) {
      closeMenu();
    }
  });

  let touchStartX = 0;
  if (lightbox) {
    lightbox.addEventListener(
      'touchstart',
      function (e) {
        touchStartX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );
    lightbox.addEventListener(
      'touchend',
      function (e) {
        const dx = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(dx) > 48) {
          if (dx > 0) updateLightbox(currentLightboxIndex - 1);
          else updateLightbox(currentLightboxIndex + 1);
        }
      },
      { passive: true }
    );
  }

  /* Initialize */
  applyLanguage(currentLang, false);
  onScroll();
})();
