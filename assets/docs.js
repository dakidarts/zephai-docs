
(function () {
  'use strict';
  var root = document.documentElement;
  var KEY = 'zephai-docs-theme';
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.from((ctx || document).querySelectorAll(sel)); };

  function applyTheme(theme) {
    root.dataset.theme = theme;
    try { localStorage.setItem(KEY, theme); } catch (e) {}
    var btn = $('[data-theme-toggle]');
    if (btn) {
      btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
      btn.innerHTML = theme === 'dark'
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"></path></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z"></path></svg>';
    }
  }
  var toggle = $('[data-theme-toggle]');
  if (toggle) toggle.addEventListener('click', function () { applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'); });
  applyTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');

  var navOpen = false;
  function setNav(open) {
    navOpen = open;
    document.body.classList.toggle('nav-open', open);
    var btn = $('[data-nav-toggle]');
    if (btn) btn.setAttribute('aria-expanded', String(open));
  }
  var navToggle = $('[data-nav-toggle]');
  if (navToggle) navToggle.addEventListener('click', function () { setNav(!navOpen); });
  $$('[data-nav-close]').forEach(function (el) { el.addEventListener('click', function () { setNav(false); }); });
  $$('.docs-side a').forEach(function (link) { link.addEventListener('click', function () { if (window.innerWidth <= 1000) setNav(false); }); });

  var searchModal = $('#docsSearch');
  var searchInput = $('#docsSearchInput');
  var searchResults = $('#docsSearchResults');
  var searchIndex = null;
  var searchOpener = null;
  function openSearch() {
    if (!searchModal) return;
    searchOpener = document.activeElement;
    searchModal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (searchInput) { searchInput.value = ''; searchInput.focus(); }
    renderSearch('');
    loadSearchIndex();
  }
  function closeSearch() {
    if (!searchModal || searchModal.hidden) return;
    searchModal.hidden = true;
    document.body.style.overflow = '';
    if (searchOpener && searchOpener.focus) searchOpener.focus();
  }
  function loadSearchIndex() {
    if (searchIndex) return;
    fetch('search-index.json').then(function (r) { return r.json(); }).then(function (data) { searchIndex = data; renderSearch(searchInput ? searchInput.value : ''); }).catch(function () {
      if (searchResults) searchResults.innerHTML = '<p class="search-empty">Search is temporarily unavailable. Open the manual index instead.</p>';
    });
  }
  function renderSearch(query) {
    if (!searchResults) return;
    var q = query.trim().toLowerCase();
    if (!q) {
      searchResults.innerHTML = '<p class="search-hint">Type a topic, feature or error message.</p>';
      return;
    }
    if (!searchIndex) {
      searchResults.innerHTML = '<p class="search-hint">Loading…</p>';
      return;
    }
    var hits = [];
    searchIndex.forEach(function (item) {
      var haystack = (item.title + ' ' + item.group + ' ' + item.description + ' ' + item.headings.join(' ') + ' ' + item.text).toLowerCase();
      if (haystack.indexOf(q) !== -1) hits.push(item);
    });
    hits = hits.slice(0, 12);
    if (!hits.length) {
      searchResults.innerHTML = '<p class="search-empty">No matches for “' + query.replace(/[<>&]/g, '') + '”. Try “gateway”, “billing” or “deployment”.</p>';
      return;
    }
    searchResults.innerHTML = hits.map(function (item) {
      var snippet = item.description || item.headings.slice(0, 3).join(' · ');
      return '<a class="search-result" href="' + item.url + '"><strong>' + escapeHtml(item.title) + '</strong><span>' + escapeHtml(item.group) + '</span><em>' + escapeHtml(snippet) + '</em></a>';
    }).join('');
    $$('.search-result', searchResults).forEach(function (link) { link.addEventListener('click', closeSearch); });
  }
  function escapeHtml(value) {
    return String(value || '').replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  $$('[data-search-open]').forEach(function (btn) { btn.addEventListener('click', openSearch); });
  $$('[data-search-close]').forEach(function (btn) { btn.addEventListener('click', closeSearch); });
  if (searchInput) searchInput.addEventListener('input', function () { renderSearch(searchInput.value); });
  document.addEventListener('keydown', function (e) { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); } });
  document.addEventListener('keydown', function (e) { if (e.key !== 'Escape') return; closeSearch(); setNav(false); closeLightbox(); });

  var lightbox = $('#shotLightbox');
  var lightboxImage = lightbox ? $('img', lightbox) : null;
  var lightboxOpener = null;
  function openLightbox(src, alt, opener) {
    if (!lightbox || !lightboxImage) return;
    lightboxOpener = opener;
    lightboxImage.src = src;
    lightboxImage.alt = alt || '';
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lightboxOpener && lightboxOpener.focus) lightboxOpener.focus();
  }
  $$('[data-shot]').forEach(function (button) {
    button.addEventListener('click', function () { openLightbox(button.dataset.shot, button.dataset.shotAlt, button); });
  });
  if (lightbox) lightbox.addEventListener('click', function (e) { if (e.target === lightbox || e.target.closest('[data-lightbox-close]')) closeLightbox(); });

  $$('.docs-article pre').forEach(function (pre) {
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'copy-code';
    button.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="11" height="11" rx="2"></rect><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"></path></svg><span>Copy</span>';
    button.addEventListener('click', function () {
      var code = pre.querySelector('code');
      var text = code ? code.innerText : pre.innerText;
      var done = function () { button.querySelector('span').textContent = 'Copied'; setTimeout(function () { button.querySelector('span').textContent = 'Copy'; }, 1400); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done).catch(done);
      else done();
    });
    pre.appendChild(button);
  });

  if ('IntersectionObserver' in window) {
    var links = {};
    $$('.toc a').forEach(function (link) { links[link.getAttribute('href').slice(1)] = link; });
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        $$('.toc a').forEach(function (a) { a.classList.remove('is-active'); });
        var link = links[entry.target.id];
        if (link) link.classList.add('is-active');
      });
    }, { rootMargin: '-15% 0px -70% 0px' });
    $$('.docs-article h2[id], .docs-article h3[id]').forEach(function (heading) { observer.observe(heading); });
  }
})();
