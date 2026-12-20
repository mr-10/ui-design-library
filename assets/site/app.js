/* UI Design Library — single-page app. Vanilla JS, no dependencies. */
(function () {
  'use strict';

  var REPO = 'https://github.com/mr-10/ui-design-library';
  var CATEGORIES = ['buttons', 'loaders', 'cards', 'toggle-switches', 'inputs',
    'forms', 'checkboxes', 'patterns', 'radio-buttons', 'tooltips', 'notifications'];
  /* ---------- helpers ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function debounce(fn, ms) {
    var t; return function () { clearTimeout(t); var a = arguments, c = this; t = setTimeout(function () { fn.apply(c, a); }, ms); };
  }
  function el(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstElementChild; }

  /* One line-icon set (lucide-style paths, 1.5 stroke, currentColor).
     Sized by the .icon class in style.css. */
  var ICON_PATHS = {
    heart: '<path d="M12 20.5C7 16.5 3.5 13.3 3.5 9.6 3.5 7 5.5 5 8 5c1.7 0 3.2.9 4 2.2C12.8 5.9 14.3 5 16 5c2.5 0 4.5 2 4.5 4.6 0 3.7-3.5 6.9-8.5 10.9Z"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    check: '<path d="m4.5 12.5 5 5 10-11"/>',
    code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4"/>',
    open: '<path d="M7 17 17 7M9 7h8v8"/>',
    prev: '<path d="M19 12H5m6-6-6 6 6 6"/>',
    next: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
    reset: '<path d="M3 12a9 9 0 1 0 2.6-6.4L3 8"/><path d="M3 3v5h5"/>',
    download: '<path d="M12 4v11m0 0 4.5-4.5M12 15 7.5 10.5"/><path d="M4 19h16"/>',
    expand: '<path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/>',
    chevron: '<path d="m9 6 6 6-6 6"/>',
    file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z"/><path d="M14 3v5h5"/>',
    pause: '<path d="M9 5v14M15 5v14"/>',
    play: '<path d="m7 4.5 12 7.5-12 7.5Z"/>',
    moon: '<path d="M20 13.2A8.5 8.5 0 1 1 10.8 4a7 7 0 0 0 9.2 9.2Z"/>',
    shuffle: '<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5 5l1.8 1.8M17.2 17.2 19 19M19 5l-1.8 1.8M6.8 17.2 5 19"/>'
  };
  function icon(name) {
    return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (ICON_PATHS[name] || '') + '</svg>';
  }
  /* Display name for a category slug: 'toggle-switches' -> 'Toggle switches'. */
  function catName(c) {
    if (lang === 'bn' && CAT_BN[c]) return CAT_BN[c];
    var s = String(c).replace(/-/g, ' ');
    return s.charAt(0).toUpperCase() + s.slice(1);
  }


  /* ---------- language (EN / Bangla UI chrome) ----------
     Only the site's own interface text is translated; design names,
     descriptions and tags stay as they are. Persisted per visitor. */
  var STRINGS = {
    en: {
      search: 'Search elements', all: 'All', hover: 'Hover', click: 'Click', loop: 'Loop',
      focus: 'Focus', checked: 'Checked', active: 'Active', scroll: 'Scroll', static: 'Static',
      allTags: 'All tags', animations: 'Animations', favorites: 'Favorites', library: 'Library',
      howToUse: 'How to use', how1: 'Browse or search for an element.',
      how2: 'Open a card to preview it live.', how3: 'Copy the HTML and CSS.',
      how4: 'Paste it into your project.', useAi: 'Use with AI agents',
      footerBy: 'UI Design Library by', footerElements: 'Elements by the',
      footerMit: 'community, MIT licensed', footerRedesign: 'Interface redesigned with',
      reset: 'Reset', copyCode: 'Copy code', copied: 'Copied', copyFailed: 'Copy failed',
      prompt: 'Prompt', open: 'Open', getCode: 'Get code', tapInteract: 'Tap to interact',
      interactive: 'Interactive', paused: 'Paused', by: 'by',
      addFav: 'Add to favorites', removeFav: 'Remove from favorites',
      favorite: 'Favorite', favorited: 'Favorited',
      heroTitle: 'A catalogue of UI elements you can copy and paste',
      heroText: 'Buttons, loaders, cards, forms, toggles and more, each one running live in your browser. Open an element, copy its HTML and CSS, and drop it into your project.',
      elements: 'elements', mitLicensed: 'MIT licensed', pureHtml: 'Pure HTML + CSS',
      browseElements: 'Browse elements', viewGithub: 'View on GitHub',
      recentlyAdded: 'Recently added', recentSub: 'The newest curated designs in the library, newest first.',
      addedOn: 'Added', fromCatalogue: 'From the catalogue',
      stripSub: 'A few elements, running as they will in your page. Open one to copy its code.',
      loadingPreviews: 'Loading previews…',
      step1T: 'Browse', step1: 'Find an element by category, trigger or tag, and try it live on the card.',
      step2T: 'Copy', step2: 'Copy the HTML and CSS in one click, or copy a ready-made prompt for your AI tool.',
      step3T: 'Paste', step3: 'Drop it into your project and adjust the colors to match your own design.',
      browseTitle: 'Browse elements', loading: 'Loading…', allCategories: 'All categories',
      sortRandom: 'Sort: Random', sortAz: 'Sort: A to Z', sortCategory: 'Sort: by category',
      loadMore: 'Load more', showing: 'Showing', of: 'of',
      noMatch: 'No elements match', noMatchSub: 'Try a different search, category, trigger, or tag.',
      loadError: 'Could not load the library data. Please reload the page.',
      saved: 'saved', noFav: 'No favorites yet',
      noFavSub: 'Tap the heart on any element to save it here.', browseAll: 'Browse all elements',
      shareFav: 'Share favorites', sharedFav: 'Shared favorites',
      sharedNote: 'Someone shared these favorites with you. Your own favorites are unchanged.',
      saveAllFav: 'Save all to my favorites', viewMyFav: 'View my favorites',
      home: 'Home', previous: 'Previous', next: 'Next',
      light: 'Light', dark: 'Dark', checkered: 'Checkered', fit: 'Fit', fullscreen: 'Fullscreen',
      liveNote: 'Live preview — hover, click or type to try it.', howItWorks: 'How it works:',
      wrap: 'Wrap', copy: 'Copy', copyAll: 'Copy all code', copyPrompt: 'Copy prompt',
      downloadHtml: 'Download index.html', downloadZip: 'Download ZIP',
      openNewTab: 'Open in new tab', viewOnGithub: 'View on GitHub', allInOne: 'All-in-one',
      loadingCode: 'Loading code…', stageBg: 'Stage background', customColor: 'Custom stage colour',
      notFound: 'Not found', notFoundSub: 'That page does not exist.',
      copyConfig: 'Copy config', checkeredLabel: 'checkered',
      randomDesign: 'Random', sortZa: 'Sort: Z to A', favOnly: 'Favorites only',
      density: 'Grid density', comfortable: 'Comfortable', compact: 'Compact',
      recentlyViewed: 'Recently viewed', viewedSub: 'Elements you opened on this device, newest first.',
      clearHistory: 'Clear history', copyVars: 'Copy CSS variables', noVars: 'No CSS variables',
      shortcuts: 'Keyboard: / search, R random, F favorites, arrow keys previous/next in preview'
    },
    bn: {
      search: 'এলিমেন্ট খুঁজুন', all: 'সব', hover: 'হোভার', click: 'ক্লিক', loop: 'লুপ',
      focus: 'ফোকাস', checked: 'চেকড', active: 'অ্যাক্টিভ', scroll: 'স্ক্রল', static: 'স্থির',
      allTags: 'সব ট্যাগ', animations: 'অ্যানিমেশন', favorites: 'পছন্দের', library: 'লাইব্রেরি',
      howToUse: 'কীভাবে ব্যবহার করবেন', how1: 'এলিমেন্ট ব্রাউজ করুন বা খুঁজুন।',
      how2: 'কার্ড খুলে লাইভ প্রিভিউ দেখুন।', how3: 'HTML ও CSS কপি করুন।',
      how4: 'আপনার প্রজেক্টে পেস্ট করুন।', useAi: 'AI এজেন্টের সঙ্গে ব্যবহার করুন',
      footerBy: 'UI Design Library — তৈরি করেছেন', footerElements: 'এলিমেন্টগুলো',
      footerMit: 'কমিউনিটির, MIT লাইসেন্স', footerRedesign: 'ইন্টারফেস নতুন করে সাজানো হয়েছে',
      reset: 'রিসেট', copyCode: 'কোড কপি করুন', copied: 'কপি হয়েছে', copyFailed: 'কপি হয়নি',
      prompt: 'প্রম্পট', open: 'খুলুন', getCode: 'কোড নিন', tapInteract: 'ছুঁয়ে চেষ্টা করুন',
      interactive: 'ইন্টারঅ্যাক্টিভ', paused: 'থামানো', by: 'তৈরি করেছেন',
      addFav: 'পছন্দে যোগ করুন', removeFav: 'পছন্দ থেকে সরান',
      favorite: 'পছন্দে যোগ করুন', favorited: 'পছন্দে আছে',
      heroTitle: 'কপি-পেস্ট করার মতো UI এলিমেন্টের ক্যাটালগ',
      heroText: 'বাটন, লোডার, কার্ড, ফর্ম, টগলসহ আরও অনেক কিছু — প্রতিটিই আপনার ব্রাউজারে লাইভ চলছে। একটি এলিমেন্ট খুলুন, এর HTML ও CSS কপি করুন, আর আপনার প্রজেক্টে বসিয়ে দিন।',
      elements: 'এলিমেন্ট', mitLicensed: 'MIT লাইসেন্স', pureHtml: 'শুধু HTML + CSS',
      browseElements: 'এলিমেন্ট দেখুন', viewGithub: 'GitHub-এ দেখুন',
      recentlyAdded: 'সম্প্রতি যোগ হয়েছে', recentSub: 'লাইব্রেরির সবচেয়ে নতুন কিউরেটেড ডিজাইন, নতুনগুলো আগে।',
      addedOn: 'যোগ হয়েছে', fromCatalogue: 'ক্যাটালগ থেকে',
      stripSub: 'কয়েকটি এলিমেন্ট, আপনার পেজে যেমন চলবে তেমনই চলছে। কোড কপি করতে একটিতে ক্লিক করুন।',
      loadingPreviews: 'প্রিভিউ লোড হচ্ছে…',
      step1T: 'খুঁজুন', step1: 'ক্যাটাগরি, ট্রিগার বা ট্যাগ দিয়ে এলিমেন্ট খুঁজুন, কার্ডেই লাইভ চেষ্টা করুন।',
      step2T: 'কপি করুন', step2: 'এক ক্লিকে HTML ও CSS কপি করুন, অথবা AI টুলের জন্য তৈরি প্রম্পট কপি করুন।',
      step3T: 'পেস্ট করুন', step3: 'আপনার প্রজেক্টে বসান এবং নিজের ডিজাইনের সঙ্গে রং মিলিয়ে নিন।',
      browseTitle: 'এলিমেন্ট দেখুন', loading: 'লোড হচ্ছে…', allCategories: 'সব ক্যাটাগরি',
      sortRandom: 'সাজানো: এলোমেলো', sortAz: 'সাজানো: A থেকে Z', sortCategory: 'সাজানো: ক্যাটাগরি অনুযায়ী',
      loadMore: 'আরও দেখুন', showing: 'দেখানো হচ্ছে', of: 'এর মধ্যে',
      noMatch: 'কোনো এলিমেন্ট মেলেনি', noMatchSub: 'অন্য সার্চ, ক্যাটাগরি, ট্রিগার বা ট্যাগ চেষ্টা করুন।',
      loadError: 'লাইব্রেরির ডেটা লোড করা যায়নি। পেজটি রিলোড করুন।',
      saved: 'সংরক্ষিত', noFav: 'এখনো পছন্দের কিছু নেই',
      noFavSub: 'যেকোনো এলিমেন্টের হার্টে ছুঁয়ে এখানে সংরক্ষণ করুন।', browseAll: 'সব এলিমেন্ট দেখুন',
      shareFav: 'পছন্দের তালিকা শেয়ার করুন', sharedFav: 'শেয়ার করা পছন্দের তালিকা',
      sharedNote: 'কেউ এই পছন্দের তালিকাটি আপনার সঙ্গে শেয়ার করেছেন। আপনার নিজের তালিকা অপরিবর্তিত আছে।',
      saveAllFav: 'সব আমার পছন্দে যোগ করুন', viewMyFav: 'আমার পছন্দের তালিকা দেখুন',
      home: 'হোম', previous: 'আগেরটি', next: 'পরেরটি',
      light: 'হালকা', dark: 'গাঢ়', checkered: 'চেকার্ড', fit: 'ফিট', fullscreen: 'ফুলস্ক্রিন',
      liveNote: 'লাইভ প্রিভিউ — হোভার, ক্লিক বা টাইপ করে চেষ্টা করুন।', howItWorks: 'কীভাবে কাজ করে:',
      wrap: 'র‍্যাপ', copy: 'কপি', copyAll: 'সব কোড কপি করুন', copyPrompt: 'প্রম্পট কপি করুন',
      downloadHtml: 'index.html ডাউনলোড করুন', downloadZip: 'ZIP ডাউনলোড করুন',
      openNewTab: 'নতুন ট্যাবে খুলুন', viewOnGithub: 'GitHub-এ দেখুন', allInOne: 'সব একসাথে',
      loadingCode: 'কোড লোড হচ্ছে…', stageBg: 'স্টেজের পেছনের রং', customColor: 'নিজের পছন্দের স্টেজের রং',
      notFound: 'পাওয়া যায়নি', notFoundSub: 'এই পেজটি নেই।',
      copyConfig: 'কনফিগ কপি করুন', checkeredLabel: 'চেকার্ড',
      randomDesign: 'এলোমেলো', sortZa: 'সাজানো: Z থেকে A', favOnly: 'শুধু পছন্দের',
      density: 'গ্রিডের ঘনত্ব', comfortable: 'আরামদায়ক', compact: 'ঘন',
      recentlyViewed: 'সম্প্রতি দেখা', viewedSub: 'এই ডিভাইসে আপনি যেসব এলিমেন্ট খুলেছেন, নতুনগুলো আগে।',
      clearHistory: 'ইতিহাস মুছুন', copyVars: 'CSS ভ্যারিয়েবল কপি করুন', noVars: 'CSS ভ্যারিয়েবল নেই',
      shortcuts: 'কীবোর্ড: / সার্চ, R এলোমেলো, F পছন্দের, প্রিভিউতে তীর চিহ্ন আগের/পরের'
    }
  };
  var CAT_BN = {
    'buttons': 'বাটন', 'loaders': 'লোডার', 'cards': 'কার্ড', 'toggle-switches': 'টগল সুইচ',
    'inputs': 'ইনপুট', 'forms': 'ফর্ম', 'checkboxes': 'চেকবক্স', 'patterns': 'প্যাটার্ন',
    'radio-buttons': 'রেডিও বাটন', 'tooltips': 'টুলটিপ', 'notifications': 'নোটিফিকেশন'
  };
  var lang = 'en';
  try { if (localStorage.getItem('uilib-lang') === 'bn') lang = 'bn'; } catch (e) {}
  function t(k) { return (STRINGS[lang] && STRINGS[lang][k]) || STRINGS.en[k] || k; }
  /* Translate the static chrome in index.html (data-i18n hooks). */
  function applyStaticLang() {
    document.documentElement.lang = lang === 'bn' ? 'bn' : 'en';
    document.querySelectorAll('[data-i18n]').forEach(function (n) { n.textContent = t(n.dataset.i18n); });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (n) { n.placeholder = t(n.dataset.i18nPh); });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (n) { n.setAttribute('aria-label', t(n.dataset.i18nAria)); });
    var lb = $('#langBtn');
    if (lb) lb.textContent = lang === 'bn' ? 'English' : 'বাংলা';
  }

  var view = $('#view');
  var manifest = null;
  var catCache = {};      // category -> {category, count, elements}
  var codeCache = {};     // path -> text
  var allLoaded = false;

  function fetchText(path) {
    if (codeCache[path] !== undefined) return Promise.resolve(codeCache[path]);
    return fetch(path).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status + ' for ' + path);
      return r.text();
    }).then(function (t) { codeCache[path] = t; return t; });
  }
  function fetchJSON(path) { return fetchText(path).then(JSON.parse); }
  function loadManifest() {
    if (manifest) return Promise.resolve(manifest);
    return fetchJSON('data/manifest.json').then(function (m) { manifest = m; return m; });
  }
  function loadCategory(cat) {
    if (catCache[cat]) return Promise.resolve(catCache[cat]);
    return fetchJSON('data/' + cat + '.json').then(function (d) { catCache[cat] = d; return d; });
  }
  function loadAllCategories() {
    if (allLoaded) return Promise.resolve();
    return Promise.all(CATEGORIES.map(loadCategory)).then(function () { allLoaded = true; });
  }
  function allElements() {
    var out = [];
    CATEGORIES.forEach(function (c) { if (catCache[c]) out = out.concat(catCache[c].elements); });
    return out;
  }
  function findElement(cat, id) {
    return loadCategory(cat).then(function (d) {
      for (var i = 0; i < d.elements.length; i++) if (d.elements[i].id === id) return d.elements[i];
      return null;
    });
  }

  /* ---------- auto-fit driver (injected into preview iframes) ----------
     No autoplay, no simulated interaction. The driver only (a) measures
     #stage (incl. the hover/active/checked state, forced transiently for
     measurement and removed before the preview is shown) and scales it to
     fit the box, clamped 0.25–1.6, (b) pauses CSS animations when the
     parent asks or the system prefers reduced motion, and (c) blocks
     form submits / link navigation inside the iframe. MODE 'fit':
     measure and scale. MODE 'vp': no measuring — the parent scales the
     whole 800x500 iframe instead. */
  var DRIVER = "(function(){try{"
    + "var TRIGGER='__TRIGGER__',MODE='__MODE__',OVR=__OVERRIDE__,PAUSED=__PAUSED__;"
    + "var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;"
    + "var stage=document.getElementById('stage');"
    + "function target(){return document.querySelector('input[type=\"checkbox\"],input[type=\"radio\"]')"
    + "||document.querySelector('button,input,select,textarea,a[href],label,[tabindex]')"
    + "||document.body.firstElementChild;}"
    + "function simClass(on,cls){var el=target();if(!el)return;var n=el;while(n&&n!==document.body){n.classList.toggle(cls,on);n=n.parentElement;}document.body.classList.toggle(cls,on);}"
    + "function union(){var r=null;function add(x){if(!x)return;if(x.width===0&&x.height===0)return;if(!r)r={l:x.left,t:x.top,r:x.right,b:x.bottom};else{r.l=Math.min(r.l,x.left);r.t=Math.min(r.t,x.top);r.r=Math.max(r.r,x.right);r.b=Math.max(r.b,x.bottom);}}"
    + "if(stage)add(stage.getBoundingClientRect());"
    + "var all=document.querySelectorAll('body *');for(var i=0;i<all.length;i++)add(all[i].getBoundingClientRect());return r;}"
    + "function fit(){if(MODE!=='fit'||!stage)return;"
    + "if(window.__uilibMode==='actual'){stage.style.transform='scale(1)';return;}"
    + "var kill=document.createElement('style');kill.textContent='*{transition:none!important}';document.head.appendChild(kill);"
    + "var el=target(),savedChecked=null,simForced='';"
    + "try{"
    + "var u=null,factor=0.8;"
    + "if(TRIGGER==='hover'){"
    + "simClass(false,'uilib-sim-hover');document.body.offsetHeight;var uOff=union();"
    + "simClass(true,'uilib-sim-hover');simForced='uilib-sim-hover';document.body.offsetHeight;var uOn=union();"
    + "u=uOn;if(uOff&&uOn&&(uOn.r-uOn.l>(uOff.r-uOff.l)*1.1||uOn.b-uOn.t>(uOff.b-uOff.t)*1.1))factor=0.7;"
    + "}else if(TRIGGER==='active'||TRIGGER==='click'){"
    + "simClass(true,'uilib-sim-active');simForced='uilib-sim-active';document.body.offsetHeight;u=union();"
    + "}else if(TRIGGER==='checked'){"
    + "if(el&&(el.type==='checkbox'||el.type==='radio')){savedChecked=el.checked;el.checked=true;document.body.offsetHeight;u=union();}"
    + "else{u=union();}"
    + "}else{u=union();}"
    + "if(!u)return;var cw=u.r-u.l,ch=u.b-u.t;if(cw<=0||ch<=0)return;"
    + "var boxW=document.documentElement.clientWidth,boxH=document.documentElement.clientHeight;"
    + "if(OVR&&OVR.padding!=null)factor=1-OVR.padding*2;"
    + "var s;if(OVR&&OVR.scale)s=OVR.scale;else{s=Math.min(boxW*factor/cw,boxH*factor/ch);s=Math.max(0.25,Math.min(1.6,s));if(OVR&&OVR.minScale)s=Math.min(Math.max(s,OVR.minScale),boxW*factor/cw,boxH*factor/ch);}"
    + "stage.style.transform='scale('+s+')';"
    + "var de=document.documentElement;"
    + "de.dataset.uilibScale=s.toFixed(3);de.dataset.uilibContentW=Math.round(cw);de.dataset.uilibContentH=Math.round(ch);"
    + "de.dataset.uilibFitW=Math.round(cw*s);de.dataset.uilibFitH=Math.round(ch*s);de.dataset.uilibBoxW=boxW;de.dataset.uilibBoxH=boxH;"
    + "try{parent.postMessage({uilib:'measured',scale:s,contentW:cw,contentH:ch,fitW:cw*s,fitH:ch*s,boxW:boxW,boxH:boxH},'*');}catch(e){}"
    + "}finally{kill.remove();if(simForced)simClass(false,simForced);if(savedChecked!==null&&el)el.checked=savedChecked;}}"
    + "var fitT=null;function refit(){clearTimeout(fitT);fitT=setTimeout(fit,120);}"
    + "function scheduleFit(){var done=false;function go(){if(done)return;done=true;if(window.requestAnimationFrame)requestAnimationFrame(fit);else fit();}"
    + "var to=setTimeout(go,1500);var p=[];"
    + "if(document.fonts&&document.fonts.ready)p.push(document.fonts.ready);"
    + "var im=document.images,pend=[];for(var i=0;i<im.length;i++)if(!im[i].complete)pend.push(im[i]);"
    + "if(pend.length)p.push(new Promise(function(res){var n=pend.length;pend.forEach(function(x){x.onload=x.onerror=function(){if(--n<=0)res();};});}));"
    + "Promise.all(p).then(function(){clearTimeout(to);go();});}"
    + "window.addEventListener('message',function(e){var d=e.data||{};if(!d||d.uilib!==1)return;"
    + "if(d.cmd==='setPaused'){document.documentElement.classList.toggle('uilib-paused',!!d.paused);}"
    + "if(d.cmd==='mode'){window.__uilibMode=d.mode;if(d.mode==='actual'){if(stage)stage.style.transform='scale(1)';}else{fit();}}"
    + "if(d.cmd==='remeasure'){refit();}"
    + "});"
    + "window.addEventListener('resize',refit);"
    + "if(window.ResizeObserver&&stage){try{var ro=new ResizeObserver(refit);ro.observe(stage);if(stage.firstElementChild)ro.observe(stage.firstElementChild);}catch(e){}}"
    + "if(document.fonts&&document.fonts.ready){document.fonts.ready.then(function(){refit();});}"
    + "setTimeout(refit,2500);"
    + "/* Pause-all + reduced motion: gate CSS animations on a class. */"
    + "var ps=document.createElement('style');ps.textContent='html.uilib-paused *,html.uilib-paused *::before,html.uilib-paused *::after{animation-play-state:paused!important}';document.head.appendChild(ps);"
    + "if(PAUSED||reduced){document.documentElement.classList.add('uilib-paused');}"
    + "/* Block navigation inside the preview: forms never submit away and links never leave. */"
    + "document.addEventListener('submit',function(e){e.preventDefault();},true);"
    + "document.addEventListener('click',function(e){var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;if(a)e.preventDefault();},true);"
    + "if(OVR&&OVR.background){document.body.style.background=OVR.background;}"
    + "scheduleFit();"
    + "}catch(err){}})();";

  /* The reshape's injected body-centering rule (first <style> in index.html).
     Auto-fit centers with its own reset, so this rule is removed in fit mode. */
  var INJECTED_BODY = /body\s*\{\s*display:\s*flex;\s*min-height:\s*100vh;\s*align-items:\s*center;\s*justify-content:\s*center;\s*margin:\s*0;\s*\}/;

  function isVp(rec) {
    var ovr = window.__uilibOverrides && window.__uilibOverrides[rec.id];
    return !!(rec.vp || (ovr && ovr.width && ovr.height));
  }

  function buildSrcdoc(html, trigger, rec) {
    var ovr = (window.__uilibOverrides && window.__uilibOverrides[rec.id]) || null;
    var vp = isVp(rec);
    var styles = [], m, re = /<style[^>]*>([\s\S]*?)<\/style>/gi;
    while ((m = re.exec(html))) styles.push(m[1]);
    var css = styles.join('\n').replace(INJECTED_BODY, '');
    var hasBodyBg = /body\s*\{[^}]*background/i.test(css);
    /* Duplicate (never replace) the :hover/:active rules so the sim class
       also matches them for the one-time fit measurement. The element's
       real :hover/:active/:focus/:checked CSS stays intact, so real
       interaction works. The sim class is forced only inside fit() and
       removed before the preview is shown. */
    var sim = '';
    var dup = css.replace(/:hover/g, '.uilib-sim-hover').replace(/:active/g, '.uilib-sim-active');
    if (dup !== css) sim = dup;
    var paused = (window.__uilibPaused || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) ? '1' : '0';
    var driver = DRIVER.replace(/__TRIGGER__/g, trigger)
      .replace(/__MODE__/g, vp ? 'vp' : 'fit')
      .replace(/__OVERRIDE__/g, ovr ? JSON.stringify(ovr) : 'null')
      .replace(/__PAUSED__/g, paused);
    var tag = '<script>' + driver + '<\/script>';
    if (vp) {
      /* Virtual viewport: the element fills the iframe as before; the parent
         scales the whole 800x500 iframe to fit the box. */
      var extra = '';
      if (sim) extra += '<style id="uilib-sim">' + sim + '</style>';
      if (!hasBodyBg) extra += '<style>html,body{background:transparent !important}</style>';
      var out = html;
      if (out.indexOf('</head>') !== -1) out = out.replace('</head>', extra + '</head>');
      else out = extra + out;
      if (out.indexOf('</body>') !== -1) out = out.replace('</body>', tag + '</body>');
      else out += tag;
      return out;
    }
    /* Fit mode: fresh document, reset + #stage wrapper the driver measures. */
    var bodyM = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
    var bodyContent = bodyM ? bodyM[1] : html;
    var reset = '<style>html,body{margin:0;padding:0;height:100%;overflow:hidden}'
      + 'body{display:grid;place-items:center;place-content:center}'
      + (hasBodyBg ? '' : 'body{background:transparent}')
      + '#stage{width:max-content;max-width:100%;height:max-content;max-height:100%;transform-origin:center center;touch-action:manipulation}'
      + '</style>';
    var simStyle = sim ? '<style id="uilib-sim">' + sim + '</style>' : '';
    return '<!doctype html><html><head><meta charset="utf-8">'
      + '<style>' + css + '</style>' + simStyle + reset + '</head>'
      + '<body><div id="stage">' + bodyContent + '</div>'
      + tag + '</body></html>';
  }
  function elementSrcdoc(rec) {
    function attempt() {
      return fetchText(rec.path + 'index.html').then(function (html) {
        return buildSrcdoc(html, rec.trigger, rec);
      });
    }
    // One retry: a single failed fetch (blip, slow connection) should not
    // leave a card stuck on "Preview could not be loaded".
    return attempt().catch(function () {
      return new Promise(function (resolve) {
        setTimeout(function () { resolve(attempt()); }, 800);
      });
    });
  }
  function previewIframe(rec) {
    var f = document.createElement('iframe');
    f.setAttribute('sandbox', 'allow-scripts');
    f.setAttribute('title', rec.name + ' preview');
    f.setAttribute('loading', 'lazy');
    if (isVp(rec)) {
      var ovr = (window.__uilibOverrides && window.__uilibOverrides[rec.id]) || null;
      f.className = 'vp-frame';
      f._vpW = (ovr && ovr.width) || 800;
      f._vpH = (ovr && ovr.height) || 500;
      f.style.width = f._vpW + 'px';
      f.style.height = f._vpH + 'px';
    }
    elementSrcdoc(rec).then(function (doc) { f.srcdoc = doc; }).catch(function () {
      f.srcdoc = '<p style="font:14px sans-serif;color:#888;padding:20px">Preview could not be loaded.</p>';
    });
    return f;
  }

  /* ---------- virtual-viewport scaling (parent side) ---------- */
  var vpRO = null;
  function fitVpFrame(holder) {
    var f = holder.querySelector('iframe.vp-frame');
    if (!f) return;
    var bw = holder.clientWidth, bh = holder.clientHeight;
    if (!bw || !bh) return;
    var vw = f._vpW || 800, vh = f._vpH || 500;
    var s = holder._fitMode === 'actual' ? 1 : Math.min(bw / vw, bh / vh);
    f.style.transform = 'translate(-50%,-50%) scale(' + s + ')';
  }
  function vpObserver() {
    if (vpRO) return vpRO;
    vpRO = new ResizeObserver(function (entries) {
      entries.forEach(function (en) { fitVpFrame(en.target); });
    });
    return vpRO;
  }
  /* Append an iframe to a preview holder; scales virtual-viewport frames. */
  function attachPreview(holder, rec) {
    var f = previewIframe(rec);
    holder.appendChild(f);
    if (f.classList.contains('vp-frame')) {
      fitVpFrame(holder);
      vpObserver().observe(holder);
    }
    return f;
  }

  /* Per-element preview overrides (data/overrides.json). Loaded once at boot;
     missing file means no overrides. */
  window.__uilibOverrides = {};
  function loadOverrides() {
    return fetch('data/overrides.json').then(function (r) {
      if (!r.ok) return {};
      return r.json();
    }).then(function (o) {
      window.__uilibOverrides = o || {};
    }).catch(function () { window.__uilibOverrides = {}; });
  }

  /* ---------- state / filters ---------- */
  var filters = { category: 'all', trigger: 'all', tag: 'all', q: '', sort: 'random', favOnly: false };
  var density = 'comfortable';
  try { if (localStorage.getItem('uilib-density') === 'compact') density = 'compact'; } catch (e) {}
  var browse = { results: [], shown: 0, loading: false };
  var BATCH = 24;

  /* ---------- favorites (per-visitor, browser only) ----------
     localStorage key 'uilib-favorites': array of element ids.
     No login, no server, no account. Favorites survive reloads on the
     same browser. */
  var FAV_KEY = 'uilib-favorites';
  var favSet = (function () {
    try {
      var raw = localStorage.getItem(FAV_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(arr)) return new Set();
      return new Set(arr.filter(function (x) { return typeof x === 'string'; }));
    } catch (e) { return new Set(); }
  })();
  function saveFavs() {
    try { localStorage.setItem(FAV_KEY, JSON.stringify(Array.from(favSet))); } catch (e) {}
  }
  function isFav(id) { return favSet.has(id); }
  function toggleFav(id) {
    if (favSet.has(id)) favSet.delete(id); else favSet.add(id);
    saveFavs();
    updateFavBadges();
    return favSet.has(id);
  }
  function updateFavBadges() {
    var n = favSet.size;
    var tb = $('#favCountBadge'); if (tb) { tb.textContent = n; tb.hidden = n === 0; }
    var sb = $('#sideFavCount'); if (sb) { sb.textContent = n; sb.hidden = n === 0; }
  }
  /* ---------- recently viewed (per-visitor, browser only) ---------- */
  var VIEWED_KEY = 'uilib-viewed';
  function viewedList() {
    try {
      var arr = JSON.parse(localStorage.getItem(VIEWED_KEY) || '[]');
      return Array.isArray(arr) ? arr.filter(function (x) { return x && x.id && x.category; }) : [];
    } catch (e) { return []; }
  }
  function recordViewed(rec) {
    var list = viewedList().filter(function (x) { return x.id !== rec.id; });
    list.unshift({ id: rec.id, category: rec.category, name: rec.name, author: rec.author });
    try { localStorage.setItem(VIEWED_KEY, JSON.stringify(list.slice(0, 12))); } catch (e) {}
  }
  function clearViewed() { try { localStorage.removeItem(VIEWED_KEY); } catch (e) {} }
  /* Open one random element from the whole catalogue. */
  function goRandom() {
    loadAllCategories().then(function () {
      var all = allElements();
      if (!all.length) return;
      var rec = all[Math.floor(Math.random() * all.length)];
      go('#/' + rec.category + '/' + rec.id);
    });
  }
  /* Heart button markup for one element record. */
  function favButtonHTML(rec) {
    var on = isFav(rec.id);
    return '<button class="fav-btn" type="button" aria-pressed="' + on + '" aria-label="' +
      (on ? t('removeFav') : t('addFav')) + '">' + icon('heart') + '</button>';
  }
  /* Sync a heart button's glyph/label to its state. Labelled buttons
     (preview page, class fav-btn-text) keep their text. */
  function syncFavButton(btn, on) {
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    btn.setAttribute('aria-label', on ? t('removeFav') : t('addFav'));
    if (btn.classList.contains('fav-btn-text')) btn.innerHTML = icon('heart') + (on ? t('favorited') : t('favorite'));
  }
  /* Wire a heart button: toggles the favorite, never navigates and never
     activates the card's tap-to-interact shield (stopPropagation keeps
     the click away from the card meta handler). */
  function wireFavButton(btn, rec, onToggle) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var on = toggleFav(rec.id);
      syncFavButton(btn, on);
      if (onToggle) onToggle(on);
    });
  }

  function triggerLabel(tr) {
    var k = { 'auto-loop': 'loop' }[tr] || tr; return STRINGS.en[k] ? t(k) : tr;
  }
  function catLabel(c) { return c === 'all' ? t('elements') : catName(c).toLowerCase(); }

  function applyFilters(list) {
    var q = filters.q.trim().toLowerCase();
    var out = list.filter(function (e) {
      if (filters.category !== 'all' && e.category !== filters.category) return false;
      if (filters.trigger !== 'all' && e.trigger !== filters.trigger) return false;
      if (filters.tag !== 'all' && e.tags.indexOf(filters.tag) === -1) return false;
      if (filters.favOnly && !favSet.has(e.id)) return false;
      if (q) {
        var hay = (e.name + ' ' + e.author + ' ' + e.category + ' ' + e.tags.join(' ') + ' ' + e.description).toLowerCase();
        var terms = q.split(/\s+/);
        for (var ti = 0; ti < terms.length; ti++) if (hay.indexOf(terms[ti]) === -1) return false;
      }
      return true;
    });
    if (filters.sort === 'az') out.sort(function (a, b) { return a.name.localeCompare(b.name); });
    else if (filters.sort === 'za') out.sort(function (a, b) { return b.name.localeCompare(a.name); });
    else if (filters.sort === 'category') out.sort(function (a, b) { return a.category === b.category ? a.name.localeCompare(b.name) : a.category.localeCompare(b.category); });
    else if (filters.sort === 'random') { // Uiverse default: reshuffle on every browse render
      for (var i = out.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = out[i]; out[i] = out[j]; out[j] = t; }
    }
    return out;
  }

  /* ---------- router ---------- */
  var navGen = 0; // increments on every navigation; async renders bail if it changed
  function parseHash() {
    var h = location.hash || '#/';
    var raw = h.slice(2);
    var qi = raw.indexOf('?');
    var path = qi === -1 ? raw : raw.slice(0, qi);
    var query = qi === -1 ? '' : raw.slice(qi + 1);
    return { path: path, params: new URLSearchParams(query) };
  }
  function go(hash) { location.hash = hash; }

  function route() {
    navGen++;
    closeDrawer();
    var r = parseHash();
    var parts = r.path.split('/').filter(Boolean);
    syncTopbar();
    var ftb = $('#favTopBtn'); if (ftb) ftb.classList.toggle('active', parts[0] === 'favorites');
    if (parts.length === 0) { renderHome(); return; }
    if (parts[0] === 'browse') { renderBrowse(r.params); return; }
    if (parts[0] === 'favorites') { renderFavorites(r.params); return; }
    if (parts[0] === 'ai-agents') { renderAiAgents(); return; }
    if (parts.length >= 2 && CATEGORIES.indexOf(parts[0]) !== -1) { renderPreview(parts[0], parts[1], r.params); return; }
    renderNotFound();
  }
  window.addEventListener('hashchange', route);

  function renderNotFound() {
    view.innerHTML = '<div class="empty-state"><h1>' + t('notFound') + '</h1><p>' + t('notFoundSub') + '</p><p><a class="btn" href="#/browse">' + t('browseAll') + '</a></p></div>';
    document.title = 'Not found — UI Design Library';
  }

  /* ---------- use with AI agents ---------- */
  var MCP_CONFIG = '{\n  "mcpServers": {\n    "ui-design-library": {\n      "command": "npx",\n      "args": ["-y", "ui-design-library-mcp"]\n    }\n  }\n}';
  function renderAiAgents() {
    document.title = 'Use with AI agents — UI Design Library';
    var mb = $('#mobilebar'); mb.hidden = true; mb.classList.remove('show');
    view.innerHTML =
      '<div class="crumb"><a href="#/">' + t('home') + '</a> / ' + t('useAi') + '</div>' +
      '<section class="doc">' +
        '<h1>' + t('useAi') + '</h1>' +
        '<p>Give your AI coding assistant access to all 3,805 elements through the ' +
        '<a href="https://github.com/mr-10/ui-design-library/tree/main/mcp" target="_blank" rel="noopener">ui-design-library-mcp</a> ' +
        'server (npm package <code>ui-design-library-mcp</code>, free, no login, no API key). ' +
        'It searches the library, fetches one element at a time, and keeps the author credit.</p>' +
        '<h2>1. Add the server</h2>' +
        '<p>Copy this config into your client:</p>' +
        '<pre class="cfg" id="mcpCfg">' + esc(MCP_CONFIG) + '</pre>' +
        '<p><button class="btn small" id="copyCfgBtn">' + icon('copy') + t('copyConfig') + '</button></p>' +
        '<h3>Claude Desktop</h3><p>Paste it into your Claude Desktop config file (<code>claude_desktop_config.json</code>), then restart Claude Desktop.</p>' +
        '<h3>Claude Code</h3><p>Or run this once in your terminal:</p>' +
        '<pre class="cfg">claude mcp add ui-design-library -- npx -y ui-design-library-mcp</pre>' +
        '<h3>Cursor, VS Code and Windsurf</h3><p>Paste the same config into the MCP settings of your editor (Cursor: Settings → MCP; VS Code: the MCP extension settings; Windsurf: MCP settings).</p>' +
        '<h2>2. Ask for an element</h2>' +
        '<p>Try it in a chat with your agent:</p>' +
        '<pre class="cfg">You: Add a glowing hover button to my page.\n\nAgent: (calls search_elements "glowing hover button", then\nget_element for the best match, and adds it with the author credit.)</pre>' +
        '<h2>3. Or use the command line</h2>' +
        '<pre class="cfg">npx -y ui-design-library-mcp --help   # starts the MCP server (stdio)\nui-lib search "glowing button"        # search from your terminal\nui-lib get &lt;id&gt; --format react     # get one element as a React component\nui-lib add &lt;id&gt; --dir ./components  # save it into your project</pre>' +
        '<p>Full reference: <a href="https://github.com/mr-10/ui-design-library/tree/main/mcp#readme" target="_blank" rel="noopener">mcp/README.md</a>. ' +
        'Machine-readable data: <a href="https://mr-10.github.io/ui-design-library/data/index.min.json">index</a> · ' +
        '<a href="https://mr-10.github.io/ui-design-library/llms.txt">llms.txt</a>.</p>' +
      '</section>';
    var btn = $('#copyCfgBtn');
    if (btn) btn.addEventListener('click', function () {
      copyText(MCP_CONFIG, btn);
    });
    setActiveTree(null, null, null);
  }

  /* ---------- home ---------- */
  /* Recently added: the curated designs, newest first. Dates are the
     git commit dates each design folder was added; Uiverse elements
     carry no per-element date in the data, so they are not listed here. */
  var RECENT = [
    { name: 'unslop', category: 'design-systems', folder: 'design-systems/unslop', added: '13 Dec 2026' },
    { name: 'GradientDeck UI', category: 'design-systems', folder: 'design-systems/gradientdeck-ui', added: '13 Dec 2026' },
    { name: 'Qine Design — Bottom Navigation', category: 'navigation', folder: 'navigation/qine-design-bottom-navigation', added: '3 Dec 2026' },
    { name: 'eCommUIUX Admin Dashboard', category: 'dashboards', folder: 'dashboards/ecommuiux-admin-dashboard', added: '2 Dec 2026' }
  ];
  function renderRecent() {
    var strip = $('#recentStrip');
    if (!strip) return;
    strip.innerHTML = '';
    RECENT.forEach(function (d) {
      var card = el(
        '<a class="strip-card" href="' + REPO + '/tree/main/' + d.folder + '" target="_blank" rel="noopener">' +
          '<img class="preview-img" src="' + d.folder + '/preview.png" alt="' + esc(d.name) + ' preview" loading="lazy">' +
          '<div class="meta"><div class="name">' + esc(d.name) + '</div>' +
          '<div class="by">' + esc(catName(d.category)) + '</div>' +
          '<div class="added">' + t('addedOn') + ' ' + esc(d.added) + '</div></div>' +
        '</a>');
      strip.appendChild(card);
    });
  }


  function renderViewed() {
    var wrap = $('#viewedWrap'), strip = $('#viewedStrip');
    if (!wrap || !strip) return;
    var list = viewedList();
    if (!list.length) { wrap.hidden = true; return; }
    wrap.hidden = false;
    strip.innerHTML = '';
    list.forEach(function (d) {
      var card = el(
        '<a class="strip-card" href="#/' + d.category + '/' + d.id + '">' +
          '<div class="meta"><div class="name">' + esc(d.name) + '</div>' +
          '<div class="by">' + t('by') + ' ' + esc(d.author || '') + ' \u00b7 ' + esc(catName(d.category)) + '</div></div>' +
        '</a>');
      strip.appendChild(card);
    });
    var cb = $('#clearViewedBtn');
    if (cb) cb.addEventListener('click', function () { clearViewed(); renderViewed(); });
  }
  function renderHome() {
    document.title = 'UI Design Library — 3,805 copy-paste UI elements';
    var mb = $('#mobilebar'); mb.hidden = true; mb.classList.remove('show');
    view.innerHTML =
      '<section class="hero">' +
        '<h1>' + t('heroTitle') + '</h1>' +
        '<p>' + t('heroText') + '</p>' +
        '<p class="hero-meta"><b id="homeTotal">…</b> ' + t('elements') + ' · ' + t('mitLicensed') + ' · ' + t('pureHtml') + '</p>' +
        '<div class="hero-cta"><a class="btn primary" href="#/browse">' + t('browseElements') + '</a>' +
        '<a class="btn" href="https://github.com/mr-10/ui-design-library" target="_blank" rel="noopener">' + t('viewGithub') + '</a></div>' +
      '</section>' +
      '<div id="viewedWrap" hidden><h2 class="strip-title">' + t('recentlyViewed') + '</h2>' +
      '<p class="strip-sub">' + t('viewedSub') + ' <button class="btn small" id="clearViewedBtn" type="button">' + t('clearHistory') + '</button></p>' +
      '<div class="strip" id="viewedStrip"></div></div>' +
      '<h2 class="strip-title">' + t('recentlyAdded') + '</h2>' +
      '<p class="strip-sub">' + t('recentSub') + '</p>' +
      '<div class="strip" id="recentStrip"></div>' +
      '<h2 class="strip-title">' + t('fromCatalogue') + '</h2>' +
      '<p class="strip-sub">' + t('stripSub') + '</p>' +
      '<div class="strip" id="strip"><p class="tree-loading">' + t('loadingPreviews') + '</p></div>' +
      '<div class="steps">' +
        '<div class="step"><span class="num">01</span><h3>' + t('step1T') + '</h3><p>' + t('step1') + '</p></div>' +
        '<div class="step"><span class="num">02</span><h3>' + t('step2T') + '</h3><p>' + t('step2') + '</p></div>' +
        '<div class="step"><span class="num">03</span><h3>' + t('step3T') + '</h3><p>' + t('step3') + '</p></div>' +
      '</div>';
    renderRecent();
    renderViewed();
    loadManifest().then(function (m) {
      var t = $('#homeTotal'); if (t) t.textContent = m.total.toLocaleString('en-US');
    });
    var strip = $('#strip');
    // The strip uses data/featured.json (9 records, ~5 KB) instead of the
    // five whole category files (~1.3 MB) — keeps the home page fast.
    fetchJSON('data/featured.json').then(function (d) { return d.elements; }).then(function (recs) {
      if (!strip.isConnected) return;
      strip.innerHTML = '';
      recs.forEach(function (rec) {
        if (!rec) return;
        var card = el(
          '<a class="strip-card" href="#/' + rec.category + '/' + rec.id + '">' +
            '<div class="preview"></div>' +
            '<div class="meta"><div class="name">' + esc(rec.name) + '</div>' +
            '<div class="by">' + t('by') + ' ' + esc(rec.author) + ' · ' + esc(catName(rec.category)) + '</div></div>' +
          '</a>');
        strip.appendChild(card);
        attachPreview(card.querySelector('.preview'), rec);
      });
    });
    setActiveTree(null, null, null);
  }

  /* ---------- browse ---------- */
  var ioCards = null;
  function cardObserver() {
    if (ioCards) return ioCards;
    // Observe the whole card, not just its preview box: a card whose preview
    // has scrolled just off the top (name still visible) must keep its
    // preview loaded, or it looks broken. The frame is removed only once
    // the whole card is well out of view.
    ioCards = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var holder = en.target.querySelector('.preview');
        if (!holder) return;
        var rec = holder._rec;
        if (!rec) return;
        if (en.isIntersecting) {
          if (!holder._frame) {
            holder.querySelector('.ph') && holder.querySelector('.ph').remove();
            // Creating the iframe is not "playing": the driver never
            // clicks, focuses, types, or simulates anything inside it.
            holder._frame = attachPreview(holder, rec);
          }
        } else if (holder._frame) {
          // Off screen: the iframe is removed (CSS animations stop with
          // it). If this card was the active one, it is deactivated too.
          var cardEl = en.target;
          if (activeCard === cardEl) deactivateCard(cardEl);
          holder._frame.remove(); holder._frame = null;
          if (!holder.querySelector('.ph')) holder.appendChild(el('<div class="ph">' + t('paused') + '</div>'));
        }
      });
    }, { rootMargin: '200px' });
    return ioCards;
  }

  /* ---------- scroll-safe grid: shield + one active card ----------
     Every preview iframe starts with pointer-events: none under a
     transparent shield, so scrolling/swiping over a card never touches
     the element. Tapping the preview activates that one card only:
     the shield is hidden, the iframe takes real events, and an
     "Interactive" badge appears. Deactivate by tapping outside the
     card, pressing Esc, or scrolling more than 40px. The "Tap to
     interact" hint fades after the first activation (localStorage). */
  var activeCard = null;
  var activeScrollY = 0;
  function activateCard(card) {
    if (activeCard && activeCard !== card) deactivateCard(activeCard);
    if (activeCard === card) return;
    activeCard = card;
    activeScrollY = window.scrollY;
    card.classList.add('active');
    try {
      if (!localStorage.getItem('uilib-hint-seen')) {
        localStorage.setItem('uilib-hint-seen', '1');
        document.body.classList.add('hint-seen');
      }
    } catch (e) {}
  }
  function deactivateCard(card) {
    if (!card) return;
    card.classList.remove('active');
    if (activeCard === card) activeCard = null;
  }
  if (!activateCard._bound) {
    activateCard._bound = true;
    try {
      if (localStorage.getItem('uilib-hint-seen')) document.body.classList.add('hint-seen');
    } catch (e) {}
    document.addEventListener('click', function (e) {
      if (!activeCard) return;
      if (!activeCard.contains(e.target)) deactivateCard(activeCard);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && activeCard) deactivateCard(activeCard);
    });
    window.addEventListener('scroll', function () {
      if (!activeCard) return;
      if (Math.abs(window.scrollY - activeScrollY) > 40) deactivateCard(activeCard);
    }, { passive: true });
  }

  function renderBrowse(params) {
    document.title = 'Browse — UI Design Library';
    var mb2 = $('#mobilebar'); mb2.hidden = true; mb2.classList.remove('show');
    if (params.get('cat')) filters.category = params.get('cat');
    if (params.get('trigger')) filters.trigger = params.get('trigger');
    if (params.get('tag')) filters.tag = params.get('tag');
    if (params.get('q') !== null) filters.q = params.get('q');
    if (params.get('sort')) filters.sort = params.get('sort');
    filters.favOnly = params.get('fav') === '1';
    syncTopbar();
    view.innerHTML =
      '<div class="browse-head"><h1>' + t('browseTitle') + '</h1><span class="result-count" id="resultCount">' + t('loading') + '</span></div>' +
      '<div class="browse-controls">' +
        '<select id="catSelect" aria-label="Filter by category"><option value="all">' + t('allCategories') + '</option>' +
          CATEGORIES.map(function (c) { return '<option value="' + c + '">' + catName(c) + '</option>'; }).join('') +
        '</select>' +
        '<select id="sortSelect" aria-label="Sort elements">' +
          '<option value="random">' + t('sortRandom') + '</option><option value="az">' + t('sortAz') + '</option><option value="za">' + t('sortZa') + '</option><option value="category">' + t('sortCategory') + '</option>' +
        '</select>' +
        '<button class="btn" id="favOnlyBtn" type="button" aria-pressed="' + filters.favOnly + '">' + icon('heart') + t('favOnly') + '</button>' +
        '<button class="btn" id="densityBtn" type="button" aria-label="' + t('density') + '" title="' + t('density') + '">' + icon('grid') + '<span id="densityLabel">' + t(density) + '</span></button>' +
        '<button class="btn" id="randomBtn" type="button">' + icon('shuffle') + t('randomDesign') + '</button>' +
      '</div>' +
      '<div class="grid' + (density === 'compact' ? ' compact' : '') + '" id="grid"></div>' +
      '<div class="sentinel" id="sentinel"></div>' +
      '<div class="load-more-wrap"><button class="btn" id="loadMore">' + t('loadMore') + '</button></div>';
    $('#catSelect').value = filters.category;
    loadManifest().then(function (m) {
      var sel = $('#catSelect'); if (!sel) return;
      var counts = {};
      m.categories.forEach(function (c) { counts[c.name] = c.count; });
      Array.prototype.forEach.call(sel.options, function (o) {
        if (o.value === 'all') o.textContent = t('allCategories') + ' (' + m.total.toLocaleString('en-US') + ')';
        else if (counts[o.value] != null) o.textContent = catName(o.value) + ' (' + counts[o.value].toLocaleString('en-US') + ')';
      });
    });
    $('#sortSelect').value = filters.sort;
    $('#catSelect').addEventListener('change', function () { filters.category = this.value; updateBrowseUrl(); refreshBrowse(); });
    $('#sortSelect').addEventListener('change', function () { filters.sort = this.value; updateBrowseUrl(); refreshBrowse(); });
    $('#loadMore').addEventListener('click', renderBatch);
    var foBtn = $('#favOnlyBtn');
    if (foBtn) foBtn.addEventListener('click', function () {
      filters.favOnly = !filters.favOnly;
      foBtn.setAttribute('aria-pressed', filters.favOnly ? 'true' : 'false');
      foBtn.classList.toggle('active', filters.favOnly);
      updateBrowseUrl(); refreshBrowse();
    });
    if (foBtn && filters.favOnly) foBtn.classList.add('active');
    var dBtn = $('#densityBtn');
    if (dBtn) dBtn.addEventListener('click', function () {
      density = density === 'compact' ? 'comfortable' : 'compact';
      try { localStorage.setItem('uilib-density', density); } catch (e) {}
      var g = $('#grid'); if (g) g.classList.toggle('compact', density === 'compact');
      var dl = $('#densityLabel'); if (dl) dl.textContent = t(density);
    });
    var rBtn = $('#randomBtn');
    if (rBtn) rBtn.addEventListener('click', goRandom);
    if (browse._sentinel) browse._sentinel.disconnect();
    var sent = new IntersectionObserver(function (es) {
      if (es[0].isIntersecting) renderBatch();
    }, { rootMargin: '400px' });
    sent.observe($('#sentinel'));
    browse._sentinel = sent;
    refreshBrowse();
    setActiveTree(null, null, null);
  }

  function updateBrowseUrl() {
    var p = new URLSearchParams();
    if (filters.category !== 'all') p.set('cat', filters.category);
    if (filters.trigger !== 'all') p.set('trigger', filters.trigger);
    if (filters.tag !== 'all') p.set('tag', filters.tag);
    if (filters.q) p.set('q', filters.q);
    if (filters.sort !== 'random') p.set('sort', filters.sort);
    if (filters.favOnly) p.set('fav', '1');
    var h = '#/browse' + (p.toString() ? '?' + p.toString() : '');
    if (location.hash !== h) history.replaceState(null, '', h);
  }

  function refreshBrowse() {
    var grid = $('#grid'), count = $('#resultCount');
    if (!grid) return;
    browse.shown = 0;
    browse.results = [];
    browse.loading = true;
    browse.gen = (browse.gen || 0) + 1;
    var gen = browse.gen;
    grid.innerHTML = '';
    count.textContent = t('loading');
    var needAll = filters.q || filters.favOnly || filters.category === 'all';
    var ready = needAll ? loadAllCategories() : loadCategory(filters.category);
    ready.then(function () {
      if (gen !== browse.gen) return; // a newer refresh superseded this one
      browse.loading = false;
      var list = filters.category === 'all' ? allElements() : (catCache[filters.category] ? catCache[filters.category].elements : []);
      browse.results = applyFilters(list);
      updateCount();
      renderBatch();
    }).catch(function () {
      if (gen !== browse.gen) return;
      browse.loading = false;
      count.textContent = t('loadError');
    });
  }
  function updateCount() {
    var count = $('#resultCount');
    if (!count) return;
    count.textContent = t('showing') + ' ' + browse.shown + ' ' + t('of') + ' ' + browse.results.length.toLocaleString('en-US') + ' ' + catLabel(filters.category);
  }
  /* Build one grid card with the standard behaviour: shield + tap to
     activate on the preview, footer navigates to the preview page, and
     a heart button in the footer that toggles the favorite without
     navigating or activating the card. Shared by the browse grid and
     the Favorites view. onFavToggle (optional) runs after a toggle. */
  function createCard(rec, onFavToggle) {
    var card = el(
      '<article class="card" tabindex="0" role="link" aria-label="' + esc(rec.name) + ' — ' + esc(rec.category) + ' element, open preview">' +
        '<div class="preview"><div class="ph">' + t('paused') + '</div>' +
          '<div class="shield"><span class="hint">' + t('tapInteract') + '</span></div>' +
          '<span class="active-badge">' + t('interactive') + '</span>' +
          '<a class="get-code" href="#/' + rec.category + '/' + rec.id + '" tabindex="-1">' + icon('code') + t('getCode') + '</a></div>' +
        '<div class="meta"><div class="name">' + esc(rec.name) + '</div>' +
        '<div class="by">' + t('by') + ' ' + esc(rec.author) + ' · ' + esc(catName(rec.category)) + '</div>' +
        '<div class="meta-row"><span class="badge ' + esc(rec.trigger) + '">' + esc(triggerLabel(rec.trigger)) + '</span>' +
        '<span class="meta-actions">' + favButtonHTML(rec) +
        '<button class="btn small copy-code-btn" type="button" title="' + t('copyCode') + '">' + icon('code') + t('copy') + '</button>' +
        '<button class="btn small prompt-btn" type="button" title="Copy an AI Studio-ready prompt for this design">' + icon('copy') + t('prompt') + '</button>' +
        '<button class="btn small open-btn" type="button">' + t('open') + icon('open') + '</button></span></div></div>' +
      '</article>');
    /* Preview area: tap to activate (interact), never navigates.
       Footer / Open button: navigate to the preview page. */
    card.querySelector('.shield').addEventListener('click', function (e) {
      e.stopPropagation();
      activateCard(card);
    });
    card.querySelector('.meta').addEventListener('click', function () { go('#/' + rec.category + '/' + rec.id); });
    card.addEventListener('keydown', function (e) {
      if (e.target !== card) return; // a button inside the card handles its own keys
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go('#/' + rec.category + '/' + rec.id); }
    });
    var favBtn = card.querySelector('.fav-btn');
    if (favBtn) wireFavButton(favBtn, rec, onFavToggle);
    var promptBtn = card.querySelector('.prompt-btn');
    if (promptBtn) wirePromptButton(promptBtn, rec);
    var copyCodeBtn = card.querySelector('.copy-code-btn');
    if (copyCodeBtn) copyCodeBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      /* Same combined code the preview page's "Copy all code" offers:
         the element's all-in-one index.html (HTML + CSS together). */
      fetchText(rec.path + 'index.html').then(function (txt) { copyText(txt, copyCodeBtn); });
    });
    var holder = card.querySelector('.preview');
    holder._rec = rec;
    cardObserver().observe(card);
    return card;
  }

  /* ---------- favorites view ---------- */
  function renderFavorites(params) {
    /* Shared link: #/favorites?ids=id1,id2 — a read-only view of someone
       else's list. It never overwrites the visitor's own favorites;
       merging happens only via the explicit "Save all" button. */
    var sharedIds = null;
    if (params && params.get('ids')) {
      sharedIds = params.get('ids').split(',').map(function (x) { return decodeURIComponent(x); }).filter(Boolean);
      if (!sharedIds.length) sharedIds = null;
    }
    document.title = (sharedIds ? t('sharedFav') : t('favorites')) + ' — UI Design Library';
    var mb = $('#mobilebar'); mb.hidden = true; mb.classList.remove('show');
    view.innerHTML =
      '<div class="browse-head"><h1>' + (sharedIds ? t('sharedFav') : t('favorites')) + '</h1>' +
      '<span class="result-count" id="favCount">' + t('loading') + '</span>' +
      (sharedIds ? '' : '<span class="head-actions"><button class="btn small" id="shareFavBtn" type="button">' + icon('open') + t('shareFav') + '</button></span>') +
      '</div>' +
      (sharedIds ? '<div class="shared-note"><p>' + t('sharedNote') + '</p>' +
        '<button class="btn small" id="saveSharedBtn" type="button">' + icon('heart') + t('saveAllFav') + '</button>' +
        '<a class="btn small" href="#/favorites">' + t('viewMyFav') + '</a></div>' : '') +
      '<div class="grid" id="grid"></div>';
    var shareBtn = $('#shareFavBtn');
    if (shareBtn) shareBtn.addEventListener('click', function () {
      var ids = Array.from(favSet).map(encodeURIComponent).join(',');
      copyText(location.origin + location.pathname + '#/favorites?ids=' + ids, shareBtn);
    });
    document.querySelectorAll('.tree-row').forEach(function (r) { r.classList.remove('active'); });
    var fr = $('#sideFavRow'); if (fr) fr.classList.add('active');
    var grid = $('#grid');
    var countEl = $('#favCount');
    loadAllCategories().then(function () {
      var wanted = sharedIds || Array.from(favSet);
      var favs = allElements().filter(function (e) { return wanted.indexOf(e.id) !== -1; });
      if (!sharedIds) {
        /* Drop ids that no longer exist in the data, so the count stays honest. */
        var found = {};
        favs.forEach(function (e) { found[e.id] = true; });
        var pruned = false;
        Array.from(favSet).forEach(function (id) { if (!found[id]) { favSet.delete(id); pruned = true; } });
        if (pruned) { saveFavs(); updateFavBadges(); }
      } else {
        var saveBtn = $('#saveSharedBtn');
        if (saveBtn) saveBtn.addEventListener('click', function () {
          favs.forEach(function (e) { favSet.add(e.id); });
          saveFavs(); updateFavBadges();
          saveBtn.innerHTML = icon('check') + t('copied');
          grid.querySelectorAll('.fav-btn').forEach(function (b) { syncFavButton(b, true); });
        });
      }
      /* Keep the order the ids were saved / shared in. */
      var order = {};
      wanted.forEach(function (id, i) { order[id] = i; });
      favs.sort(function (a, b) { return (order[a.id] || 0) - (order[b.id] || 0); });
      if (!favs.length) { showFavEmpty(); return; }
      var frag = document.createDocumentFragment();
      favs.forEach(function (rec) {
        var card = createCard(rec, function (on) {
          if (sharedIds) return; // shared view: toggling never removes cards
          if (on) return; // only un-favorite removes the card here
          cardObserver().unobserve(card);
          if (activeCard === card) deactivateCard(card);
          card.remove();
          updateFavCount();
          if (!grid.querySelectorAll('.card').length) showFavEmpty();
        });
        frag.appendChild(card);
      });
      grid.appendChild(frag);
      updateFavCount();
    }).catch(function () {
      countEl.textContent = t('loadError');
    });
    function updateFavCount() {
      var n = grid.querySelectorAll('.card').length;
      countEl.textContent = n + ' ' + t('saved');
    }
    function showFavEmpty() {
      countEl.textContent = '0 ' + t('saved');
      grid.innerHTML = '<div class="empty-state" style="grid-column:1/-1"><h2>' + t('noFav') + '</h2><p>' + t('noFavSub') + '</p><p><a class="btn" href="#/browse">' + t('browseAll') + '</a></p></div>';
    }
  }

  function renderBatch() {
    var grid = $('#grid');
    if (!grid || browse.loading) return;
    var next = browse.results.slice(browse.shown, browse.shown + BATCH);
    var lm = $('#loadMore');
    if (!browse.results.length) {
      grid.innerHTML = '<div class="empty-state" style="grid-column:1/-1"><h2>' + t('noMatch') + '</h2><p>' + t('noMatchSub') + '</p></div>';
      updateCount();
      if (lm) lm.disabled = true;
      return;
    }
    if (!next.length) { if (lm) lm.disabled = browse.shown >= browse.results.length; return; }
    var frag = document.createDocumentFragment();
    next.forEach(function (rec) { frag.appendChild(createCard(rec)); });
    grid.appendChild(frag);
    browse.shown += next.length;
    updateCount();
    if (lm) lm.disabled = browse.shown >= browse.results.length;
  }

  /* ---------- top bar / theme ---------- */
  function syncTopbar() {
    document.querySelectorAll('#triggerChips .chip').forEach(function (b) {
      var on = b.dataset.trigger === filters.trigger;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var ts = $('#tagSelect'); if (ts) ts.value = filters.tag;
    var gs = $('#globalSearch'); if (gs && document.activeElement !== gs) gs.value = filters.q;
  }
  function initTopbar() {
    loadManifest().then(function (m) {
      var ts = $('#tagSelect');
      m.topTags.forEach(function (t) {
        var o = document.createElement('option');
        o.value = t.tag; o.textContent = t.tag + ' (' + t.count.toLocaleString('en-US') + ')';
        ts.appendChild(o);
      });
      ts.value = filters.tag;
    });
    $('#tagSelect').addEventListener('change', function () {
      filters.tag = this.value;
      if (parseHash().path !== 'browse') { go('#/browse'); }
      updateBrowseUrl(); refreshBrowse();
    });
    document.querySelectorAll('#triggerChips .chip').forEach(function (b) {
      b.addEventListener('click', function () {
        filters.trigger = b.dataset.trigger;
        syncTopbar();
        if (parseHash().path !== 'browse') { go('#/browse'); }
        updateBrowseUrl(); refreshBrowse();
      });
    });
    var searchInput = $('#globalSearch');
    searchInput.addEventListener('input', debounce(function () {
      filters.q = searchInput.value;
      if (parseHash().path !== 'browse') { go('#/browse'); }
      updateBrowseUrl(); refreshBrowse();
    }, 250));
    document.addEventListener('keydown', function (e) {
      var tag = (e.target.tagName || '').toLowerCase();
      var typing = tag === 'input' || tag === 'textarea' || tag === 'select' || e.target.isContentEditable;
      if (e.key === '/' && !typing) { e.preventDefault(); searchInput.focus(); searchInput.select(); return; }
      if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
      var k = e.key.toLowerCase();
      if (k === 'r') { e.preventDefault(); goRandom(); }
      else if (k === 'f') { e.preventDefault(); go('#/favorites'); }
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        var btn = $(e.key === 'ArrowLeft' ? '#prevBtn' : '#nextBtn');
        if (btn && !btn.disabled) { e.preventDefault(); btn.click(); }
      } else if (e.key === 'Escape') { closeDrawer(); }
    });
    var themeBtn = $('#themeBtn');
    function applyTheme(t) {
      document.documentElement.setAttribute('data-theme', t);
      themeBtn.setAttribute('aria-pressed', t === 'dark' ? 'true' : 'false');
      themeBtn.innerHTML = icon(t === 'dark' ? 'sun' : 'moon');
      try { localStorage.setItem('uilib-theme', t); } catch (e) {}
    }
    var saved = null;
    try { saved = localStorage.getItem('uilib-theme'); } catch (e) {}
    applyTheme(saved || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
    themeBtn.addEventListener('click', function () {
      var cur = document.documentElement.getAttribute('data-theme');
      applyTheme(cur === 'dark' ? 'light' : 'dark');
    });
    /* Pause all animations: pauses CSS animations inside every loaded
       preview iframe (driver toggles an html.uilib-paused class).
       Starts paused when the system prefers reduced motion. */
    var pauseBtn = $('#pauseBtn');
    window.__uilibPaused = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    function applyPaused(p) {
      window.__uilibPaused = p;
      if (!pauseBtn) return;
      pauseBtn.setAttribute('aria-pressed', p ? 'true' : 'false');
      pauseBtn.innerHTML = icon(p ? 'play' : 'pause') + t('animations');
      pauseBtn.title = p ? 'Resume all animations' : 'Pause all animations';
      postToAllFrames('setPaused', { paused: p });
    }
    if (pauseBtn) {
      applyPaused(window.__uilibPaused);
      pauseBtn.addEventListener('click', function () { applyPaused(!window.__uilibPaused); });
    }
    $('#menuBtn').addEventListener('click', openDrawer);
    $('#closeSidebar').addEventListener('click', closeDrawer);
    $('#scrim').addEventListener('click', closeDrawer);
    var langBtn = $('#langBtn');
    if (langBtn) langBtn.addEventListener('click', function () {
      lang = lang === 'bn' ? 'en' : 'bn';
      try { localStorage.setItem('uilib-lang', lang); } catch (e) {}
      applyStaticLang();
      buildTree();
      route();
    });
    $('#favTopBtn').addEventListener('click', function () { go('#/favorites'); });
    var rtBtn = $('#randomTopBtn');
    if (rtBtn) rtBtn.addEventListener('click', goRandom);
    $('#sideFavRow').addEventListener('click', function () { go('#/favorites'); closeDrawer(); });
    updateFavBadges();
  }
  function openDrawer() {
    $('#sidebar').classList.add('open');
    $('#scrim').classList.add('show');
    $('#menuBtn').setAttribute('aria-expanded', 'true');
  }
  function closeDrawer() {
    var sb = $('#sidebar');
    if (!sb) return;
    sb.classList.remove('open');
    $('#scrim').classList.remove('show');
    $('#menuBtn').setAttribute('aria-expanded', 'false');
  }

  /* ---------- sidebar tree ---------- */
  function setActiveTree(cat, id, file) {
    document.querySelectorAll('.tree-row').forEach(function (r) { r.classList.remove('active'); });
    if (cat) {
      var cr = document.querySelector('.tree-row[data-cat="' + cat + '"]');
      if (cr) cr.classList.add('active');
    }
    if (id) {
      var er = document.querySelector('.tree-row[data-el="' + id + '"]');
      if (er) er.classList.add('active');
    }
    if (file) {
      var fr = document.querySelector('.tree-row[data-file="' + file + '"]');
      if (fr) fr.classList.add('active');
    }
  }
  function buildTree() {
    var tree = $('#tree');
    loadManifest().then(function (m) {
      tree.innerHTML = '';
      m.categories.forEach(function (c) {
        var wrap = el('<div class="tree-node"></div>');
        var row = el('<button class="tree-row" role="treeitem" aria-expanded="false" data-cat="' + c.name + '">' +
          '<span class="caret">' + icon('chevron') + '</span><span class="label">' + esc(catName(c.name)) + '</span>' +
          '<span class="count">' + c.count.toLocaleString('en-US') + '</span></button>');
        var kids = el('<div class="tree-children" hidden></div>');
        row.addEventListener('click', function () {
          var open = kids.hidden;
          kids.hidden = !open;
          row.classList.toggle('open', open);
          row.setAttribute('aria-expanded', open ? 'true' : 'false');
          if (open && !kids._loaded) {
            kids._loaded = true;
            kids.innerHTML = '<div class="tree-loading">' + t('loading') + '</div>';
            loadCategory(c.name).then(function (d) {
              kids.innerHTML = '';
              d.elements.forEach(function (rec) { kids.appendChild(elementNode(rec)); });
            });
          }
        });
        wrap.appendChild(row); wrap.appendChild(kids);
        tree.appendChild(wrap);
      });
    });
  }
  function elementNode(rec) {
    var wrap = el('<div class="tree-node"></div>');
    var row = el('<button class="tree-row" role="treeitem" aria-expanded="false" data-el="' + rec.id + '">' +
      '<span class="caret">' + icon('chevron') + '</span><span class="label">' + esc(rec.name) + '</span></button>');
    var kids = el('<div class="tree-children" hidden></div>');
    row.addEventListener('click', function (e) {
      if (e.target.closest('.caret')) {
        var open = kids.hidden;
        kids.hidden = !open;
        row.classList.toggle('open', open);
        row.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (open && !kids._loaded) {
          kids._loaded = true;
          rec.files.forEach(function (f) {
            var tab = f === 'index.html' ? 'html' : f === 'styles.css' ? 'css' : f === 'README.md' ? 'readme' : (f.endsWith('.js') ? 'js' : 'all');
            var fr = el('<button class="tree-row" data-file="' + esc(f) + '"><span class="file-ico">' + icon('file') + '</span><span class="label">' + esc(f) + '</span></button>');
            fr.addEventListener('click', function (ev) {
              ev.stopPropagation();
              go('#/' + rec.category + '/' + rec.id + '?tab=' + tab);
              closeDrawer();
            });
            kids.appendChild(fr);
          });
        }
        return;
      }
      go('#/' + rec.category + '/' + rec.id);
      closeDrawer();
    });
    wrap.appendChild(row); wrap.appendChild(kids);
    return wrap;
  }

  /* ---------- preview page ---------- */

  /* ---------- copy-prompt (AI Studio-ready) ---------- */
  function designPrompt(rec) {
    var lines = [
      'Recreate this UI element in my project, matching it as closely as possible:',
      '',
      'Design: ' + rec.name,
      'Category: ' + rec.category,
      'Description: ' + (rec.description || ''),
    ];
    if (rec.howItWorks) lines.push('How it works: ' + rec.howItWorks);
    if (rec.colors && rec.colors.length) lines.push('Colors: ' + rec.colors.join(', '));
    if (rec.fonts && rec.fonts.length) lines.push('Fonts: ' + rec.fonts.join(', '));
    if (rec.tags && rec.tags.length) lines.push('Tags: ' + rec.tags.join(', '));
    lines.push('Source: ' + (rec.link || (REPO + '/tree/main/' + rec.path)));
    lines.push('Library entry: ' + REPO + '/tree/main/' + rec.path);
    lines.push('');
    lines.push('Strict guard: Do not change the page structure, layout, design, colours, fonts, or any section not named in this task. Keep the site\'s current structure and design exactly as they are — apply ONLY this element, exactly as described above.');
    return lines.join('\n');
  }
  function wirePromptButton(btn, rec) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      copyText(designPrompt(rec), btn);
    });
  }

  /* ---------- copy ---------- */
  function copyText(text, btn) {
    var done = function () {
      var old = btn.innerHTML;
      btn.innerHTML = icon('check') + t('copied');
      setTimeout(function () { btn.innerHTML = old; }, 2000);
    };
    var fallback = function () {
      var ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { btn.textContent = t('copyFailed'); }
      ta.remove();
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else fallback();
  }

  /* ---------- syntax highlighting (per line, block-comment aware) ---------- */
  /* Placeholders use control chars only, so no highlighter regex can match them. */
  function hl(code, lang) {
    var lines = String(code).replace(/\n$/, '').split('\n');
    var state = { com: false };
    return lines.map(function (ln) { return hlLine(ln, lang, state); });
  }
  function hlLine(line, lang, state) {
    var s = esc(line);
    var store = [];
    function keep(cls, txt) {
      store.push('<span class="' + cls + '">' + txt + '</span>');
      return '' + new Array(store.length + 1).join('') + '';
    }
    function restore(t) {
      var prev;
      do {
        prev = t;
        t = t.replace(/(+)/g, function (m, run) { return store[run.length - 1]; });
      } while (t !== prev);
      return t;
    }
    var out;
    if (lang === 'html') out = hlHtml(s, state, keep);
    else if (lang === 'css' || lang === 'js') out = hlCode(s, lang, state, keep);
    else out = s;
    return restore(out);
  }
  function hlHtml(s, state, keep) {
    if (state.com) {
      var he = s.indexOf('--&gt;');
      if (he === -1) return keep('tok-com', s);
      state.com = false;
      return keep('tok-com', s.slice(0, he + 6)) + hlHtml(s.slice(he + 6), state, keep);
    }
    var hi = s.indexOf('&lt;!--');
    if (hi !== -1) {
      var hce = s.indexOf('--&gt;', hi + 7);
      if (hce === -1) { state.com = true; return hlHtmlText(s.slice(0, hi), keep) + keep('tok-com', s.slice(hi)); }
      return hlHtmlText(s.slice(0, hi), keep) + keep('tok-com', s.slice(hi, hce + 6)) + hlHtml(s.slice(hce + 6), state, keep);
    }
    return hlHtmlText(s, keep);
  }
  function hlHtmlText(s, keep) {
    s = s.replace(/"[^"]*"|'[^']*'/g, function (m) { return keep('tok-str', m); });
    s = s.replace(/([\w-]+)(?==)/g, function (m) { return keep('tok-attr', m); });
    s = s.replace(/&lt;\/?[a-zA-Z][\w-]*(?:\s[^&]*?)?\/?&gt;/g, function (m) { return keep('tok-tag', m); });
    return s;
  }
  function hlCode(s, lang, state, keep) {
    if (state.com) {
      var end = s.indexOf('*/');
      if (end === -1) return keep('tok-com', s);
      state.com = false;
      return keep('tok-com', s.slice(0, end + 2)) + hlCode(s.slice(end + 2), lang, state, keep);
    }
    var ci = s.indexOf('/*');
    if (ci !== -1) {
      var ce = s.indexOf('*/', ci + 2);
      if (ce === -1) { state.com = true; return hlCodeLine(s.slice(0, ci), lang, keep) + keep('tok-com', s.slice(ci)); }
      return hlCodeLine(s.slice(0, ci), lang, keep) + keep('tok-com', s.slice(ci, ce + 2)) + hlCode(s.slice(ce + 2), lang, state, keep);
    }
    return hlCodeLine(s, lang, keep);
  }
  function hlCodeLine(s, lang, keep) {
    if (lang === 'css') {
      s = s.replace(/"[^"]*"|'[^']*'/g, function (m) { return keep('tok-str', m); });
      var bi = s.indexOf('{');
      if (bi !== -1) {
        var sel = s.slice(0, bi);
        if (sel.trim()) sel = keep('tok-sel', sel);
        return sel + hlCssDecl(s.slice(bi), keep);
      }
      return hlCssDecl(s, keep);
    }
    s = s.replace(/"[^"]*"|'[^']*'|`[^`]*`/g, function (m) { return keep('tok-str', m); });
    s = s.replace(/(\/\/.*)$/g, function (m) { return keep('tok-com', m); });
    s = s.replace(/\b(function|const|let|var|return|if|else|for|while|new|class|extends|import|export|from|default|typeof|this|true|false|null|undefined|try|catch|switch|case|break|continue|do|of|in|async|await)\b/g, function (m) { return keep('tok-kw', m); });
    s = s.replace(/\b(\d+(?:\.\d+)?)\b/g, function (m) { return keep('tok-num', m); });
    return s;
  }
  function hlCssDecl(s, keep) {
    s = s.replace(/(#[0-9a-fA-F]{3,8})\b/g, function (m) { return keep('tok-val', m); });
    s = s.replace(/\b(\d+(?:\.\d+)?(?:px|rem|em|%|s|ms|deg|vh|vw)?)\b/g, function (m) { return keep('tok-num', m); });
    s = s.replace(/([a-zA-Z-]+)(?=\s*:)/g, function (m) { return keep('tok-prop', m); });
    s = s.replace(/!important/g, function (m) { return keep('tok-kw', m); });
    return s;
  }
  function codeLinesHTML(code, lang) {
    var lines = hl(code, lang);
    return lines.map(function (ln, i) {
      return '<div class="code-line"><span class="ln">' + (i + 1) + '</span><span class="lc">' + (ln || ' ') + '</span></div>';
    }).join('');
  }

  /* ---------- tiny markdown renderer (element READMEs) ---------- */
  function renderMarkdown(md) {
    var html = esc(md);
    var blocks = [];
    html = html.replace(/```(\w*)\n([\s\S]*?)```/g, function (m, lang, code) {
      blocks.push('<pre><code>' + code.replace(/\n$/, '') + '</code></pre>');
      return '@@MDBLOCK@@' + (blocks.length - 1) + '@@';
    });
    html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>')
      .replace(/^## (.+)$/gm, '<h2>$1</h2>')
      .replace(/^# (.+)$/gm, '<h1>$1</h1>');
    html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
    html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
    html = html.replace(/^\s*-\s+(.+)$/gm, '<li>$1</li>');
    html = html.replace(/(<li>[\s\S]*?<\/li>)/g, '<ul>$1</ul>');
    html = html.replace(/^(?!<[hulp]|@@MDBLOCK@@)(.+)$/gm, '<p>$1</p>');
    html = html.replace(/@@MDBLOCK@@(\d+)@@/g, function (m, n) { return blocks[+n]; });
    return html;
  }
  function bodyMarkup(html) {
    var m = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
    return m ? m[1].trim() : html;
  }

  /* ---------- preview page ---------- */
  var previewState = null; // {rec, catData, idx, bg, fitMode, tab, iframe, files}

  function renderPreview(cat, id, params) {
    var tab = params.get('tab') || 'html';
    var gen = navGen;
    document.title = 'Loading… — UI Design Library';
    $('#mobilebar').hidden = false;
    findElement(cat, id).then(function (rec) {
      if (gen !== navGen) return; // user navigated away while loading
      if (!rec) { renderNotFound(); return; }
      document.title = rec.name + ' — UI Design Library';
      loadCategory(cat).then(function (d) {
        if (gen !== navGen) return;
        var idx = -1;
        d.elements.forEach(function (e, i) { if (e.id === id) idx = i; });
        openPreview(rec, d, idx, tab);
      });
    });
  }

  function openPreview(rec, catData, idx, tab) {
    var hasJs = rec.files.some(function (f) { return f.slice(-3) === '.js'; });
    var tabs = [['html', 'HTML'], ['css', 'CSS']];
    if (hasJs) tabs.push(['js', 'JS']);
    tabs.push(['readme', 'README'], ['all', t('allInOne')]);
    if (tabs.map(function (t) { return t[0]; }).indexOf(tab) === -1) tab = 'html';
    recordViewed(rec);
    var prev = idx > 0 ? catData.elements[idx - 1] : null;
    var next = idx >= 0 && idx < catData.elements.length - 1 ? catData.elements[idx + 1] : null;

    var savedBg = loadStageBg();
    previewState = { rec: rec, catData: catData, idx: idx, bg: savedBg.mode, bgColor: savedBg.color, fitMode: 'fit', tab: tab, iframe: null, files: {} };

    view.innerHTML =
      '<div class="crumb"><a href="#/">' + t('home') + '</a> / <a href="#/browse?cat=' + rec.category + '">' + esc(catName(rec.category)) + '</a> / ' + esc(rec.name) + '</div>' +
      '<div class="preview-head"><h1>' + esc(rec.name) + '</h1>' +
        '<span class="badge ' + esc(rec.trigger) + '">' + esc(triggerLabel(rec.trigger)) + '</span>' +
        '<span class="author">' + t('by') + ' ' + esc(rec.author) + '</span>' +
        '<button class="btn small fav-btn-text" id="favBtn" type="button" aria-pressed="' + (isFav(rec.id) ? 'true' : 'false') + '">' + icon('heart') + (isFav(rec.id) ? t('favorited') : t('favorite')) + '</button>' +
        '<span class="nav-arrows">' +
          '<button class="btn small" id="prevBtn"' + (prev ? '' : ' disabled') + '>' + icon('prev') + t('previous') + '</button>' +
          '<button class="btn small" id="nextBtn"' + (next ? '' : ' disabled') + '>' + t('next') + icon('next') + '</button>' +
        '</span></div>' +
      '<div class="preview-layout">' +
      '<div class="stage-wrap">' +
        '<div class="stage-toolbar">' +
          '<button class="btn primary" id="resetBtn">' + icon('reset') + t('reset') + '</button>' +
          '<span class="spacer"></span>' +
          '<span class="seg" id="bgSeg" role="group" aria-label="' + t('stageBg') + '">' +
            '<button data-bg="light">' + t('light') + '</button><button data-bg="dark">' + t('dark') + '</button><button data-bg="checkered">' + t('checkered') + '</button>' +
          '</span>' +
          '<span class="stage-swatches" id="stageSwatches" role="group" aria-label="' + t('stageBg') + '">' +
            STAGE_SWATCHES.map(function (c) {
              return '<button class="swatch" type="button" data-color="' + c + '" style="background:' + c + '" aria-label="' + c + '" title="' + c + '"></button>';
            }).join('') +
            '<label class="color-pick" title="' + t('customColor') + '">' + icon('code') +
              '<input type="color" id="stageColor" value="#212121" aria-label="' + t('customColor') + '"></label>' +
          '</span>' +
          '<span class="seg" id="fitSeg" role="group" aria-label="Preview size">' +
            '<button data-fit="fit" class="active">' + t('fit') + '</button><button data-fit="actual">100%</button>' +
          '</span>' +
          '<button class="btn" id="fsBtn">' + icon('expand') + t('fullscreen') + '</button>' +
        '</div>' +
        '<div class="stage" id="stage">' +
          '<div id="stageFrame" style="width:100%;height:100%"></div>' +
          '<div class="stage-hex" id="stageHex"></div>' +
        '</div>' +
        '<div class="stage-meta">' +
          '<p class="live-note">' + t('liveNote') + '</p>' +
          '<p><span class="label">' + t('howItWorks') + '</span> ' + esc(rec.description) + ' ' + esc(rec.howItWorks) + '</p>' +
        '</div>' +
      '</div>' +
      '<div class="code-block">' +
        '<div class="code-head">' +
          '<div class="tabs" role="tablist">' +
            tabs.map(function (t) { return '<button class="tab' + (t[0] === tab ? ' active' : '') + '" data-tab="' + t[0] + '" role="tab">' + t[1] + '</button>'; }).join('') +
          '</div>' +
          '<div class="code-actions">' +
            '<label class="wrap-toggle"><input type="checkbox" id="wrapToggle"> ' + t('wrap') + '</label>' +
            '<button class="btn small" id="copyTabBtn">' + icon('copy') + t('copy') + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="code-view" id="codeView"><pre><code id="codeContent">' + t('loadingCode') + '</code></pre></div>' +
      '</div>' +
      '</div>' +
      '<div class="preview-actions">' +
        '<button class="btn primary" id="copyAllBtn">' + icon('copy') + t('copyAll') + '</button>' +
        '<button class="btn" id="copyPromptBtn" title="Copy an AI Studio-ready prompt for this design">' + icon('copy') + t('copyPrompt') + '</button>' +
        '<button class="btn" id="copyVarsBtn" type="button">' + icon('code') + t('copyVars') + '</button>' +
        '<button class="btn" id="dlBtn">' + icon('download') + t('downloadHtml') + '</button>' +
        '<button class="btn" id="dlZipBtn">' + icon('download') + t('downloadZip') + '</button>' +
        '<button class="btn" id="openBtn">' + icon('open') + t('openNewTab') + '</button>' +
        '<a class="btn" id="ghBtn" href="' + REPO + '/tree/main/' + rec.path + '" target="_blank" rel="noopener">' + t('viewOnGithub') + icon('open') + '</a>' +
      '</div>' +
      '<p class="credit">' + t('by') + ' <strong>' + esc(rec.author) + '</strong> · Original on <a href="' + esc(rec.link) + '" target="_blank" rel="noopener">Uiverse.io</a> · MIT License — free for personal and commercial use.</p>';

    if (prev) $('#prevBtn').addEventListener('click', function () { go('#/' + rec.category + '/' + prev.id); });
    if (next) $('#nextBtn').addEventListener('click', function () { go('#/' + rec.category + '/' + next.id); });

    var favBtn = $('#favBtn');
    if (favBtn) wireFavButton(favBtn, rec);
    var copyPromptBtn = $('#copyPromptBtn');
    if (copyPromptBtn) wirePromptButton(copyPromptBtn, rec);
    var copyVarsBtn = $('#copyVarsBtn');
    if (copyVarsBtn) copyVarsBtn.addEventListener('click', function () {
      fetchText(rec.path + 'index.html').then(function (txt) {
        var seen = {}, vars = [];
        var re = /(--[\w-]+)\s*:\s*([^;{}]+);/g, m;
        while ((m = re.exec(txt)) !== null) {
          if (!seen[m[1]]) { seen[m[1]] = true; vars.push('  ' + m[1] + ': ' + m[2].trim() + ';'); }
        }
        if (!vars.length) {
          var old = copyVarsBtn.innerHTML;
          copyVarsBtn.innerHTML = icon('check') + t('noVars');
          setTimeout(function () { copyVarsBtn.innerHTML = old; }, 2000);
          return;
        }
        copyText(':root {\n' + vars.join('\n') + '\n}', copyVarsBtn);
      });
    });

    applyStageBg();
    mountStageFrame();
    wirePreviewControls();
    wireMobileBar();
    showTab(tab);
    ensureTreeOpen(rec.category, rec.id, tab);
    setActiveTree(rec.category, rec.id, tabFile(tab, rec));
  }

  function tabFile(tab, rec) {
    if (tab === 'html') return 'index.html';
    if (tab === 'css') return 'styles.css';
    if (tab === 'readme') return 'README.md';
    if (tab === 'js') { var j = rec.files.filter(function (f) { return f.slice(-3) === '.js'; }); return j[0] || 'index.html'; }
    return 'index.html';
  }

  function mountStageFrame() {
    var st = previewState, holder = $('#stageFrame');
    if (!holder) return;
    holder.innerHTML = '';
    holder._fitMode = st.fitMode;
    st.iframe = attachPreview(holder, st.rec);
  }

  function postToFrame(cmd, extra) {
    var st = previewState;
    if (!st || !st.iframe || !st.iframe.contentWindow) return;
    var msg = { uilib: 1, cmd: cmd };
    if (extra) for (var k in extra) msg[k] = extra[k];
    try { st.iframe.contentWindow.postMessage(msg, '*'); } catch (e) {}
  }
  /* Post a driver command to every loaded preview iframe on the page
     (grid, strip and preview stage). Used by the Pause-all toggle. */
  function postToAllFrames(cmd, extra) {
    var msg = { uilib: 1, cmd: cmd };
    if (extra) for (var k in extra) msg[k] = extra[k];
    document.querySelectorAll('iframe').forEach(function (f) {
      try { if (f.contentWindow) f.contentWindow.postMessage(msg, '*'); } catch (e) {}
    });
  }
  function applyFitMode() {
    var st = previewState;
    if (!st) return;
    var holder = $('#stageFrame');
    if (holder) {
      holder._fitMode = st.fitMode;
      if (st.iframe && st.iframe.classList.contains('vp-frame')) fitVpFrame(holder);
      else postToFrame('mode', { mode: st.fitMode });
    }
    document.querySelectorAll('#fitSeg button').forEach(function (x) {
      x.classList.toggle('active', x.dataset.fit === st.fitMode);
    });
  }
  /* Stage background: light / dark / checkered presets, preset swatches,
     or any custom colour. Persisted per visitor in localStorage. */
  var STAGE_SWATCHES = ['#ffffff', '#f7f4ee', '#e2efec', '#212121', '#0a1e3c'];
  var STAGE_BG_KEY = 'uilib-stage-bg';
  function loadStageBg() {
    try {
      var raw = localStorage.getItem(STAGE_BG_KEY);
      if (raw) {
        var o = JSON.parse(raw);
        if (o && o.mode) return { mode: o.mode, color: o.color || '#212121' };
      }
    } catch (e) {}
    return { mode: 'dark', color: '#212121' };
  }
  function saveStageBg() {
    var st = previewState;
    try { localStorage.setItem(STAGE_BG_KEY, JSON.stringify({ mode: st.bg, color: st.bgColor })); } catch (e) {}
  }
  function applyStageBg() {
    var st = previewState, stage = $('#stage');
    if (!st || !stage) return;
    stage.classList.remove('bg-light', 'bg-dark', 'bg-checkered', 'bg-custom');
    stage.style.background = '';
    var hex = $('#stageHex');
    if (st.bg === 'custom') {
      stage.classList.add('bg-custom');
      stage.style.background = st.bgColor;
      if (hex) hex.textContent = st.bgColor;
    } else {
      stage.classList.add('bg-' + st.bg);
      if (hex) hex.textContent = st.bg === 'dark' ? '#212121' : st.bg === 'light' ? '#ffffff' : t('checkeredLabel');
    }
    document.querySelectorAll('#bgSeg button').forEach(function (x) {
      x.classList.toggle('active', x.dataset.bg === st.bg);
    });
    document.querySelectorAll('#stageSwatches .swatch').forEach(function (x) {
      x.classList.toggle('active', st.bg === 'custom' && x.dataset.color === st.bgColor);
    });
    var picker = $('#stageColor');
    if (picker && st.bg === 'custom') picker.value = st.bgColor;
  }
  function wirePreviewControls() {
    var st = previewState;
    $('#resetBtn').addEventListener('click', function () { mountStageFrame(); });
    $('#fitSeg').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-fit]'); if (!b) return;
      st.fitMode = b.dataset.fit;
      applyFitMode();
    });
    $('#bgSeg').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-bg]'); if (!b) return;
      st.bg = b.dataset.bg;
      saveStageBg();
      applyStageBg();
      postToFrame('remeasure');
    });
    var swatches = $('#stageSwatches');
    if (swatches) swatches.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-color]'); if (!b) return;
      st.bg = 'custom';
      st.bgColor = b.dataset.color;
      saveStageBg();
      applyStageBg();
      postToFrame('remeasure');
    });
    var picker = $('#stageColor');
    if (picker) picker.addEventListener('input', function () {
      st.bg = 'custom';
      st.bgColor = picker.value;
      saveStageBg();
      applyStageBg();
    });
    $('#fsBtn').addEventListener('click', function () {
      var stage = $('#stage');
      if (document.fullscreenElement) document.exitFullscreen();
      else if (stage.requestFullscreen) stage.requestFullscreen();
    });
  }
  function wireMobileBar() {
    var mb = $('#mobilebar');
    mb.classList.add('show');
    $('#mobileReset').onclick = function () { mountStageFrame(); };
    $('#mobileCopy').onclick = function () { copyAllCode(this); };
  }

  function loadPreviewFiles() {
    var st = previewState, rec = st.rec;
    var jobs = {
      html: fetchText(rec.path + 'index.html').then(bodyMarkup),
      css: fetchText(rec.path + 'styles.css'),
      all: fetchText(rec.path + 'index.html'),
      readme: fetchText(rec.path + 'README.md')
    };
    var jsFile = rec.files.filter(function (f) { return f.slice(-3) === '.js'; })[0];
    if (jsFile) jobs.js = fetchText(rec.path + jsFile);
    return Promise.all(Object.keys(jobs).map(function (k) {
      return jobs[k].then(function (t) { st.files[k] = t; }).catch(function () { st.files[k] = ''; });
    }));
  }

  function showTab(tab) {
    var st = previewState; if (!st) return;
    st.tab = tab;
    document.querySelectorAll('.tab').forEach(function (b) { b.classList.toggle('active', b.dataset.tab === tab); });
    var cv = $('#codeView');
    if (tab === 'readme') {
      cv.innerHTML = '<div class="readme-view" id="readmeView">' + t('loading') + '</div>';
      loadPreviewFiles().then(function () {
        var rv = $('#readmeView');
        if (rv) rv.innerHTML = renderMarkdown(st.files.readme || 'No README found.');
      });
      return;
    }
    cv.innerHTML = '<pre><code id="codeContent">' + t('loadingCode') + '</code></pre>';
    loadPreviewFiles().then(function () {
      var lang = tab === 'css' ? 'css' : tab === 'js' ? 'js' : 'html';
      var code = st.files[tab] || '';
      var cc = $('#codeContent');
      if (!cc || previewState !== st) return;
      cc.innerHTML = codeLinesHTML(code, lang);
    });
    document.querySelectorAll('.tab').forEach(function (b) {
      b.onclick = function () {
        var p = new URLSearchParams(location.hash.split('?')[1] || '');
        p.set('tab', b.dataset.tab);
        history.replaceState(null, '', '#/' + st.rec.category + '/' + st.rec.id + '?' + p.toString());
        showTab(b.dataset.tab);
        setActiveTree(st.rec.category, st.rec.id, tabFile(b.dataset.tab, st.rec));
      };
    });
    var copyBtn = $('#copyTabBtn');
    if (copyBtn) copyBtn.onclick = function () {
      var t = st.files[st.tab] || '';
      copyText(t, this);
    };
    var wrap = $('#wrapToggle');
    if (wrap) wrap.onchange = function () { cv.classList.toggle('wrap', this.checked); };
    var ca = $('#copyAllBtn');
    if (ca) ca.onclick = function () { copyAllCode(this); };
    var dl = $('#dlBtn');
    if (dl) dl.onclick = function () {
      var blob = new Blob([st.files.all || ''], { type: 'text/html' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = st.rec.id + '.html';
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    };
    var dz = $('#dlZipBtn');
    if (dz) dz.onclick = function () { downloadZip(st.rec); };
    var ob = $('#openBtn');
    if (ob) ob.onclick = function () { window.open(st.rec.path + 'index.html', '_blank'); };
  }

  /* ---------- download as ZIP (store-only, no dependencies) ----------
     Minimal ZIP writer: uncompressed entries, CRC-32, UTF-8 names.
     Works offline on GitHub Pages; no CDN library needed. */
  var CRC_TABLE = null;
  function crc32(bytes) {
    if (!CRC_TABLE) {
      CRC_TABLE = [];
      for (var n = 0; n < 256; n++) {
        var c = n;
        for (var k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
        CRC_TABLE[n] = c >>> 0;
      }
    }
    var crc = 0xFFFFFFFF;
    for (var i = 0; i < bytes.length; i++) crc = CRC_TABLE[(crc ^ bytes[i]) & 0xFF] ^ (crc >>> 8);
    return (crc ^ 0xFFFFFFFF) >>> 0;
  }
  function makeZip(files) {
    var enc = new TextEncoder();
    var chunks = [], central = [], offset = 0;
    files.forEach(function (f) {
      var name = enc.encode(f.name);
      var data = enc.encode(f.text);
      var crc = crc32(data);
      var local = new DataView(new ArrayBuffer(30));
      local.setUint32(0, 0x04034b50, true);
      local.setUint16(4, 20, true);
      local.setUint16(6, 0x0800, true); /* UTF-8 filename flag */
      local.setUint16(8, 0, true);      /* store, no compression */
      local.setUint32(14, crc, true);
      local.setUint32(18, data.length, true);
      local.setUint32(22, data.length, true);
      local.setUint16(26, name.length, true);
      chunks.push(new Uint8Array(local.buffer), name, data);
      var cen = new DataView(new ArrayBuffer(46));
      cen.setUint32(0, 0x02014b50, true);
      cen.setUint16(4, 20, true);
      cen.setUint16(6, 20, true);
      cen.setUint16(8, 0x0800, true);
      cen.setUint32(16, crc, true);
      cen.setUint32(20, data.length, true);
      cen.setUint32(24, data.length, true);
      cen.setUint16(28, name.length, true);
      cen.setUint32(42, offset, true);
      central.push(new Uint8Array(cen.buffer), name);
      offset += 30 + name.length + data.length;
    });
    var centralSize = central.reduce(function (a, c) { return a + c.length; }, 0);
    var end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true);
    end.setUint16(8, files.length, true);
    end.setUint16(10, files.length, true);
    end.setUint32(12, centralSize, true);
    end.setUint32(16, offset, true);
    return new Blob(chunks.concat(central, [new Uint8Array(end.buffer)]), { type: 'application/zip' });
  }
  function downloadZip(rec) {
    var jsFile = rec.files.filter(function (f) { return f.slice(-3) === '.js'; })[0];
    var jobs = [
      fetchText(rec.path + 'index.html'),
      fetchText(rec.path + 'styles.css').catch(function () { return ''; })
    ];
    if (jsFile) jobs.push(fetchText(rec.path + jsFile).catch(function () { return ''; }));
    Promise.all(jobs).then(function (texts) {
      var readme = '# ' + rec.name + '\n\n' +
        '- Category: ' + rec.category + '\n' +
        '- Author: ' + rec.author + '\n' +
        '- Source: ' + (rec.link || '') + '\n' +
        '- Library: https://mr-10.github.io/ui-design-library/#/' + rec.category + '/' + rec.id + '\n' +
        '- License: MIT\n\n' +
        (rec.description || '') + '\n\n' +
        'Open index.html in a browser to see it running.\n';
      var files = [
        { name: rec.id + '/index.html', text: texts[0] },
        { name: rec.id + '/styles.css', text: texts[1] }
      ];
      if (jsFile) files.push({ name: rec.id + '/' + jsFile, text: texts[2] });
      files.push({ name: rec.id + '/README.md', text: readme });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(makeZip(files));
      a.download = rec.id + '.zip';
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    });
  }

  function copyAllCode(btn) {
    var st = previewState; if (!st) return;
    if (st.files.all) { copyText(st.files.all, btn); return; }
    fetchText(st.rec.path + 'index.html').then(function (t) {
      st.files.all = t; copyText(t, btn);
    });
  }

  /* ---------- sidebar expansion for current element ---------- */
  function ensureTreeOpen(cat, id, tab) {
    var tries = 0;
    var timer = setInterval(function () {
      tries++;
      var catRow = document.querySelector('.tree-row[data-cat="' + cat + '"]');
      if (!catRow) { if (tries > 14) clearInterval(timer); return; }
      var kids = catRow.parentElement.querySelector('.tree-children');
      if (kids && kids.hidden) catRow.click();
      var elRow = document.querySelector('.tree-row[data-el="' + id + '"]');
      if (elRow) {
        elRow.scrollIntoView({ block: 'nearest' });
        var ek = elRow.parentElement.querySelector('.tree-children');
        if (ek && ek.hidden) {
          var caret = elRow.querySelector('.caret');
          if (caret) caret.dispatchEvent(new MouseEvent('click', { bubbles: true }));
        }
        clearInterval(timer);
      }
      if (tries > 14) clearInterval(timer);
    }, 200);
  }

  /* ---------- keyboard ---------- */
  document.addEventListener('keydown', function (e) {
    var tag = (e.target.tagName || '').toLowerCase();
    var typing = tag === 'input' || tag === 'textarea' || tag === 'select' || e.target.isContentEditable;
    if (typing || !previewState) return;
    var st = previewState;
    if (e.key === 'ArrowLeft' && st.idx > 0) { go('#/' + st.rec.category + '/' + st.catData.elements[st.idx - 1].id); }
    if (e.key === 'ArrowRight' && st.idx >= 0 && st.idx < st.catData.elements.length - 1) { go('#/' + st.rec.category + '/' + st.catData.elements[st.idx + 1].id); }
  });

  applyStaticLang();
  initTopbar();
  buildTree();
  loadOverrides().then(function () { route(); });
})();
