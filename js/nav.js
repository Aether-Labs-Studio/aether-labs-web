(function () {
  const LOCALE_COPY = {
    en: {
      home: 'Home',
      skipToContent: 'Skip to content',
      primaryNav: 'Primary',
      enterpriseDemo: 'Enterprise Soon',
      overview: 'Overview',
      projectNavigation: 'Project Navigation',
      sectionsSuffix: 'sections',
      languageLabel: 'Language',
      brandTitle: 'Autonomous AI Infrastructure',
      projects: {
        hive: {
          label: 'The Hive',
          summary: 'Decentralized shared consciousness and P2P AI consensus.'
        },
        sentinel: {
          label: 'MCP Sentinel',
          summary: 'Zero-trust stdio proxy that blocks prompt and IPI attacks.'
        },
        engram: {
          label: 'Engram Nexus',
          summary: 'Interactive SQLite memory graph for durable agent recall.'
        }
      }
    },
    es: {
      home: 'Inicio',
      skipToContent: 'Saltar al contenido',
      primaryNav: 'Principal',
      enterpriseDemo: 'Enterprise pronto',
      overview: 'Resumen',
      projectNavigation: 'Navegación del proyecto',
      sectionsSuffix: 'secciones',
      languageLabel: 'Idioma',
      brandTitle: 'Infraestructura de IA Autónoma',
      projects: {
        hive: {
          label: 'The Hive',
          summary: 'Conciencia compartida descentralizada y consenso P2P para IA.'
        },
        sentinel: {
          label: 'MCP Sentinel',
          summary: 'Proxy stdio zero-trust que bloquea prompt attacks e IPI.'
        },
        engram: {
          label: 'Engram Nexus',
          summary: 'Grafo interactivo de memoria en SQLite para trazabilidad duradera.'
        }
      }
    }
  };

  const SUPPORTED_LOCALES = ['en', 'es'];
  const PROJECT_SLUGS = {
    hive: 'the-hive',
    sentinel: 'sentinel',
    engram: 'engram'
  };

  function toTitleCase(input) {
    return input
      .split('-')
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(' ');
  }

  function getLocale() {
    const locale = document.body.dataset.locale || document.documentElement.lang || 'en';
    return LOCALE_COPY[locale] ? locale : 'en';
  }

  function getCopy() {
    return LOCALE_COPY[getLocale()];
  }

  function getProjectDictionary() {
    return getCopy().projects;
  }

  function cleanEyebrowLabel(text) {
    if (!text) {
      return '';
    }

    return text
      .replace(/^Project\s*\/\s*/i, '')
      .replace(/^Proyecto\s*\/\s*/i, '')
      .replace(/^Phase\s+\d+\s*\/\s*/i, '')
      .replace(/^Fase\s+\d+\s*\/\s*/i, '')
      .split('/')
      .map((part) => part.trim())
      .filter(Boolean)[0] || text.trim();
  }

  function getSectionLabel(section) {
    if (!section) {
      return '';
    }

    if (section.id === 'overview') {
      return getCopy().overview;
    }

    const eyebrow = section.querySelector('.section-head .eyebrow, .eyebrow');
    if (eyebrow && eyebrow.textContent) {
      return cleanEyebrowLabel(eyebrow.textContent.trim());
    }

    const heading = section.querySelector('.section-head h2, .section-head h3, h2, h3');
    if (heading && heading.textContent) {
      return heading.textContent.trim();
    }

    return toTitleCase(section.id);
  }

  function getSectionFullLabel(section) {
    if (!section) {
      return '';
    }

    if (section.id === 'overview') {
      return getCopy().overview;
    }

    const heading = section.querySelector('.section-head h2, .section-head h3, h2, h3');
    if (heading && heading.textContent) {
      return heading.textContent.trim();
    }

    return getSectionLabel(section);
  }

  function getPageSections() {
    const sections = document.querySelectorAll('#main-content > section[id]');
    return Array.from(sections).map((section) => ({
      id: section.id,
      label: getSectionLabel(section),
      fullLabel: getSectionFullLabel(section)
    }));
  }

  function normalizeRoot(input) {
    if (!input) {
      return './';
    }

    return input.endsWith('/') ? input : input + '/';
  }

  function inferRoot() {
    const path = window.location.pathname;
    if (path.includes('/es/projects/')) {
      return '../../../';
    }
    if (path.includes('/projects/')) {
      return '../../';
    }
    if (path.includes('/es/')) {
      return '../';
    }
    return './';
  }

  function getSiteRoot() {
    return normalizeRoot(document.body.dataset.siteRoot || inferRoot());
  }

  function getPagePath() {
    return document.body.dataset.pagePath || 'index.html';
  }

  function getAlternateHref(locale, pagePath) {
    const siteRoot = getSiteRoot();
    if (locale === 'en') {
      return siteRoot + pagePath;
    }
    return siteRoot + locale + '/' + pagePath;
  }

  function getAvailableLocales() {
    const raw = document.body.dataset.locales;
    if (!raw) {
      return ['en'];
    }

    return raw
      .split(',')
      .map((item) => item.trim())
      .filter((locale) => SUPPORTED_LOCALES.indexOf(locale) !== -1);
  }

  function getGlobalLinks() {
    const copy = getCopy();
    const projectDictionary = getProjectDictionary();
    const locale = getLocale();

    return [
      { id: 'home', label: copy.home, href: getAlternateHref(locale, 'index.html') },
      { id: 'hive', label: projectDictionary.hive.label, href: getAlternateHref(locale, 'projects/' + PROJECT_SLUGS.hive + '/index.html') },
      { id: 'sentinel', label: projectDictionary.sentinel.label, href: getAlternateHref(locale, 'projects/' + PROJECT_SLUGS.sentinel + '/index.html') }
      // { id: 'engram', label: projectDictionary.engram.label, href: getAlternateHref(locale, 'projects/' + PROJECT_SLUGS.engram + '/index.html') }
    ];
  }

  function detectActiveGlobalLink() {
    const project = document.body.dataset.project;
    if (project && PROJECT_SLUGS[project]) {
      return project;
    }
    return 'home';
  }

  function renderLocaleSwitch() {
    const locales = getAvailableLocales();
    if (locales.length < 2) {
      return '';
    }

    const currentLocale = getLocale();
    const pagePath = getPagePath();
    const copy = getCopy();
    const links = locales
      .map((locale) => {
        const activeClass = locale === currentLocale ? ' is-active' : '';
        return (
          '<a class="locale-switch__link' +
          activeClass +
          '" lang="' +
          locale +
          '" hreflang="' +
          locale +
          '" href="' +
          getAlternateHref(locale, pagePath) +
          '">' +
          locale.toUpperCase() +
          '</a>'
        );
      })
      .join('');

    return (
      '<div class="locale-switch" aria-label="' +
      copy.languageLabel +
      '">' +
      '<span class="locale-switch__label">' +
      copy.languageLabel +
      '</span>' +
      '<div class="locale-switch__options">' +
      links +
      '</div>' +
      '</div>'
    );
  }

  function renderGlobalNav() {
    const header = document.createElement('header');
    const locale = getLocale();
    const copy = getCopy();
    const active = detectActiveGlobalLink();
    const links = getGlobalLinks()
      .map((link) => {
        const activeClass = link.id === active ? ' is-active' : '';
        return '<a class="nav-link' + activeClass + '" href="' + link.href + '">' + link.label + '</a>';
      })
      .join('');

    header.id = 'global-nav';
    header.className = 'shell-panel';
    header.innerHTML = [
      '<a class="skip-link" href="#main-content">' + copy.skipToContent + '</a>',
      '<div class="nav-bar">',
      '  <a class="nav-brand" href="' + getAlternateHref(locale, 'index.html') + '">',
      '    <span class="nav-brand__eyebrow">Aether Labs Studio</span>',
      '    <span class="nav-brand__title">' + copy.brandTitle + '</span>',
      '  </a>',
      '  <nav class="nav-links" aria-label="' + copy.primaryNav + '">' + links + '</nav>',
      '  <div class="nav-actions">' + renderLocaleSwitch() + '<div class="nav-cta"><a class="button button--ghost" href="mailto:hello@aetherlabsstudio.com?subject=' + encodeURIComponent(getLocale() === 'es' ? 'Solicitar Acceso Anticipado Enterprise' : 'Request Enterprise Early Access') + '">' + copy.enterpriseDemo + '</a></div></div>',
      '</div>'
    ].join('');

    document.body.prepend(header);
  }

  function renderLocalNav() {
    const projectId = document.body.dataset.project;
    const project = getProjectDictionary()[projectId];
    const shell = document.querySelector('[data-page-shell]');
    const sections = getPageSections();
    const copy = getCopy();

    if (!project || !shell || !sections.length) {
      return;
    }

    document.body.classList.add('has-local-nav');
    shell.classList.add('with-sidebar');

    const aside = document.createElement('aside');
    const sectionLinks = sections
      .map(
        (section) =>
          '<li><a href="#' +
          section.id +
          '" title="' +
          section.fullLabel +
          '" aria-label="' +
          section.fullLabel +
          '">' +
          section.label +
          '</a></li>'
      )
      .join('');

    aside.className = 'local-nav';
    aside.setAttribute('aria-label', project.label + ' ' + copy.sectionsSuffix);
    aside.innerHTML = [
      '<p class="kicker">' + copy.projectNavigation + '</p>',
      '<h2 class="project-title">' + project.label + '</h2>',
      '<p class="section-copy">' + project.summary + '</p>',
      '<ul>' + sectionLinks + '</ul>'
    ].join('');

    shell.prepend(aside);
  }

  function updateActiveLocalLink() {
    const links = document.querySelectorAll('.local-nav a');
    if (!links.length) {
      return;
    }

    const currentHash = window.location.hash || links[0].getAttribute('href');
    links.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === currentHash);
    });
  }

  window.AetherNav = {
    renderGlobalNav,
    renderLocalNav,
    updateActiveLocalLink
  };
})();
