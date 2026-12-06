/* Task 04 behavior. No network APIs, cookies, storage or tracking. */
(() => {
  'use strict';

  const DEFAULT_LANGUAGE = 'kk';
  const SUPPORTED_LANGUAGES = ['kk', 'ru', 'en'];
  // Leave blank until the owner supplies and verifies the real profile URL.
  // Never put a password, token, or other credential here.
  const GITHUB_PROFILE_URL = 'https://github.com/Kobylandy000';

  const header = document.getElementById('site-header');
  const nav = document.getElementById('site-nav');
  const menuToggle = document.getElementById('menu-toggle');
  const menuLabel = document.getElementById('menu-label');
  const languageSwitcher = document.getElementById('language-switcher');
  const languageButtons = [...document.querySelectorAll('[data-language]')];
  const localizedText = [...document.querySelectorAll('[data-i18n]')];
  const localizedLabels = [...document.querySelectorAll('[data-i18n-aria-label]')];
  const description = document.querySelector('meta[name="description"]');
  const mobile = window.matchMedia('(max-width: 1023px)');
  let currentLanguage = DEFAULT_LANGUAGE;
  let menuOpen = false;

  // The static Kazakh page and navigation remain usable if scripts fail.
  if (typeof PORTFOLIO_TRANSLATIONS === 'undefined' ||
      !header || !nav || !menuToggle || !menuLabel || !languageSwitcher || !description) {
    return;
  }

  function translate(key, language = currentLanguage) {
    return PORTFOLIO_TRANSLATIONS[language]?.[key] ??
      PORTFOLIO_TRANSLATIONS[DEFAULT_LANGUAGE]?.[key] ?? '';
  }

  function updateMenuLabel() {
    const key = menuOpen ? 'ui.closeMenu' : 'ui.openMenu';
    menuLabel.dataset.i18n = key;
    menuLabel.textContent = translate(key);
  }

  function applyLanguage(requestedLanguage) {
    currentLanguage = SUPPORTED_LANGUAGES.includes(requestedLanguage)
      ? requestedLanguage : DEFAULT_LANGUAGE;

    localizedText.forEach((element) => {
      element.textContent = translate(element.dataset.i18n);
    });
    localizedLabels.forEach((element) => {
      element.setAttribute('aria-label', translate(element.dataset.i18nAriaLabel));
    });
    document.documentElement.lang = currentLanguage;
    document.title = translate('metadata.title');
    description.content = translate('metadata.description');
    languageButtons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.language === currentLanguage));
    });
    updateMenuLabel();
    // Keep the current URL fragment and do not reload the page.
  }

  function setMenuOpen(open) {
    menuOpen = mobile.matches && Boolean(open);
    nav.hidden = mobile.matches && !menuOpen;
    menuToggle.setAttribute('aria-expanded', String(menuOpen));
    updateMenuLabel();
  }

  function syncNavigation() {
    const active = document.activeElement;
    if (mobile.matches) {
      menuToggle.hidden = false;
      // Avoid hiding the current keyboard focus when changing screen width.
      if (nav.contains(active)) menuToggle.focus();
      setMenuOpen(false);
    } else {
      nav.hidden = false;
      if (active === menuToggle) nav.querySelector('a')?.focus();
      setMenuOpen(false);
      menuToggle.hidden = true;
    }
  }

  function validGithubProfile(value) {
    if (!value) return null;
    try {
      const url = new URL(value);
      const username = url.pathname.replace(/^\//, '').replace(/\/$/, '');
      const validName = /^[a-z0-9](?:[a-z0-9-]{0,37}[a-z0-9])?$/i.test(username) && !username.includes('--');
      const reserved = ['about', 'account', 'apps', 'collections', 'contact', 'dashboard', 'events', 'explore', 'features', 'issues', 'join', 'login', 'logout', 'marketplace', 'new', 'notifications', 'organizations', 'orgs', 'pricing', 'pulls', 'search', 'security', 'settings', 'site', 'sponsors', 'topics', 'trending'];
      if (url.protocol !== 'https:' || url.hostname !== 'github.com' ||
          url.port || url.username || url.password || url.search || url.hash ||
          !validName || reserved.includes(username.toLowerCase())) return null;
      // Format validation only: the owner must verify the real account manually.
      return url.href;
    } catch {
      return null;
    }
  }

  function configureGithub() {
    const url = validGithubProfile(GITHUB_PROFILE_URL.trim());
    document.querySelectorAll('[data-github-link]').forEach((link) => {
      if (url) link.href = url;
      else link.removeAttribute('href');
      link.hidden = !url;
    });
    document.querySelectorAll('[data-github-available]').forEach((element) => {
      element.hidden = !url;
    });
    document.querySelectorAll('[data-github-pending]').forEach((element) => {
      element.hidden = Boolean(url);
    });
  }

  // Install event handlers before hiding fallback navigation.
  languageButtons.forEach((button) => {
    button.addEventListener('click', () => applyLanguage(button.dataset.language));
  });
  menuToggle.addEventListener('click', () => setMenuOpen(!menuOpen));
  header.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobile.matches && menuOpen) {
      menuToggle.focus();
      setMenuOpen(false);
      event.preventDefault();
    }
  });
  nav.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || event.defaultPrevented || event.button !== 0 ||
        event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !mobile.matches) return;
    const target = document.getElementById(link.hash.slice(1));
    if (target) {
      // Move focus before collapsing the navigation; keep native hash navigation.
      target.focus({ preventScroll: true });
      setMenuOpen(false);
    }
  });
  if (typeof mobile.addEventListener === 'function') {
    mobile.addEventListener('change', syncNavigation);
  } else {
    mobile.addListener(syncNavigation);
  }

  applyLanguage(DEFAULT_LANGUAGE);
  configureGithub();
  languageSwitcher.hidden = false;
  syncNavigation();
})();
