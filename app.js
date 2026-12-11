/* شاشة — تطبيق أفلام مجانية */
(function () {
  'use strict';

  var I18N = {
    ar: {
      app: 'شاشة', home: 'الرئيسية', search: 'بحث', mylinks: 'روابطي', settings: 'الإعدادات',
      searchPh: 'ابحث عن فيلم…', all: 'الكل', films: 'فيلم',
      continueW: 'تابع المشاهدة', watchNow: 'شاهد الآن', details: 'التفاصيل', featured: 'مقترح لك',
      synopsis: 'القصة', year: 'السنة', runtime: 'المدة', genre: 'النوع',
      source: 'المصدر', archive: 'أرشيف الإنترنت', quality: 'الجودة', min: 'دقيقة',
      back: 'رجوع', noResults: 'ما لقينا فيلم بهذا الاسم. جرّب كلمة أخرى.',
      resumeQ: 'كنت واصل هنا', resume: 'أكمل', restart: 'من البداية',
      settingsLang: 'اللغة', settingsQuality: 'جودة التشغيل', settingsData: 'بياناتي',
      install: 'تثبيت التطبيق', installHint: 'يزيد التطبيق على شاشة الهاتف ويشتغل بلا شريط المتصفح.',
      installed: 'التطبيق مثبّت', installHow: 'من قائمة المتصفح اختر «إضافة إلى الشاشة الرئيسية».',
      clearHistory: 'مسح سجل المشاهدة', cleared: 'تم مسح السجل', confirmClear: 'تأكيد المسح؟',
      channel: 'قناتي على يوتيوب', channelSub: 'فيديوهات اختفاء',
      linksTitle: 'روابطي', linksHint: 'أضف رابط فيديو مباشر بصيغة mp4 وتشغّله هنا. التطبيق لا يأتي بأي رابط جاهز، كل ما في هذه القائمة تضيفه أنت.',
      linkName: 'اسم الفيلم', linkUrl: 'رابط الفيديو (mp4)', add: 'أضف', added: 'تمت الإضافة', deleted: 'تم الحذف',
      del: 'حذف', play: 'تشغيل', noLinks: 'ما زال ما أضفت شيئاً', badUrl: 'الرابط لازم يبدأ بـ http',
      about: 'حول التطبيق', aboutBody: 'شاشة تطبيق لمشاهدة أفلام كلاسيكية مجانية قانونياً. كل الأفلام في المكتبة ملكية عامة ومتاحة للبث من أرشيف الإنترنت.',
      offline: 'تحتاج اتصالاً بالإنترنت لتشغيل الفيلم', playError: 'تعذّر تشغيل الفيلم. جرّب الجودة الأخرى أو افتحه على أرشيف الإنترنت.',
      tryOther: 'جرّب الجودة الأخرى', openArchive: 'افتح على أرشيف الإنترنت',
      low: 'اقتصادي', high: 'عالي', langAr: 'العربية', langEn: 'English',
      version: 'الإصدار', allFilms: 'كل الأفلام', results: 'النتائج',
      azAll: 'من أ إلى ي', more: 'شوف المزيد', letter: 'حرف', filmsInLetter: 'فيلم يبدأ بهذا الحرف',
      films: 'أفلام', series: 'مسلسلات', seriesCount: 'مسلسل', episodes: 'حلقة', episode: 'الحلقة',
      epList: 'الحلقات', nextEp: 'الحلقة التالية', prevEp: 'الحلقة السابقة'
    },
    en: {
      app: 'Shasha', home: 'Home', search: 'Search', mylinks: 'My links', settings: 'Settings',
      searchPh: 'Search a film…', all: 'All', films: 'films',
      continueW: 'Continue watching', watchNow: 'Watch now', details: 'Details', featured: 'Featured',
      synopsis: 'Story', year: 'Year', runtime: 'Runtime', genre: 'Genre',
      source: 'Source', archive: 'Internet Archive', quality: 'Quality', min: 'min',
      back: 'Back', noResults: 'No film with that name. Try another word.',
      resumeQ: 'You stopped here', resume: 'Resume', restart: 'From the start',
      settingsLang: 'Language', settingsQuality: 'Playback quality', settingsData: 'My data',
      install: 'Install app', installHint: 'Adds the app to your home screen and hides the browser bar.',
      installed: 'App installed', installHow: 'From the browser menu choose "Add to Home screen".',
      clearHistory: 'Clear watch history', cleared: 'History cleared', confirmClear: 'Tap again to confirm',
      channel: 'My YouTube channel', channelSub: 'Ikhtifa videos',
      linksTitle: 'My links', linksHint: 'Add a direct mp4 video link and play it here. The app ships with none of these; you add them all yourself.',
      linkName: 'Film name', linkUrl: 'Video link (mp4)', add: 'Add', added: 'Added', deleted: 'Deleted',
      del: 'Delete', play: 'Play', noLinks: 'You have not added anything yet', badUrl: 'Link must start with http',
      about: 'About', aboutBody: 'Shasha is an app for watching classic films that are legally free. Every film in the library is public domain and streamed from the Internet Archive.',
      offline: 'You need a connection to play the film', playError: 'This film would not play. Try the other quality or open it on the Internet Archive.',
      tryOther: 'Try the other quality', openArchive: 'Open on Internet Archive',
      low: 'Data saver', high: 'High', langAr: 'العربية', langEn: 'English',
      version: 'Version', allFilms: 'All films', results: 'Results',
      azAll: 'A to Z', more: 'Show more', letter: 'Letter', filmsInLetter: 'films starting with this letter',
      films: 'Films', series: 'Series', seriesCount: 'series', episodes: 'episodes', episode: 'Episode',
      epList: 'Episodes', nextEp: 'Next episode', prevEp: 'Previous episode'
    }
  };
  var GENRE_EN = { 'رعب': 'Horror', 'نوار': 'Noir', 'صامت': 'Silent', 'خيال علمي': 'Sci-Fi', 'كوميديا': 'Comedy',
    'دراما': 'Drama', 'مغامرة': 'Adventure', 'وثائقي': 'Documentary', 'رسوم متحركة': 'Animation', 'إثارة': 'Thriller', 'غربي': 'Western', 'جريمة': 'Crime' };
  var CHANNEL = 'https://www.youtube.com/@ikhtifa';
  var VERSION = '1.2.0';

  var S = {
    lang: 'ar', quality: 'low', filter: 'all', q: '',
    cat: null, bySlug: {}, history: [], links: [], installEvt: null,
    mode: 'films', series: [], serBySlug: {}, sf: 'all'
  };

  function ls(k, v) {
    try {
      if (v === undefined) { var raw = localStorage.getItem(k); return raw ? JSON.parse(raw) : null; }
      localStorage.setItem(k, JSON.stringify(v)); return v;
    } catch (e) { return null; }
  }
  function loadPrefs() {
    var p = ls('shasha.prefs') || {};
    S.lang = p.lang === 'en' ? 'en' : 'ar';
    S.quality = p.quality === 'high' ? 'high' : 'low';
    S.mode = p.mode === 'series' ? 'series' : 'films';
    S.history = ls('shasha.history') || [];
    S.links = ls('shasha.links') || [];
  }
  function savePrefs() { ls('shasha.prefs', { lang: S.lang, quality: S.quality, mode: S.mode }); }
  function t(k) { return (I18N[S.lang] && I18N[S.lang][k]) || I18N.ar[k] || k; }

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function fmtTime(sec) {
    sec = Math.max(0, Math.floor(sec || 0));
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    function p(n) { return n < 10 ? '0' + n : '' + n; }
    return (h ? h + ':' + p(m) : m) + ':' + p(s);
  }
  function title(f) { return S.lang === 'en' ? f.en : f.ar; }
  function syn(f) { return (S.lang === 'en' && f.synEn) ? f.synEn : f.syn; }
  function genreName(g) { return S.lang === 'en' ? (GENRE_EN[g] || g) : g; }
  function poster(f) { return f.poster || ''; }
  function posKey(id) { return 'shasha.pos.' + id; }
  function getPos(id) { var v = ls(posKey(id)); return v && v.t ? v : null; }
  function setPos(id, time, dur) { ls(posKey(id), { t: Math.floor(time), d: Math.floor(dur || 0), at: Date.now() }); }
  function clearPos(id) { try { localStorage.removeItem(posKey(id)); } catch (e) { } }
  function pushHistory(f) {
    S.history = S.history.filter(function (h) { return h.id !== f.slug; });
    S.history.unshift({ id: f.slug, at: Date.now() });
    S.history = S.history.slice(0, 24);
    ls('shasha.history', S.history);
  }
  function toast(msg) {
    var el = document.getElementById('toast');
    el.textContent = msg; el.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.classList.remove('show'); }, 2200);
  }
  function svg(p) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + p + '</svg>'; }
  var ICON = {
    play: svg('<path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none"/>'),
    home: svg('<path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V20h13V9.5"/>'),
    search: svg('<circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 4 4"/>'),
    link: svg('<path d="M10 13.5a4 4 0 0 0 5.7 0l2.8-2.8a4 4 0 1 0-5.7-5.7L11.4 6"/><path d="M14 10.5a4 4 0 0 0-5.7 0l-2.8 2.8a4 4 0 1 0 5.7 5.7l1.4-1.4"/>'),
    gear: svg('<circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2 2 2 0 1 1-4 0 1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3 15a2 2 0 1 1 0-4 1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 10 4.1a2 2 0 1 1 4 0 1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 21 11a2 2 0 1 1 0 4z"/>'),
    back: svg('<path d="M15 5l-7 7 7 7"/>'),
    ext: svg('<path d="M14 4h6v6"/><path d="M20 4 11 13"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),
    trash: svg('<path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6 7l1 13h10l1-13"/>'),
    download: svg('<path d="M12 4v11"/><path d="m7 11 5 5 5-5"/><path d="M5 20h14"/>')
  };

  function renderTabs(active) {
    var tabs = [
      ['#/', 'home', t('home')],
      ['#/search', 'search', t('search')],
      ['#/links', 'link', t('mylinks')],
      ['#/settings', 'gear', t('settings')]
    ];
    document.getElementById('tabbar').innerHTML = tabs.map(function (x) {
      return '<a href="' + x[0] + '"' + (active === x[1] ? ' aria-current="page"' : '') + '>' + ICON[x[1]] + '<span>' + esc(x[2]) + '</span></a>';
    }).join('');
  }
  function topbar(inner) { document.getElementById('topbar').innerHTML = inner; }
  function brandBar(extra) {
    return '<div class="brand"><span class="mark">' + ICON.play + '</span>' + esc(t('app')) + '</div><div class="spacer"></div>' + (extra || '');
  }
  function backBar(titleText, extra) {
    return '<button class="iconbtn" id="backbtn" aria-label="' + esc(t('back')) + '">' + ICON.back + '</button>' +
      '<div class="title">' + esc(titleText) + '</div>' + (extra || '');
  }
  function wireBack() {
    var b = document.getElementById('backbtn');
    if (b) b.onclick = function () { if (history.length > 1) history.back(); else location.hash = '#/'; };
  }


  var ACCENT = { 'رعب': '#a33a33', 'نوار': '#8a6f45', 'صامت': '#5f6d7e', 'خيال علمي': '#2b6f8f',
    'كوميديا': '#b07f1e', 'دراما': '#7b4a70', 'مغامرة': '#357a58', 'وثائقي': '#4d6272',
    'رسوم متحركة': '#b0631f', 'إثارة': '#8a3556', 'غربي': '#8a5a38', 'جريمة': '#556070' };
  var LETTERS = 'ابتثجحخدذرزسشصضطظعغفقكلمنهوي';
  var HOME_LIMIT = 60, PAGE = 48;
  function idxOf(str) {
    var s = (str || '').trim();
    if (/^[A-Za-z0-9]/.test(s)) return 'EN';
    s = s.replace(/^ال/, '');
    var ch = s.charAt(0);
    var m = { '\u0623': '\u0627', '\u0625': '\u0627', '\u0622': '\u0627', '\u0671': '\u0627', '\u0629': '\u062a', '\u0649': '\u064a' };
    return m[ch] || ch;
  }
  function idxLetter(f) { return idxOf(title(f)); }
  function letterCounts() {
    var c = {};
    S.cat.forEach(function (f) { var L = idxLetter(f); c[L] = (c[L] || 0) + 1; });
    return c;
  }
  function letterStrip() {
    var counts = letterCounts();
    var html = '<div class="azbar"><a class="azbtn" href="#/az">' + esc(t('azAll')) + '</a>';
    LETTERS.split('').forEach(function (c) { if (counts[c]) html += '<a class="azl" href="#/a/' + encodeURIComponent(c) + '">' + esc(c) + '</a>'; });
    if (counts['EN']) html += '<a class="azl" href="#/a/EN">EN</a>';
    return html + '</div>';
  }

  function cssPoster(f) {
    var acc = ACCENT[f.genres[0]] || '#3a4756';
    return '<div class="cp" style="--acc:' + acc + '">' +
      '<span class="cp-g">' + esc(genreName(f.genres[0])) + '</span>' +
      '<span class="cp-t">' + esc(title(f)) + '</span>' +
      '<span class="cp-y">' + f.year + '</span></div>';
  }
  function card(f) {
    var p = getPos(f.slug);
    var pct = p && p.d ? Math.min(100, Math.round(100 * p.t / p.d)) : 0;
    return '<a class="card" href="#/f/' + f.slug + '">' +
      '<div class="thumb">' + (poster(f) ? '<img loading="lazy" src="' + poster(f) + '" alt="' + esc(title(f)) + '">' : cssPoster(f)) +
      (poster(f) ? '<span class="badge">' + esc(genreName(f.genres[0])) + '</span>' : '') +
      (pct > 1 ? '<div class="prog"><i style="width:' + pct + '%"></i></div>' : '') + '</div>' +
      '<div class="meta"><div class="t">' + esc(title(f)) + '</div><div class="y"><span>' + f.year + '</span><span>·</span><span>' + f.runtime + ' ' + esc(t('min')) + '</span></div></div>' +
      '</a>';
  }

  function modeSwitch() {
    return '<div class="seg modeseg" style="margin-top:10px">' +
      '<button data-mode="films" aria-pressed="' + (S.mode === 'films') + '">' + esc(t('films')) + '</button>' +
      '<button data-mode="series" aria-pressed="' + (S.mode === 'series') + '">' + esc(t('series')) + '</button></div>';
  }
  function wireMode() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-mode]'), function (b) {
      b.onclick = function () { S.mode = b.getAttribute('data-mode'); savePrefs(); route(); window.scrollTo(0, 0); };
    });
  }

  function seriesCard(s) {
    var acc = ACCENT[s.g] || '#3a4756';
    var nm = S.lang === 'en' ? s.en : s.ar;
    return '<a class="card" href="#/s/' + s.slug + '">' +
      '<div class="thumb"><div class="cp" style="--acc:' + acc + '">' +
      '<span class="cp-g">' + esc(genreName(s.g)) + '</span>' +
      '<span class="cp-t">' + esc(nm) + '</span>' +
      '<span class="cp-y">' + s.n + ' ' + esc(t('episodes')) + '</span></div></div>' +
      '<div class="meta"><div class="t">' + esc(nm) + '</div><div class="y"><span>' + s.n + ' ' + esc(t('episodes')) + '</span></div></div></a>';
  }

  function viewSeriesHome() {
    topbar(brandBar('<button class="iconbtn" id="goSettings" aria-label="' + esc(t('settings')) + '">' + ICON.gear + '</button>'));
    var list = S.series.slice();
    var counts = {};
    list.forEach(function (x) { var L = idxOf(S.lang === 'en' ? x.en : x.ar); counts[L] = (counts[L] || 0) + 1; });
    var letters = LETTERS.split('').filter(function (c) { return counts[c]; });
    var strip = '<div class="azbar"><button class="azbtn" data-sf="all" aria-pressed="' + (S.sf === 'all') + '">' + esc(t('all')) + '</button>';
    letters.forEach(function (c) { strip += '<button class="azl" data-sf="' + esc(c) + '" aria-pressed="' + (S.sf === c) + '">' + esc(c) + '</button>'; });
    strip += '</div>';
    var shown = S.sf === 'all' ? list : list.filter(function (x) { return idxOf(S.lang === 'en' ? x.en : x.ar) === S.sf; });
    var totalEps = list.reduce(function (a, x) { return a + x.n; }, 0);
    var html = modeSwitch() + strip +
      '<div class="section"><div class="section-head"><h2>' + esc(t('series')) + '</h2><span class="count">' + shown.length + ' ' + esc(t('seriesCount')) + ' · ' + totalEps + ' ' + esc(t('episodes')) + '</span></div><div class="grid">' + shown.map(seriesCard).join('') + '</div></div>';
    document.getElementById('view').innerHTML = html;
    renderTabs('home');
    wireMode();
    document.getElementById('goSettings').onclick = function () { location.hash = '#/settings'; };
    Array.prototype.forEach.call(document.querySelectorAll('[data-sf]'), function (b) {
      b.onclick = function () { S.sf = b.getAttribute('data-sf'); viewSeriesHome(); };
    });
  }

  function viewHome() {
    if (S.mode === 'series') return viewSeriesHome();
    var list = S.cat.slice();
    var hist = S.history.map(function (h) { return S.bySlug[h.id]; }).filter(Boolean).slice(0, 10);
    var top = list.slice(0, Math.min(40, list.length));
    var feat = top[Math.floor(Math.random() * top.length)];
    topbar(brandBar('<button class="iconbtn" id="goSettings" aria-label="' + esc(t('settings')) + '">' + ICON.gear + '</button>'));
    var genres = {};
    list.forEach(function (f) { f.genres.forEach(function (g) { genres[g] = (genres[g] || 0) + 1; }); });
    var chips = ['<button class="chip" data-g="all" aria-pressed="' + (S.filter === 'all') + '">' + esc(t('all')) + '</button>']
      .concat(Object.keys(genres).sort(function (a, b) { return genres[b] - genres[a]; }).map(function (g) {
        return '<button class="chip" data-g="' + esc(g) + '" aria-pressed="' + (S.filter === g) + '">' + esc(genreName(g)) + '</button>';
      }));
    var filtered = S.filter === 'all' ? list : list.filter(function (f) { return f.genres.indexOf(S.filter) >= 0; });
    filtered.sort(function (a, b) { return (b.hot || 0) - (a.hot || 0) || (b.dl || 0) - (a.dl || 0); });
    var html = modeSwitch();
    html += '<div class="hero">' + (poster(feat) ? '<img class="bg" src="' + poster(feat) + '" alt="">' : '') +
      '<div class="veil"></div><div class="inner"><div class="kicker">' + esc(t('featured')) + '</div>' +
      '<h1>' + esc(title(feat)) + '</h1><div class="sub"><span>' + feat.year + '</span><span class="dot">·</span><span>' + feat.runtime + ' ' + esc(t('min')) + '</span><span class="dot">·</span><span>' + esc(feat.genres.map(genreName).join(' · ')) + '</span></div>' +
      '<div class="actions"><a class="btn primary" href="#/p/' + feat.slug + '">' + ICON.play + esc(t('watchNow')) + '</a>' +
      '<a class="btn ghost" href="#/f/' + feat.slug + '">' + esc(t('details')) + '</a></div></div></div>';
    if (hist.length) {
      html += '<div class="section"><div class="section-head"><h2>' + esc(t('continueW')) + '</h2></div><div class="hrow">' +
        hist.map(function (f) {
          var p = getPos(f.slug); var pct = p && p.d ? Math.min(100, Math.round(100 * p.t / p.d)) : 0;
          return '<a class="hcard" href="#/p/' + f.slug + '"><div class="thumb">' + (poster(f) ? '<img loading="lazy" src="' + poster(f) + '" alt="">' : cssPoster(f)) +
            (pct ? '<div class="prog"><i style="width:' + pct + '%"></i></div>' : '') + '</div><div class="t">' + esc(title(f)) + '</div></a>';
        }).join('') + '</div></div>';
    }
    html += '<div class="chips" id="chips">' + chips.join('') + '</div>';
    html += letterStrip();
    html += '<div class="section"><div class="section-head"><h2>' + esc(S.filter === 'all' ? t('allFilms') : genreName(S.filter)) + '</h2><span class="count">' + filtered.length + ' ' + esc(t('films')) + '</span></div><div class="grid" id="homegrid">' + filtered.slice(0, HOME_LIMIT).map(card).join('') + '</div>' +
      (filtered.length > HOME_LIMIT ? '<button class="btn ghost block" id="moreHome" style="margin-top:14px">' + esc(t('more')) + ' (' + (filtered.length - HOME_LIMIT) + ')</button>' : '') + '</div>';
    html += '<div class="section"><a href="' + CHANNEL + '" target="_blank" rel="noopener" style="display:flex;align-items:center;gap:12px;padding:14px;border:1px solid var(--line);border-radius:14px;background:var(--surface)">' +
      '<span style="width:38px;height:38px;border-radius:11px;background:linear-gradient(160deg,#1c2534,#0f151e);border:1px solid var(--line2);display:grid;place-items:center;flex:0 0 auto">' + ICON.play + '</span>' +
      '<span style="min-width:0"><span style="display:block;font-size:14px;font-weight:800">' + esc(t('channel')) + '</span><span style="display:block;font-size:12px;color:var(--muted2)">' + esc(t('channelSub')) + ' · youtube.com/@ikhtifa</span></span>' +
      '<span style="margin-inline-start:auto;color:var(--gold);width:18px">' + ICON.ext + '</span></a></div>';
    document.getElementById('view').innerHTML = html;
    renderTabs('home');
    wireMode();
    document.getElementById('goSettings').onclick = function () { location.hash = '#/settings'; };
    document.getElementById('chips').addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b) return;
      S.filter = b.getAttribute('data-g'); viewHome(); window.scrollTo(0, 0);
    });
    var mh = document.getElementById('moreHome');
    if (mh) mh.onclick = function () {
      var g = document.getElementById('homegrid');
      var from = g.children.length;
      g.insertAdjacentHTML('beforeend', filtered.slice(from, from + HOME_LIMIT).map(card).join(''));
      if (g.children.length >= filtered.length) mh.remove(); else mh.textContent = t('more') + ' (' + (filtered.length - g.children.length) + ')';
    };
  }

  function viewSearch() {
    topbar(brandBar());
    document.getElementById('view').innerHTML =
      '<div class="searchwrap" style="margin-top:6px">' + ICON.search + '<input class="search" id="q" placeholder="' + esc(t('searchPh')) + '" value="' + esc(S.q) + '" autocomplete="off"></div>' +
      '<div id="results"></div>';
    renderTabs('search');
    var inp = document.getElementById('q');
    function paint() {
      var q = inp.value.trim().toLowerCase();
      S.q = inp.value;
      var list = S.cat.filter(function (f) {
        return !q || (f.ar + ' ' + f.en + ' ' + f.year + ' ' + f.genres.join(' ') + ' ' + (f.synEn || '')).toLowerCase().indexOf(q) >= 0;
      });
      list.sort(function (a, b) { return b.year - a.year; });
      var sers = S.series.filter(function (x) {
        return !q || ((x.ar || '') + ' ' + x.en + ' ' + x.g).toLowerCase().indexOf(q) >= 0;
      });
      var out = '';
      if (sers.length) out += '<div class="section"><div class="section-head"><h2>' + esc(t('series')) + '</h2><span class="count">' + sers.length + ' ' + esc(t('seriesCount')) + '</span></div><div class="grid">' + sers.slice(0, 12).map(seriesCard).join('') + '</div></div>';
      if (list.length) out += '<div class="section"><div class="section-head"><h2>' + esc(t('films')) + '</h2><span class="count">' + list.length + ' ' + esc(t('films')) + '</span></div><div class="grid">' + list.slice(0, 60).map(card).join('') + '</div></div>';
      document.getElementById('results').innerHTML = out || ('<div class="empty"><div class="big">🔍</div>' + esc(t('noResults')) + '</div>');
    }
    inp.addEventListener('input', paint);
    paint();
    setTimeout(function () { inp.focus(); }, 60);
  }

  function viewDetail(slug) {
    var f = S.bySlug[slug];
    if (!f) { location.hash = '#/'; return; }
    topbar(backBar(t('details')));
    var v = S.quality === 'high' ? f.variants[f.variants.length - 1] : f.variants[0];
    var p = getPos(f.slug);
    var html = '<div class="detail-hero">' + (poster(f) ? '<img class="bg" src="' + poster(f) + '" alt="">' : '') + '<div class="veil"></div>' +
      '<div class="row"><div class="poster">' + (poster(f) ? '<img src="' + poster(f) + '" alt="' + esc(title(f)) + '">' : '') + '</div>' +
      '<div style="min-width:0"><h1>' + esc(title(f)) + '</h1><div class="en">' + esc(S.lang === 'en' ? f.ar : f.en) + '</div>' +
      '<div class="facts"><span class="pill">' + f.year + '</span><span class="pill">' + f.runtime + ' ' + esc(t('min')) + '</span>' + f.genres.map(function (g) { return '<span class="pill">' + esc(genreName(g)) + '</span>'; }).join('') + '</div></div></div></div>';
    html += '<div class="detail-body">';
    if (p && p.t > 20) html += '<div class="resume" style="margin:0 0 14px"><span>' + esc(t('resumeQ')) + ' ' + fmtTime(p.t) + '</span><span class="spacer"></span><a class="btn primary" href="#/p/' + f.slug + '">' + esc(t('resume')) + '</a></div>';
    html += '<a class="btn primary block" href="#/p/' + f.slug + '" style="height:48px;font-size:15.5px">' + ICON.play + esc(t('watchNow')) + '</a>';
    html += '<div class="section"><div class="section-head"><h2>' + esc(t('synopsis')) + '</h2></div><p class="syn">' + esc(syn(f)) + '</p></div>';
    html += '<div class="rows"><div class="rowi"><span class="lbl">' + esc(t('year')) + '</span><span class="val">' + f.year + '</span></div>' +
      '<div class="rowi"><span class="lbl">' + esc(t('runtime')) + '</span><span class="val">' + f.runtime + ' ' + esc(t('min')) + '</span></div>' +
      '<div class="rowi"><span class="lbl">' + esc(t('genre')) + '</span><span class="val">' + esc(f.genres.map(genreName).join(' · ')) + '</span></div>' +
      '<div class="rowi"><span class="lbl">' + esc(t('quality')) + '</span><span class="val"><a href="#/settings">' + esc(v.label === 'عالي' ? t('high') : t('low')) + ' · ' + Math.round(v.size / 1048576) + ' MB</a></span></div>' +
      '<div class="rowi"><span class="lbl">' + esc(t('source')) + '</span><span class="val"><a href="' + f.itemUrl + '" target="_blank" rel="noopener">' + esc(t('archive')) + ICON.ext + '</a></span></div></div>';
    html += '<p class="note">' + esc(t('aboutBody')) + '</p></div>';
    document.getElementById('view').innerHTML = html;
    renderTabs('home');
    wireBack();
  }

  function viewPlayer(slug) {
    var f = S.bySlug[slug];
    if (!f) { location.hash = '#/'; return; }
    var v = S.quality === 'high' ? f.variants[f.variants.length - 1] : f.variants[0];
    var other = f.variants.length > 1 ? (S.quality === 'high' ? f.variants[0] : f.variants[f.variants.length - 1]) : null;
    topbar(backBar(title(f)));
    document.getElementById('view').innerHTML =
      '<div class="player"><div class="videobox" style="background-image:url(\'' + poster(f) + '\')"><video id="v" controls playsinline preload="metadata" src="' + v.url + '"></video>' +
      '<button class="bigplay" id="bigplay" aria-label="' + esc(t('watchNow')) + '">' + ICON.play + '</button></div>' +
      '<div class="ptitle"><div class="t">' + esc(title(f)) + '</div><a class="iconbtn" href="' + f.itemUrl + '" target="_blank" rel="noopener" aria-label="' + esc(t('openArchive')) + '">' + ICON.ext + '</a></div></div>' +
      '<div id="resumeBar"></div>' +
      '<div class="pinfo">' + esc(title(f)) + ' · ' + f.year + ' · ' + f.runtime + ' ' + esc(t('min')) + ' · ' + esc(v.label === 'عالي' ? t('high') : t('low')) +
      '<br><span style="color:var(--muted2)">' + esc(t('archive')) + ' · ' + esc(f.genres.map(genreName).join(' · ')) + '</span></div>';
    renderTabs('home');
    wireBack();
    var video = document.getElementById('v');
    var bp = document.getElementById('bigplay');
    if (bp) {
      bp.onclick = function () { video.play().catch(function () { }); };
      video.addEventListener('play', function () { bp.classList.add('gone'); });
      video.addEventListener('pause', function () { if (!video.ended) bp.classList.remove('gone'); });
    }
    var saved = getPos(f.slug);
    var lastSave = 0;
    pushHistory(f);
    video.addEventListener('loadedmetadata', function () {
      if (saved && saved.t > 20 && (!saved.d || saved.t < saved.d - 30)) {
        document.getElementById('resumeBar').innerHTML = '<div class="resume"><span>' + esc(t('resumeQ')) + '</span><span class="spacer"></span>' +
          '<button class="btn primary" id="doResume">' + esc(t('resume')) + ' ' + fmtTime(saved.t) + '</button>' +
          '<button class="btn ghost" id="doRestart">' + esc(t('restart')) + '</button></div>';
        document.getElementById('doResume').onclick = function () {
          video.currentTime = saved.t; video.play().catch(function () { });
          document.getElementById('resumeBar').innerHTML = '';
        };
        document.getElementById('doRestart').onclick = function () {
          video.currentTime = 0; clearPos(f.slug);
          document.getElementById('resumeBar').innerHTML = '';
        };
      }
    });
    video.addEventListener('timeupdate', function () {
      var now = Date.now();
      if (now - lastSave > 5000 && video.duration) { lastSave = now; setPos(f.slug, video.currentTime, video.duration); }
    });
    video.addEventListener('ended', function () { clearPos(f.slug); });
    video.addEventListener('error', function () {
      document.getElementById('resumeBar').innerHTML = '<div class="resume" style="border-color:rgba(216,83,79,.5);background:rgba(216,83,79,.12);color:#ffc9c7">' +
        '<span>' + esc(t('playError')) + '</span><span class="spacer"></span>' +
        (other ? '<button class="btn ghost" id="altQ">' + esc(t('tryOther')) + '</button>' : '') +
        '<a class="btn ghost" href="' + f.itemUrl + '" target="_blank" rel="noopener">' + esc(t('openArchive')) + '</a></div>';
      var b = document.getElementById('altQ');
      if (b) b.onclick = function () { S.quality = S.quality === 'high' ? 'low' : 'high'; savePrefs(); viewPlayer(slug); };
    });
  }

  function viewSettings() {
    topbar(backBar(t('settings')));
    var html = '<div class="set-group"><h3>' + esc(t('settingsLang')) + '</h3><div class="seg">' +
      '<button data-lang="ar" aria-pressed="' + (S.lang === 'ar') + '">العربية</button>' +
      '<button data-lang="en" aria-pressed="' + (S.lang === 'en') + '">English</button></div></div>';
    html += '<div class="set-group"><h3>' + esc(t('settingsQuality')) + '</h3><div class="seg">' +
      '<button data-q="low" aria-pressed="' + (S.quality === 'low') + '">' + esc(t('low')) + '</button>' +
      '<button data-q="high" aria-pressed="' + (S.quality === 'high') + '">' + esc(t('high')) + '</button></div>' +
      '<p class="hint">' + esc(S.lang === 'en' ? 'Data saver streams a smaller file, about 300 to 500 MB per film. High uses the biggest copy available.' : 'الاقتصادي كيبث ملف أصغر، تقريباً 300 حتى 500 ميغا للفيلم. العالي كيستعمل أكبر نسخة متوفرة.') + '</p></div>';
    html += '<div class="set-group"><h3>' + esc(t('install')) + '</h3><div style="padding:0 14px 14px"><button class="btn primary block" id="installBtn"' + (S.installEvt ? '' : ' disabled') + '>' + ICON.download + esc(S.installEvt ? t('install') : t('installed')) + '</button>' +
      '<p class="hint" style="padding:10px 0 0">' + esc(S.installEvt ? t('installHint') : t('installHow')) + '</p></div></div>';
    html += '<div class="set-group"><h3>' + esc(t('settingsData')) + '</h3><div style="padding:0 14px 14px">' +
      '<button class="btn danger block" id="clearBtn">' + ICON.trash + esc(t('clearHistory')) + '</button></div></div>';
    html += '<div class="set-group"><h3>' + esc(t('channel')) + '</h3><div style="padding:0 14px 14px"><a class="btn ghost block" href="' + CHANNEL + '" target="_blank" rel="noopener">' + ICON.ext + esc(t('channel')) + '</a></div></div>';
    html += '<div class="set-group"><h3>' + esc(t('about')) + '</h3><p class="hint">' + esc(t('aboutBody')) + '</p>' +
      '<p class="hint">' + esc(t('version')) + ' ' + VERSION + ' · ' + S.cat.length + ' ' + esc(t('films')) + '</p></div>';
    document.getElementById('view').innerHTML = html;
    renderTabs('settings');
    wireBack();
    Array.prototype.forEach.call(document.querySelectorAll('[data-lang]'), function (b) {
      b.onclick = function () {
        S.lang = b.getAttribute('data-lang'); savePrefs();
        document.documentElement.lang = S.lang; document.documentElement.dir = S.lang === 'ar' ? 'rtl' : 'ltr';
        viewSettings();
      };
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-q]'), function (b) {
      b.onclick = function () { S.quality = b.getAttribute('data-q'); savePrefs(); viewSettings(); };
    });
    var ib = document.getElementById('installBtn');
    if (ib) ib.onclick = function () {
      if (!S.installEvt) return;
      S.installEvt.prompt();
      S.installEvt.userChoice.then(function () { S.installEvt = null; viewSettings(); });
    };
    var cb = document.getElementById('clearBtn');
    cb.onclick = function () {
      if (cb.dataset.armed === '1') {
        S.history = []; ls('shasha.history', []);
        S.cat.forEach(function (f) { clearPos(f.slug); });
        cb.dataset.armed = ''; toast(t('cleared')); viewSettings();
      } else {
        cb.dataset.armed = '1'; cb.textContent = t('confirmClear');
        setTimeout(function () { if (document.body.contains(cb)) { cb.dataset.armed = ''; cb.innerHTML = ICON.trash + esc(t('clearHistory')); } }, 3200);
      }
    };
  }

  function viewLinks() {
    topbar(backBar(t('linksTitle')));
    var html = '<div class="set-group" style="margin-top:14px"><h3>' + esc(t('add')) + '</h3><div style="padding:0 14px 14px">' +
      '<input class="input" id="lnName" placeholder="' + esc(t('linkName')) + '">' +
      '<input class="input" id="lnUrl" placeholder="' + esc(t('linkUrl')) + '" inputmode="url" dir="ltr">' +
      '<button class="btn primary block" id="addLink">+ ' + esc(t('add')) + '</button>' +
      '<p class="hint" style="padding:10px 0 0">' + esc(t('linksHint')) + '</p></div></div>';
    if (S.links.length) {
      html += '<div class="set-group"><h3>' + esc(t('linksTitle')) + ' · ' + S.links.length + '</h3>' +
        S.links.map(function (l) {
          return '<div class="linkitem"><div style="flex:1;min-width:0"><div class="nm">' + esc(l.name) + '</div><div class="u">' + esc(l.url) + '</div></div>' +
            '<a class="btn ghost" style="height:34px;padding:0 12px;font-size:13px" href="#/l/' + l.id + '">' + esc(t('play')) + '</a>' +
            '<button class="iconbtn" data-del="' + l.id + '" aria-label="' + esc(t('del')) + '">' + ICON.trash + '</button></div>';
        }).join('') + '</div>';
    } else {
      html += '<div class="empty"><div class="big">🔗</div>' + esc(t('noLinks')) + '</div>';
    }
    document.getElementById('view').innerHTML = html;
    renderTabs('mylinks');
    wireBack();
    document.getElementById('addLink').onclick = function () {
      var n = document.getElementById('lnName').value.trim();
      var u = document.getElementById('lnUrl').value.trim();
      if (!/^https?:\/\//i.test(u)) { toast(t('badUrl')); return; }
      var id = 'l' + Date.now().toString(36);
      S.links.unshift({ id: id, name: n || u.split('/').pop(), url: u, at: Date.now() });
      ls('shasha.links', S.links); toast(t('added')); viewLinks();
    };
    Array.prototype.forEach.call(document.querySelectorAll('[data-del]'), function (b) {
      b.onclick = function () {
        S.links = S.links.filter(function (l) { return l.id !== b.getAttribute('data-del'); });
        ls('shasha.links', S.links); toast(t('deleted')); viewLinks();
      };
    });
  }

  function viewUserLink(id) {
    var l = S.links.filter(function (x) { return x.id === id; })[0];
    if (!l) { location.hash = '#/links'; return; }
    topbar(backBar(l.name));
    document.getElementById('view').innerHTML = '<div class="player"><video id="v" controls playsinline preload="metadata" src="' + esc(l.url) + '"></video>' +
      '<div class="ptitle"><div class="t">' + esc(l.name) + '</div></div></div>' +
      '<div class="pinfo" style="direction:ltr;text-align:start;word-break:break-all">' + esc(l.url) + '</div>';
    renderTabs('mylinks');
    wireBack();
  }


  function viewAZ() {
    topbar(backBar(t('azAll')));
    var counts = letterCounts();
    var html = '<div class="section" style="margin-top:14px"><div class="section-head"><h2>' + esc(t('azAll')) + '</h2><span class="count">' + S.cat.length + ' ' + esc(t('films')) + '</span></div><div class="azgrid">';
    LETTERS.split('').forEach(function (c) {
      if (counts[c]) html += '<a class="aztile" href="#/a/' + encodeURIComponent(c) + '"><span class="l">' + esc(c) + '</span><span class="n">' + counts[c] + '</span></a>';
    });
    if (counts['EN']) html += '<a class="aztile" href="#/a/EN"><span class="l">EN</span><span class="n">' + counts['EN'] + '</span></a>';
    html += '</div></div>';
    document.getElementById('view').innerHTML = html;
    renderTabs('home');
    wireBack();
  }

  function viewLetter(L) {
    var list = S.cat.filter(function (f) { return idxLetter(f) === L; });
    list.sort(function (a, b) { return title(a).localeCompare(title(b), 'ar'); });
    topbar(backBar(L === 'EN' ? 'A-Z' : t('letter') + ' ' + L));
    var shown = PAGE;
    document.getElementById('view').innerHTML = '<div class="section" style="margin-top:14px"><div class="section-head"><h2>' + esc(L === 'EN' ? 'A-Z' : L) + '</h2><span class="count">' + list.length + ' ' + esc(t('films')) + '</span></div><div class="grid" id="lgrid"></div><button class="btn ghost block" id="moreL" style="margin-top:14px"></button></div>';
    renderTabs('home');
    wireBack();
    var grid = document.getElementById('lgrid'), btn = document.getElementById('moreL');
    function paint() {
      grid.innerHTML = list.slice(0, shown).map(card).join('');
      if (list.length > shown) { btn.style.display = ''; btn.textContent = t('more') + ' (' + (list.length - shown) + ')'; }
      else { btn.style.display = 'none'; }
    }
    btn.onclick = function () { shown += PAGE; paint(); };
    paint();
  }


  function viewSeries(slug) {
    var x = S.serBySlug[slug];
    if (!x) { location.hash = '#/'; return; }
    var nm = S.lang === 'en' ? x.en : x.ar;
    topbar(backBar(t('series')));
    var acc = ACCENT[x.g] || '#3a4756';
    var html = '<div class="detail-hero"><div class="veil" style="background:linear-gradient(180deg,rgba(10,13,18,.35),rgba(10,13,18,.9) 72%,var(--bg))"></div>' +
      '<div class="row"><div class="poster" style="position:relative"><div class="cp" style="--acc:' + acc + '"><span class="cp-g">' + esc(genreName(x.g)) + '</span><span class="cp-t">' + esc(nm) + '</span><span class="cp-y">' + x.n + ' ' + esc(t('episodes')) + '</span></div></div>' +
      '<div style="min-width:0"><h1>' + esc(nm) + '</h1><div class="en">' + esc(S.lang === 'en' ? x.ar : x.en) + '</div>' +
      '<div class="facts"><span class="pill">' + esc(genreName(x.g)) + '</span><span class="pill">' + x.n + ' ' + esc(t('episodes')) + '</span></div></div></div></div>';
    html += '<div class="detail-body"><div class="section-head"><h2>' + esc(t('epList')) + '</h2><span class="count">' + x.n + '</span></div><div class="rows" id="eplist"></div><button class="btn ghost block" id="moreEp" style="margin-top:12px"></button></div>';
    document.getElementById('view').innerHTML = html;
    renderTabs('home');
    wireBack();
    var shown = 20, box = document.getElementById('eplist'), btn = document.getElementById('moreEp');
    function paint() {
      box.innerHTML = x.eps.slice(0, shown).map(function (e) {
        return '<a class="rowi" href="#/e/' + x.slug + '/' + e.n + '"><span style="color:var(--muted2);font-weight:800;min-width:26px">' + e.n + '</span>' +
          '<span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(e.t || (t('episode') + ' ' + e.n)) + '</span>' +
          '<span style="color:var(--muted2);font-size:12px">' + e.r + ' ' + esc(t('min')) + '</span>' + ICON.play + '</a>';
      }).join('');
      if (x.n > shown) { btn.style.display = ''; btn.textContent = t('more') + ' (' + (x.n - shown) + ')'; } else btn.style.display = 'none';
    }
    btn.onclick = function () { shown += 30; paint(); };
    paint();
  }

  function viewEpisode(slug, n) {
    var x = S.serBySlug[slug];
    if (!x) { location.hash = '#/'; return; }
    var e = x.eps.filter(function (q) { return String(q.n) === String(n); })[0] || x.eps[0];
    var nm = S.lang === 'en' ? x.en : x.ar;
    var key = x.slug + '-' + e.n;
    topbar(backBar(nm + ' · ' + t('episode') + ' ' + e.n));
    document.getElementById('view').innerHTML =
      '<div class="player"><div class="videobox" style="background-image:none"><video id="v" controls playsinline preload="metadata" src="' + esc(e.u) + '"></video>' +
      '<button class="bigplay" id="bigplay" aria-label="' + esc(t('watchNow')) + '">' + ICON.play + '</button></div>' +
      '<div class="ptitle"><div class="t">' + esc(nm) + ' · ' + e.n + '</div></div></div>' +
      '<div id="resumeBar"></div>' +
      '<div class="pinfo">' + esc(e.t || '') + ' · ' + e.r + ' ' + esc(t('min')) + '<br><span style="color:var(--muted2)">' + esc(t('archive')) + '</span></div>' +
      '<div class="set-group"><div class="seg" style="padding:12px 14px">' +
      (e.n > 1 ? '<a class="btn ghost" href="#/e/' + x.slug + '/' + (e.n - 1) + '">' + esc(t('prevEp')) + '</a>' : '') +
      (e.n < x.n ? '<a class="btn primary" href="#/e/' + x.slug + '/' + (e.n + 1) + '">' + esc(t('nextEp')) + '</a>' : '') +
      '</div></div>';
    renderTabs('home');
    wireBack();
    var v = document.getElementById('v'), bp = document.getElementById('bigplay');
    var saved = getPos(key), last = 0;
    if (bp) { bp.onclick = function () { v.play().catch(function () { }); }; v.addEventListener('play', function () { bp.classList.add('gone'); }); }
    v.addEventListener('loadedmetadata', function () {
      if (saved && saved.t > 20 && (!saved.d || saved.t < saved.d - 30)) {
        document.getElementById('resumeBar').innerHTML = '<div class="resume"><span>' + esc(t('resumeQ')) + '</span><span class="spacer"></span><button class="btn primary" id="doResume">' + esc(t('resume')) + ' ' + fmtTime(saved.t) + '</button></div>';
        document.getElementById('doResume').onclick = function () { v.currentTime = saved.t; v.play().catch(function () { }); document.getElementById('resumeBar').innerHTML = ''; };
      }
    });
    v.addEventListener('timeupdate', function () { var now = Date.now(); if (now - last > 5000 && v.duration) { last = now; setPos(key, v.currentTime, v.duration); } });
    v.addEventListener('ended', function () { clearPos(key); });
    v.addEventListener('error', function () {
      document.getElementById('resumeBar').innerHTML = '<div class="resume" style="border-color:rgba(216,83,79,.5);background:rgba(216,83,79,.12);color:#ffc9c7"><span>' + esc(t('playError')) + '</span></div>';
    });
  }

  function route() {
    var h = location.hash.replace(/^#/, '') || '/';
    var parts = h.split('/').filter(Boolean);
    window.scrollTo(0, 0);
    if (parts.length === 0) return viewHome();
    if (parts[0] === 'f' && parts[1]) return viewDetail(parts[1]);
    if (parts[0] === 'p' && parts[1]) return viewPlayer(parts[1]);
    if (parts[0] === 'l' && parts[1]) return viewUserLink(parts[1]);
    if (parts[0] === 'az') return viewAZ();
    if (parts[0] === 's' && parts[1]) return viewSeries(parts[1]);
    if (parts[0] === 'e' && parts[1] && parts[2]) return viewEpisode(parts[1], parts[2]);
    if (parts[0] === 'a' && parts[1]) return viewLetter(decodeURIComponent(parts[1]));
    if (parts[0] === 'settings') return viewSettings();
    if (parts[0] === 'links') return viewLinks();
    if (parts[0] === 'search') return viewSearch();
    return viewHome();
  }

  function boot() {
    loadPrefs();
    document.documentElement.lang = S.lang;
    document.documentElement.dir = S.lang === 'ar' ? 'rtl' : 'ltr';
    document.getElementById('view').innerHTML = '<div class="spinner"></div>';
    fetch('catalog.json?v=' + VERSION).then(function (r) { return r.json(); }).then(function (data) {
      S.cat = data;
      data.forEach(function (f) { S.bySlug[f.slug] = f; });
      return fetch('series.json?v=' + VERSION).then(function (r) { return r.json(); }).catch(function () { return []; });
    }).then(function (ser) {
      S.series = ser || [];
      S.series.forEach(function (x) { S.serBySlug[x.slug] = x; });
      route();
    }).catch(function () {
      document.getElementById('view').innerHTML = '<div class="empty"><div class="big">⚠️</div>' + esc(t('offline')) + '</div>';
    });
    window.addEventListener('hashchange', route);
    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault(); S.installEvt = e;
      if (location.hash.indexOf('settings') >= 0) viewSettings();
    });
    window.addEventListener('appinstalled', function () { S.installEvt = null; toast(t('installed')); });
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('sw.js').catch(function () { });
      });
    }
  }
  boot();
})();
