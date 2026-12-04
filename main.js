(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- Mobile menu ---------- */
  var html = document.documentElement, mb = $('#mb'), menu = $('#menu');
  function setMenu(open) {
    menu.classList.toggle('open', open);
    html.classList.toggle('lock', open);
    mb.setAttribute('aria-expanded', String(open));
    mb.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  mb.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); mb.focus(); }
  });
  window.addEventListener('resize', function () { if (window.innerWidth > 1100) setMenu(false); });

  /* ---------- Offline syntax highlighter ---------- */
  var KW = {
    php: 'class|extends|public|private|protected|static|function|return|new|echo|if|else|for|isset|empty|global|array|define',
    js: 'const|let|function|return|async|await|if|throw|new|true|false'
  };
  function esc(t) { return t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function span(c, t) { return '<span class="' + c + '">' + t + '</span>'; }
  function highlight(code, lang) {
    var t = esc(code), re;
    if (lang === 'html') {
      re = /(&lt;!--[\s\S]*?--&gt;)|(&lt;\/?[a-z0-9]+)|("[^"]*")|(\b[a-z-]+(?==))/g;
      return t.replace(re, function (m, a, b, c, d) { return a ? span('c', a) : b ? span('k', b) : c ? span('s', c) : span('v', d); });
    }
    if (lang === 'css') {
      re = /(\/\*[\s\S]*?\*\/)|("[^"]*")|(\.[a-z-]+|@media)|(\b[a-z-]+(?=:))|(\d+(?:rem|px)?)/g;
      return t.replace(re, function (m, a, b, c, d, e) { return a ? span('c', a) : b ? span('s', b) : c ? span('k', c) : d ? span('v', d) : span('n', e); });
    }
    re = new RegExp('(\\/\\/.*|\\/\\*[\\s\\S]*?\\*\\/)|("[^"]*"|\'[^\']*\')|(\\$\\w+)|\\b(' + KW[lang] + ')\\b|(\\b\\d+\\b)', 'g');
    return t.replace(re, function (m, a, b, c, d, e) { return a ? span('c', a) : b ? span('s', b) : c ? span('v', c) : d ? span('k', d) : span('n', e); });
  }
  $$('pre code[data-lang]').forEach(function (el) {
    var raw = el.textContent;
    el.dataset.raw = raw;                       // exact source, used by the Copy button
    el.innerHTML = highlight(raw, el.dataset.lang).split('\n')
      .map(function (l) { return '<span class="ln">' + l + '</span>'; }).join('');
  });

  /* ---------- Code tabs (keyboard accessible) ---------- */
  var tabs = $$('.tabs button'), panes = $$('.snip');
  tabs.forEach(function (b) {
    b.id = 'tab-' + b.dataset.t;
    b.setAttribute('aria-controls', b.dataset.t);
  });
  panes.forEach(function (p) {
    p.setAttribute('role', 'tabpanel');
    p.setAttribute('aria-labelledby', 'tab-' + p.id);
  });
  function select(b, focus, userAction) {
    tabs.forEach(function (x) {
      var on = x === b;
      x.classList.toggle('on', on);
      x.setAttribute('aria-selected', String(on));
      x.tabIndex = on ? 0 : -1;
    });
    panes.forEach(function (p) { p.classList.toggle('on', p.id === b.dataset.t); });
    if (focus) b.focus();
    if (userAction && window.innerWidth <= 900) {
      var strip = b.parentNode;
      strip.scrollTo({ left: b.offsetLeft - (strip.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' });
    }
  }
  tabs.forEach(function (b, i) {
    b.addEventListener('click', function () { select(b, false, true); });
    b.addEventListener('keydown', function (e) {
      var vertical = window.innerWidth > 900, n = tabs.length, j = null;
      if (e.key === (vertical ? 'ArrowDown' : 'ArrowRight')) j = (i + 1) % n;
      else if (e.key === (vertical ? 'ArrowUp' : 'ArrowLeft')) j = (i - 1 + n) % n;
      else if (e.key === 'Home') j = 0;
      else if (e.key === 'End') j = n - 1;
      if (j !== null) { e.preventDefault(); select(tabs[j], true, true); }
    });
  });
  select(tabs[0]);

  /* ---------- Copy buttons ---------- */
  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;opacity:0;top:0';
    document.body.appendChild(ta); ta.select();
    var ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta); return ok;
  }
  $$('.bar button').forEach(function (b) {
    b.addEventListener('click', function () {
      var text = $('code', b.closest('.snip')).dataset.raw;
      var done = function (ok) {
        b.textContent = ok ? 'Copied' : 'Press Ctrl+C';
        b.classList.toggle('ok', ok);
        setTimeout(function () { b.textContent = 'Copy'; b.classList.remove('ok'); }, 1600);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallbackCopy(text)); });
      } else done(fallbackCopy(text));
    });
  });

  /* ---------- Scroll progress + active nav link ---------- */
  var prog = $('#prog'), ticking = false;
  function onScroll() {
    var h = html.scrollHeight - window.innerHeight;
    prog.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, window.scrollY / h) : 0) + ')';
    ticking = false;
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  var links = $$('#menu a'), secs = $$('main section[id]').filter(function (s) { return $('#menu a[href="#' + s.id + '"]'); });
  function spy() {
    var line = 90, cur = null;
    secs.forEach(function (s) { if (s.getBoundingClientRect().top <= line) cur = s.id; });
    if (window.innerHeight + window.scrollY >= html.scrollHeight - 4) cur = secs[secs.length - 1].id;
    links.forEach(function (a) {
      var on = a.getAttribute('href') === '#' + cur;
      a.classList.toggle('on', on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', function () { requestAnimationFrame(spy); }, { passive: true });
  spy();

  /* decorative binary texture (static, aria-hidden) */
  var bin = $('#bin');
  if (bin) {
    var seed = 7, rows = '';
    for (var r = 0; r < 5; r++) {
      var line = '';
      for (var i = 0; i < 70; i++) { seed = (seed * 1103515245 + 12345) & 0x7fffffff; line += (seed >> 16) & 1; }
      rows += '<span>' + line + '</span>';
    }
    bin.innerHTML = rows;
  }

  $('#yr').textContent = new Date().getFullYear();
})();
