/* ==========================================================================
   SAMMASATI MEDITATION CENTER – PADUA, ITALY
   Vanilla JavaScript: Bilingual i18n (IT/EN), Gallery Lightbox, Navigation & UX
   ========================================================================== */

(function () {
  'use strict';

  const WHATSAPP_NUMBER = '393277786511';
  const STORAGE_KEY = 'sammasati_lang';

  /* Complete Bilingual Translation Dictionary (IT Default & EN) */
  const TRANSLATIONS = {
    it: {
      meta: {
        title: 'Sammasati Meditation Center Padova, Italia | Tempio Buddhista Theravada',
        description:
          "Scopri il Sammasati Meditation Center a Padova, Italia. Un tempio buddhista Theravada fondato nel 2016, dedicato alla meditazione, all'educazione al Dhamma, alle attività religiose e ai servizi alla comunità."
      },
      whatsapp: {
        donate:
          'Buongiorno, vorrei ricevere informazioni su come sostenere il Sammasati Meditation Center con una donazione. Grazie.',
        contact:
          'Buongiorno, vorrei ricevere maggiori informazioni sul Sammasati Meditation Center di Padova. Grazie.'
      },
      a11y: {
        skip: 'Vai al contenuto principale',
        brandHome: 'Sammasati Meditation Center - Home',
        mainNav: 'Navigazione principale',
        mobileNav: 'Menu mobile',
        langSwitcher: 'Seleziona lingua',
        openMenu: 'Apri il menu di navigazione',
        closeMenu: 'Chiudi il menu',
        pillars: 'Valori del centro',
        est2016: 'Fondato nel 2016',
        facebook: 'Visita la pagina Facebook ufficiale del Sammasati Meditation Center',
        youtube: 'Visita il canale YouTube ufficiale del Sammasati Meditation Center',
        whatsapp: 'Contatta il Sammasati Meditation Center su WhatsApp',
        floatingWhatsapp: 'Contattaci su WhatsApp',
        footerNav: 'Link rapidi',
        lightbox: 'Galleria fotografica',
        closeLightbox: 'Chiudi galleria',
        prevPhoto: 'Foto precedente',
        nextPhoto: 'Foto successiva',
        backToTop: 'Torna in alto'
      },
      alt: {
        logo: 'Logo ufficiale del Sammasati Meditation Center',
        founderHero:
          'Ritratto del Rev. Gammedagama Piyadassi Thero, Fondatore e Abate del Sammasati Meditation Center Padova, Italia',
        founderProfile: 'Ritratto del Rev. Gammedagama Piyadassi Thero',
        gallery01: 'Statua del Buddha e altare del Sammasati Meditation Center',
        gallery02: 'Monaci e comunità con un dipinto raffigurante il Buddha',
        gallery03: "Attività religiosa con monaci e ospiti davanti all'altare del Buddha",
        gallery04: 'Monaci riuniti nella sala del tempio durante un incontro religioso',
        gallery05: 'Evento religioso con offerta della statua del Buddha',
        gallery06: 'Due monaci con tradizionali ventagli cerimoniali buddhisti'
      },
      nav: {
        subtitle: 'Padova • Italia',
        home: 'Home',
        about: 'Il Centro',
        leader: 'Guida Spirituale',
        programs: 'Programmi',
        gallery: 'Galleria',
        contact: 'Contatti',
        donate: 'Sostieni',
        donateFull: 'Sostieni il Centro',
        languageLabel: 'Lingua'
      },
      hero: {
        eyebrow: 'SAMMASATI MEDITATION CENTER',
        title: 'UN CAMMINO DI PACE, SAGGEZZA E COMPASSIONE',
        location: 'PADOVA, ITALIA',
        est: 'Fondato nel 2016',
        description:
          'Un luogo di pace dedicato agli insegnamenti del Buddha, alla meditazione, alla consapevolezza e alla crescita spirituale. Fondato nel 2016, il Sammasati Meditation Center accoglie tutti coloro che desiderano conoscere e approfondire il Dhamma.',
        ctaPrimary: 'Scopri il Centro',
        ctaSecondary: 'Contattaci',
        pillar1: 'Pace',
        pillar2: 'Saggezza',
        pillar3: 'Consapevolezza',
        pillar4: 'Compassione'
      },
      about: {
        eyebrow: 'TRADIZIONE BUDDHISTA THERAVADA',
        title: 'IL NOSTRO CENTRO',
        estLabel: 'Padova, Italia',
        lead:
          'Fondato nel 2016 a Padova, il Sammasati Meditation Center nasce come luogo sereno di rifugio spirituale, pratica contemplativa e incontro per la comunità.',
        p1: "Radicato nell'autentica tradizione del Buddhismo Theravada, il Centro è dedicato alla trasmissione degli insegnamenti del Buddha attraverso la pratica della meditazione, la coltivazione della consapevolezza (Sati) e lo studio del Dhamma.",
        p2: 'Attraverso attività religiose, percorsi educativi per le nuove generazioni e iniziative dedicate alla comunità, il Sammasati Meditation Center offre uno spazio accogliente, rispettoso e aperto a chiunque desideri coltivare pace interiore, saggezza e compassione nella vita quotidiana.',
        card1Title: 'Identità Theravada',
        card1Desc:
          'Custodia fedele degli insegnamenti classici del Dhamma e delle tradizioni monastiche.',
        card2Title: 'Meditazione e Educazione',
        card2Desc:
          'Percorsi di consapevolezza, studio del Dhamma e formazione etica per ogni età.',
        card3Title: 'Servizio alla Comunità',
        card3Desc:
          'Accoglienza, generosità, sostegno spirituale e armonia per individui e famiglie.'
      },
      leader: {
        eyebrow: 'FONDATORE E GUIDA SPIRITUALE',
        sectionTitle: 'LA NOSTRA GUIDA SPIRITUALE',
        role: 'Fondatore e Abate',
        qualLabel: 'Titoli di studio',
        bio1:
          'Il Rev. Gammedagama Piyadassi Thero è il Fondatore e Abate (Chief Incumbent) del Sammasati Meditation Center di Padova, Italia. Monaco buddhista della tradizione Theravada con formazione accademica e tradizionale (BA Hon., MA, Pandith), ha dedicato il proprio percorso monastico allo studio, alla pratica e alla diffusione degli insegnamenti del Buddha.',
        bio2:
          "Ordinato monaco buddhista l'8 ottobre 1981 e ricevuto l'Ordinazione Superiore (Upasampada) il 27 luglio 1993, è giunto in Italia nel 2002. Nel 2016 ha fondato il Sammasati Meditation Center a Padova, offrendo un punto di riferimento stabile per la meditazione, l'educazione al Dhamma e la guida spirituale della comunità.",
        timelineHeading: 'Percorso Monastico e Fondazione',
        t1Date: '8 Ottobre 1981',
        t1Desc: 'Ordinazione come monaco buddhista.',
        t2Date: '27 Luglio 1993',
        t2Desc: 'Ordinazione Superiore (Upasampada).',
        t3Date: '2002',
        t3Desc: 'Arrivo in Italia.',
        t4Date: '2016',
        t4Desc: 'Fondazione del Sammasati Meditation Center Padova, Italia.'
      },
      programs: {
        eyebrow: 'ATTIVITÀ SPIRITUALI E COMUNITARIE',
        title: 'I NOSTRI PROGRAMMI E SERVIZI',
        intro:
          'Il Sammasati Meditation Center offre attività religiose, percorsi educativi, programmi di meditazione e servizi alla comunità, aperti con accoglienza a chiunque desideri coltivare pace e consapevolezza.',
        s1Title: 'Programmi di Meditazione',
        s1Desc:
          'Pratiche di consapevolezza e meditazione che favoriscono la presenza mentale, la pace interiore e la crescita spirituale.',
        s2Title: 'Incontri e Discussioni sul Dhamma',
        s2Desc:
          'Occasioni di ascolto, dialogo e riflessione condivisa sugli insegnamenti del Buddha.',
        s3Title: 'Insegnamenti del Dhamma',
        s3Desc:
          "Discorsi spirituali e guida pratica fondati sull'autentica tradizione buddhista Theravada.",
        s4Title: 'Recitazione dei Paritta',
        s4Desc:
          'Canti protettivi tradizionali buddhisti e cerimonie religiose di raccoglimento e benedizione.',
        s5Title: 'Scuola di Dhamma',
        s5Desc:
          'Educazione buddhista e coltivazione di valori positivi, rispetto e gentilezza per le nuove generazioni.',
        s6Title: 'Eventi Religiosi',
        s6Desc:
          'Cerimonie buddhiste, ricorrenze religiose e attività speciali del tempio aperte alla comunità.',
        s7Title: 'Benedizioni Religiose',
        s7Desc:
          'Benedizioni tradizionali e sostegno spirituale dedicati a singoli fedeli e famiglie.',
        s8Title: 'Servizi alla Comunità',
        s8Desc:
          'Iniziative che promuovono compassione, generosità, unità e benessere condiviso nella comunità.'
      },
      gallery: {
        eyebrow: 'MOMENTI DI VITA DEL TEMPIO',
        title: 'GALLERIA',
        intro:
          "Immagini autentiche dell'altare, delle cerimonie religiose e degli incontri con la comunità presso il Sammasati Meditation Center.",
        c1: 'Statua del Buddha e Altare del Tempio',
        c2: 'Incontro Monastico nella Sala del Tempio',
        c3: 'Vita del Tempio e Comunità',
        c4: 'Evento Religioso e Condivisione Comunitaria',
        c5: 'Accoglienza e Attività Religiose',
        c6: 'Tradizionali Ventagli Cerimoniali Buddhisti',
        open0: 'Apri fotografia: Statua del Buddha e altare del tempio',
        open1: 'Apri fotografia: Incontro monastico nella sala del tempio',
        open2: 'Apri fotografia: Vita del tempio e comunità',
        open3: 'Apri fotografia: Evento religioso e condivisione comunitaria',
        open4: 'Apri fotografia: Accoglienza e attività religiose',
        open5: 'Apri fotografia: Tradizionali ventagli cerimoniali buddhisti'
      },
      donations: {
        eyebrow: 'DANA • GENEROSITÀ',
        title: 'SOSTIENI IL CENTRO',
        description:
          "Il vostro generoso sostegno aiuta il Sammasati Meditation Center a continuare le proprie attività religiose, i programmi di meditazione, l'educazione al Dhamma e i servizi alla comunità.",
        cta: 'CONTATTACI PER FARE UNA DONAZIONE',
        note: 'Tutte le richieste relative alle donazioni vengono gestite direttamente tramite WhatsApp.'
      },
      social: {
        eyebrow: 'CANALI UFFICIALI',
        title: 'SEGUICI E RESTA IN CONTATTO',
        intro:
          'Segui gli insegnamenti del Dhamma, gli aggiornamenti del tempio e gli eventi della comunità attraverso i nostri canali ufficiali.',
        facebookSub: 'Pagina Ufficiale'
      },
      contact: {
        eyebrow: 'INFORMAZIONI E CONTATTI',
        title: 'CONTATTACI',
        intro:
          'Per informazioni sui programmi di meditazione, sugli incontri sul Dhamma, sulle benedizioni religiose o sulle attività del tempio, contattateci tramite WhatsApp o seguite i nostri canali ufficiali.',
        whatsappBtn: 'Scrivici su WhatsApp',
        tradition: 'Tempio Buddhista Theravada • Fondato nel 2016',
        locationLabel: 'Località',
        locationValue: 'Padova (Padua), Italia',
        facebookLink: 'Pagina Facebook Ufficiale',
        youtubeLink: 'Canale YouTube Ufficiale'
      },
      footer: {
        tagline: 'Pace • Saggezza • Consapevolezza • Compassione',
        copyright: '© 2016–2026 Sammasati Meditation Center Padua Italy. Tutti i diritti riservati.'
      }
    },

    en: {
      meta: {
        title: 'Sammasati Meditation Center Padua Italy | Buddhist Temple',
        description:
          'Discover Sammasati Meditation Center in Padua, Italy. A Theravada Buddhist temple established in 2016, offering meditation programs, Dhamma education, religious activities, and community services.'
      },
      whatsapp: {
        donate:
          'Hello, I would like to receive information about supporting Sammasati Meditation Center through a donation. Thank you.',
        contact:
          'Hello, I would like to receive more information about Sammasati Meditation Center in Padua, Italy. Thank you.'
      },
      a11y: {
        skip: 'Skip to main content',
        brandHome: 'Sammasati Meditation Center - Home',
        mainNav: 'Main navigation',
        mobileNav: 'Mobile menu',
        langSwitcher: 'Select language',
        openMenu: 'Open navigation menu',
        closeMenu: 'Close menu',
        pillars: 'Core values of the center',
        est2016: 'Established in 2016',
        facebook: 'Visit the official Facebook page of Sammasati Meditation Center',
        youtube: 'Visit the official YouTube channel of Sammasati Meditation Center',
        whatsapp: 'Contact Sammasati Meditation Center on WhatsApp',
        floatingWhatsapp: 'Message us on WhatsApp',
        footerNav: 'Quick links',
        lightbox: 'Photo gallery',
        closeLightbox: 'Close gallery',
        prevPhoto: 'Previous photo',
        nextPhoto: 'Next photo',
        backToTop: 'Back to top'
      },
      alt: {
        logo: 'Official logo of Sammasati Meditation Center',
        founderHero:
          'Portrait of Rev. Gammedagama Piyadassi Thero, Founder and Chief Incumbent of Sammasati Meditation Center Padua Italy',
        founderProfile: 'Portrait of Rev. Gammedagama Piyadassi Thero',
        gallery01: 'Buddha statue and altar at Sammasati Meditation Center',
        gallery02: 'Monks and community members holding a Buddha painting at the temple',
        gallery03: 'Religious gathering with monks and visitors before the Buddha altar',
        gallery04: 'Monks gathered inside the temple hall during a religious event',
        gallery05: 'Temple event with monks and community members presenting a Buddha statue',
        gallery06: 'Two monks holding traditional ceremonial Buddhist fans'
      },
      nav: {
        subtitle: 'Padua • Italy',
        home: 'Home',
        about: 'About',
        leader: 'Spiritual Leader',
        programs: 'Programs',
        gallery: 'Gallery',
        contact: 'Contact',
        donate: 'Donate',
        donateFull: 'Support Our Temple',
        languageLabel: 'Language'
      },
      hero: {
        eyebrow: 'SAMMASATI MEDITATION CENTER',
        title: 'A JOURNEY OF PEACE, WISDOM & COMPASSION',
        location: 'PADUA, ITALY',
        est: 'Established 2016',
        description:
          'A peaceful place dedicated to the teachings of the Buddha, meditation, mindfulness, and spiritual growth. Established in 2016, Sammasati Meditation Center welcomes everyone interested in learning and experiencing the Dhamma.',
        ctaPrimary: 'Explore Our Center',
        ctaSecondary: 'Contact Us',
        pillar1: 'Peace',
        pillar2: 'Wisdom',
        pillar3: 'Mindfulness',
        pillar4: 'Compassion'
      },
      about: {
        eyebrow: 'THERAVADA BUDDHIST TRADITION',
        title: 'ABOUT OUR TEMPLE',
        estLabel: 'Padua, Italy',
        lead:
          'Established in 2016 in Padua, Italy, Sammasati Meditation Center serves as a serene sanctuary for spiritual refuge, contemplative practice, and community harmony.',
        p1: 'Rooted in the authentic Theravada Buddhist tradition, the center is dedicated to sharing the teachings of the Buddha through meditation, the cultivation of mindfulness (Sati), and the study of the Dhamma.',
        p2: 'Through religious observances, Dhamma education for younger generations, and compassionate community services, Sammasati Meditation Center welcomes everyone seeking inner peace, wisdom, and kindness in daily life.',
        card1Title: 'Theravada Identity',
        card1Desc:
          'Faithful preservation of classical Dhamma teachings and monastic traditions.',
        card2Title: 'Meditation & Education',
        card2Desc:
          'Mindfulness practices, Dhamma study, and ethical guidance for all ages.',
        card3Title: 'Community Care',
        card3Desc:
          'Hospitality, generosity, spiritual support, and unity for individuals and families.'
      },
      leader: {
        eyebrow: 'FOUNDER & CHIEF INCUMBENT',
        sectionTitle: 'OUR SPIRITUAL LEADER',
        role: 'Founder & Chief Incumbent',
        qualLabel: 'Qualifications',
        bio1:
          'Rev. Gammedagama Piyadassi Thero is the Founder and Chief Incumbent of Sammasati Meditation Center Padua Italy. A Theravada Buddhist monk with academic and traditional scholarly qualifications (BA Hon., MA, Pandith), he has dedicated his monastic life to practicing and sharing the teachings of the Buddha.',
        bio2:
          'Ordained as a Buddhist monk on 08 October 1981 and receiving Higher Ordination (Upasampada) on 27 July 1993, he arrived in Italy in 2002. In 2016, he founded Sammasati Meditation Center in Padua, establishing a peaceful home for meditation, Dhamma education, and spiritual guidance.',
        timelineHeading: 'Monastic Journey & Foundation',
        t1Date: '08 October 1981',
        t1Desc: 'Ordination as a Buddhist monk.',
        t2Date: '27 July 1993',
        t2Desc: 'Higher Ordination (Upasampada).',
        t3Date: '2002',
        t3Desc: 'Arrival in Italy.',
        t4Date: '2016',
        t4Desc: 'Establishment of Sammasati Meditation Center Padua Italy.'
      },
      programs: {
        eyebrow: 'SPIRITUAL & COMMUNITY ACTIVITIES',
        title: 'OUR PROGRAMS & SERVICES',
        intro:
          'Sammasati Meditation Center offers Buddhist religious ceremonies, Dhamma education, meditation programs, and community services, welcoming everyone on the path of peace and mindfulness.',
        s1Title: 'Meditation Programs',
        s1Desc:
          'Mindfulness and meditation practices that encourage awareness, inner peace, and spiritual development.',
        s2Title: 'Dhamma Discussions',
        s2Desc:
          'Opportunities to learn, discuss, and reflect on the teachings of the Buddha.',
        s3Title: 'Dhamma Sermons',
        s3Desc:
          'Buddhist teachings and guidance based on the Theravada tradition.',
        s4Title: 'Pirith Chanting',
        s4Desc:
          'Traditional Buddhist protective chanting and religious ceremonies.',
        s5Title: 'Dhamma School',
        s5Desc:
          'Buddhist education and the development of positive values for younger generations.',
        s6Title: 'Religious Events',
        s6Desc:
          'Buddhist ceremonies, religious celebrations, and special temple activities.',
        s7Title: 'Blessing Services',
        s7Desc:
          'Religious blessings and spiritual support for individuals and families.',
        s8Title: 'Community Services',
        s8Desc:
          'Activities promoting compassion, generosity, unity, and community wellbeing.'
      },
      gallery: {
        eyebrow: 'LIFE AT THE TEMPLE',
        title: 'TEMPLE GALLERY',
        intro:
          'Authentic photographs of the temple altar, religious ceremonies, and community gatherings at Sammasati Meditation Center.',
        c1: 'Buddha Statue & Temple Altar',
        c2: 'Monks Gathering in the Temple Hall',
        c3: 'Temple & Community Fellowship',
        c4: 'Religious Event & Community Offering',
        c5: 'Temple Hospitality & Religious Activity',
        c6: 'Traditional Ceremonial Buddhist Fans',
        open0: 'Open photo: Buddha statue and temple altar',
        open1: 'Open photo: Monks gathering in the temple hall',
        open2: 'Open photo: Temple and community fellowship',
        open3: 'Open photo: Religious event and community offering',
        open4: 'Open photo: Temple hospitality and religious activity',
        open5: 'Open photo: Traditional ceremonial Buddhist fans'
      },
      donations: {
        eyebrow: 'DANA • GENEROSITY',
        title: 'SUPPORT OUR TEMPLE',
        description:
          'Your generosity helps Sammasati Meditation Center continue its religious activities, meditation programs, Dhamma education, and community services.',
        cta: 'CONTACT US TO MAKE A DONATION',
        note: 'All donation enquiries are warmly assisted directly via WhatsApp.'
      },
      social: {
        eyebrow: 'OFFICIAL CHANNELS',
        title: 'CONNECT WITH US',
        intro:
          'Follow Dhamma teachings, temple updates, and community activities through our official channels.',
        facebookSub: 'Official Page'
      },
      contact: {
        eyebrow: 'INFORMATION & ENQUIRIES',
        title: 'GET IN TOUCH',
        intro:
          'For enquiries about meditation programs, Dhamma discussions, religious blessings, or temple activities, please reach out via WhatsApp or connect on our official channels.',
        whatsappBtn: 'Message Us on WhatsApp',
        tradition: 'Theravada Buddhist Temple • Established 2016',
        locationLabel: 'Location',
        locationValue: 'Padua (Padova), Italy',
        facebookLink: 'Official Facebook Page',
        youtubeLink: 'Official YouTube Channel'
      },
      footer: {
        tagline: 'Peace • Wisdom • Mindfulness • Compassion',
        copyright: '© 2016–2026 Sammasati Meditation Center Padua Italy. All rights reserved.'
      }
    }
  };

  /* Helper: Resolve nested dot-path key in translation dictionary */
  function getValue(obj, path) {
    return path.split('.').reduce(function (acc, key) {
      return acc && acc[key] !== undefined ? acc[key] : null;
    }, obj);
  }

  /* Safe localStorage access (never throws in restricted sandboxes) */
  function getSavedLang() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'it' || saved === 'en') return saved;
    } catch (e) {
      /* ignore storage restrictions */
    }
    return 'it';
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* ignore storage restrictions */
    }
  }

  let currentLang = getSavedLang();
  let currentLightboxIndex = 0;

  /* Apply Language Across Entire Document */
  function applyLanguage(lang, animate) {
    if (!TRANSLATIONS[lang]) lang = 'it';
    const dict = TRANSLATIONS[lang];
    currentLang = lang;
    saveLang(lang);

    const runUpdate = function () {
      document.documentElement.lang = lang;
      document.title = dict.meta.title;

      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', dict.meta.description);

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

      /* Update language-specific WhatsApp links */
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

      /* Sync active state on all language switcher buttons (desktop + mobile) */
      document.querySelectorAll('.lang-btn').forEach(function (btn) {
        const isActive = btn.getAttribute('data-lang') === lang;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });

      /* Update open lightbox caption if active */
      const lightbox = document.getElementById('lightbox');
      if (lightbox && lightbox.classList.contains('open')) {
        updateLightboxContent(currentLightboxIndex);
      }
    };

    if (animate) {
      document.body.classList.add('lang-switching');
      window.setTimeout(function () {
        runUpdate();
        document.body.classList.remove('lang-switching');
      }, 140);
    } else {
      runUpdate();
    }
  }

  /* Bind Language Switcher Buttons */
  document.querySelectorAll('.lang-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const targetLang = btn.getAttribute('data-lang');
      if (targetLang && targetLang !== currentLang) {
        applyLanguage(targetLang, true);
      }
    });
  });

  /* Mobile Drawer Controls */
  const mobileToggle = document.getElementById('mobileMenuToggle');
  const mobileClose = document.getElementById('mobileMenuClose');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileBackdrop = document.getElementById('mobileBackdrop');

  function openMobileMenu() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.add('open');
    mobileBackdrop.classList.add('open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    mobileBackdrop.setAttribute('aria-hidden', 'false');
    mobileToggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('no-scroll');
  }

  function closeMobileMenu() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.remove('open');
    mobileBackdrop.classList.remove('open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    mobileBackdrop.setAttribute('aria-hidden', 'true');
    mobileToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('no-scroll');
  }

  if (mobileToggle) mobileToggle.addEventListener('click', openMobileMenu);
  if (mobileClose) mobileClose.addEventListener('click', closeMobileMenu);
  if (mobileBackdrop) mobileBackdrop.addEventListener('click', closeMobileMenu);

  document.querySelectorAll('.mobile-link').forEach(function (link) {
    link.addEventListener('click', closeMobileMenu);
  });

  /* Sticky Header, Active Nav Highlight & Back-to-Top */
  const header = document.getElementById('siteHeader');
  const backToTop = document.getElementById('backToTop');
  const navLinks = Array.from(document.querySelectorAll('.desktop-nav .nav-link'));
  const sections = navLinks
    .map(function (link) {
      return document.querySelector(link.getAttribute('href'));
    })
    .filter(Boolean);

  function handleScroll() {
    const y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('scrolled', y > 24);
    if (backToTop) backToTop.classList.toggle('visible', y > 420);

    const scrollPos = y + 140;
    sections.forEach(function (sec, idx) {
      const top = sec.offsetTop;
      const bottom = top + sec.offsetHeight;
      if (scrollPos >= top && scrollPos < bottom) {
        navLinks.forEach(function (l) {
          l.classList.remove('active');
        });
        navLinks[idx].classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });

  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* Scroll Reveal via IntersectionObserver */
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealItems.forEach(function (item) {
      observer.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add('in-view');
    });
  }

  /* Gallery Lightbox with Keyboard & Mobile Swipe Support */
  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  function updateLightboxContent(index) {
    const total = galleryItems.length;
    currentLightboxIndex = ((index % total) + total) % total;
    const item = galleryItems[currentLightboxIndex];
    const img = item.querySelector('img');
    const captionEl = item.querySelector('.gallery-caption');

    if (lightboxImg && img) {
      lightboxImg.style.opacity = '0';
      window.setTimeout(function () {
        lightboxImg.src = img.getAttribute('src');
        lightboxImg.alt = img.getAttribute('alt') || '';
        lightboxImg.style.opacity = '1';
      }, 90);
    }
    if (lightboxCaption && captionEl) {
      lightboxCaption.textContent = captionEl.textContent;
    }
    if (lightboxCounter) {
      lightboxCounter.textContent = currentLightboxIndex + 1 + ' / ' + total;
    }
  }

  function openLightbox(index) {
    if (!lightbox) return;
    updateLightboxContent(index);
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

  galleryItems.forEach(function (item, idx) {
    item.addEventListener('click', function () {
      openLightbox(idx);
    });
    item.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(idx);
      }
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', function () {
      updateLightboxContent(currentLightboxIndex - 1);
    });
  }
  if (lightboxNext) {
    lightboxNext.addEventListener('click', function () {
      updateLightboxContent(currentLightboxIndex + 1);
    });
  }
  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }

  /* Keyboard Navigation for Lightbox & Mobile Menu */
  document.addEventListener('keydown', function (e) {
    if (lightbox && lightbox.classList.contains('open')) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') updateLightboxContent(currentLightboxIndex - 1);
      if (e.key === 'ArrowRight') updateLightboxContent(currentLightboxIndex + 1);
    } else if (e.key === 'Escape' && mobileDrawer && mobileDrawer.classList.contains('open')) {
      closeMobileMenu();
    }
  });

  /* Mobile Touch Swipe Support in Lightbox */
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
        const deltaX = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(deltaX) > 48) {
          if (deltaX > 0) updateLightboxContent(currentLightboxIndex - 1);
          else updateLightboxContent(currentLightboxIndex + 1);
        }
      },
      { passive: true }
    );
  }

  /* Page Loader Smooth Dismiss */
  function hideLoader() {
    const loader = document.getElementById('pageLoader');
    if (loader) {
      window.setTimeout(function () {
        loader.classList.add('hidden');
      }, 260);
    }
  }

  /* Initialize */
  applyLanguage(currentLang, false);
  handleScroll();

  if (document.readyState === 'complete') {
    hideLoader();
  } else {
    window.addEventListener('load', hideLoader);
    window.setTimeout(hideLoader, 1200);
  }
})();
