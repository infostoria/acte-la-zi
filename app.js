/* Acte la Zi — aplicația */
(function () {
  'use strict';
  var C = window.ActeCore;
  var KEY = 'acteLaZi.v1';
  var STATE_CACHE = 'acte-la-zi-stare';

  /* ---------- Culori și pictograme ---------- */
  // bg = fundalul butonului, fg = pictograma, dk = textul butonului
  var COLORS = {
    blue: { bg: '#DCE8F6', fg: '#2F65A0', dk: '#1C4A7C' }, green: { bg: '#D8EEE1', fg: '#27804F', dk: '#1A5E3B' },
    sand: { bg: '#F8E6CC', fg: '#B06A1F', dk: '#844A10' }, teal: { bg: '#D3EBEB', fg: '#23797A', dk: '#165B5B' },
    lav: { bg: '#E4DDF5', fg: '#6249A6', dk: '#463184' }, rose: { bg: '#F7DCDA', fg: '#B4473F', dk: '#8C3027' },
    gray: { bg: '#E1E6EC', fg: '#4D5A67', dk: '#323E49' }, olive: { bg: '#E9EBCF', fg: '#6C7720', dk: '#4F5812' }
  };

  var ICONS = {
    id: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2.2"/><path d="M6 16.2c.6-1.5 1.7-2.2 3-2.2s2.4.7 3 2.2M14.5 10h4M14.5 13.5h4"/>',
    license: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.6"/><path d="M3.4 10.6 9.5 11.4M14.5 11.4l6.1-.8M12 14.6V21"/>',
    car: '<path d="M3 13l2-5a2 2 0 0 1 1.9-1.3h10.2A2 2 0 0 1 19 8l2 5v4a1 1 0 0 1-1 1h-1.5M3 13v4a1 1 0 0 0 1 1h1.5M3 13h18M9.5 18h5"/><circle cx="7.5" cy="18" r="1.8"/><circle cx="16.5" cy="18" r="1.8"/>',
    shield: '<path d="M12 3l7 3v5c0 4.6-3 8.1-7 10-4-1.9-7-5.4-7-10V6z"/><path d="M9 12l2.2 2.2L15.5 10"/>',
    wrench: '<path d="M14.7 6.3a4 4 0 0 0-5.3 5.3L4 17l3 3 5.4-5.4a4 4 0 0 0 5.3-5.3l-2.6 2.6-2.3-.6-.6-2.3z"/>',
    trailer: '<rect x="2" y="7" width="14" height="8" rx="1.5"/><path d="M16 13h5.5M5 11h8"/><circle cx="9" cy="17.5" r="2"/>',
    card: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h3.5"/>',
    passport: '<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M9 10h6M12 7c-1 1-1 5 0 6M12 7c1 1 1 5 0 6M9 16.5h6"/>',
    house: '<path d="M3.5 11 12 4l8.5 7M5.5 9.5V20h13V9.5M10 20v-5h4v5"/>',
    health: '<path d="M12 20s-7.5-4.4-7.5-10A4.2 4.2 0 0 1 12 7.6 4.2 4.2 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10z"/><path d="M12 10.5v4M10 12.5h4"/>',
    doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
    bolt: '<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>',
    road: '<path d="M7 21 10 3M17 21 14 3M12 6v2M12 11v2M12 16v2"/>',
    phone: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 17.5h2"/>',
    paw: '<circle cx="8" cy="8" r="1.8"/><circle cx="16" cy="8" r="1.8"/><circle cx="5" cy="12.5" r="1.6"/><circle cx="19" cy="12.5" r="1.6"/><path d="M12 12c-2.5 0-5 3.5-5 5.5 0 1.5 1.5 2 2.5 2s1.6-.6 2.5-.6 1.5.6 2.5.6 2.5-.5 2.5-2c0-2-2.5-5.5-5-5.5z"/>',
    gas: '<path d="M12 3c2.5 3 5 5.6 5 9a5 5 0 0 1-10 0c0-1.7.7-3 1.6-4 .3 1.4 1 2 1.9 2C10.5 7.5 11 5 12 3z"/>'
  };
  var ICON_ORDER = ['id', 'license', 'car', 'shield', 'wrench', 'trailer', 'card', 'passport', 'house', 'health', 'doc', 'bolt', 'road', 'phone', 'paw', 'gas'];

  var UI = {
    plus: '<path d="M12 5v14M5 12h14"/>',
    back: '<path d="M15 18l-6-6 6-6"/>',
    bell: '<path d="M18 16v-5a6 6 0 0 0-12 0v5l-2 2h16zM10 20a2 2 0 0 0 4 0"/>',
    belloff: '<path d="M18 16v-5a6 6 0 0 0-9.5-4.9M6 9.5V16l-2 2h14M10 20a2 2 0 0 0 4 0M3 3l18 18"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 10"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    renew: '<path d="M20 11a8 8 0 0 0-14.5-4.6L4 8M4 4v4h4M4 13a8 8 0 0 0 14.5 4.6L20 16M20 20v-4h-4"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    upload: '<path d="M12 16V5M7 10l5-5 5 5M5 20h14"/>',
    share: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/>'
  };

  function svg(paths, sw) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (sw || 1.8) +
      '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths + '</svg>';
  }
  function icon(name) { return svg(ICONS[name] || ICONS.doc); }
  function ui(name, sw) { return svg(UI[name], sw); }
  function col(t) { return COLORS[(t && t.color)] || COLORS.gray; }
  function tvars(t) { var c = col(t); return '--tbg:' + c.bg + ';--tfg:' + c.fg + ';--tdk:' + c.dk; }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function plural(n, one, many) { return n === 1 ? '1 ' + one : (n % 100 >= 20 || n % 100 === 0 && n > 0 ? n + ' de ' + many : n + ' ' + many); }
  function $(sel, root) { return (root || document).querySelector(sel); }

  /* ---------- Date ---------- */
  function defaultState() {
    return {
      version: 1,
      types: [
        { id: 'ci', name: 'Buletin / CI', icon: 'id', color: 'blue' },
        { id: 'permis', name: 'Permis auto', icon: 'license', color: 'green' },
        { id: 'asig-masina', name: 'Asigurare mașină', icon: 'shield', color: 'sand' },
        { id: 'itp-masina', name: 'ITP mașină', icon: 'car', color: 'teal' },
        { id: 'asig-remorca', name: 'Asigurare remorcă', icon: 'shield', color: 'lav' },
        { id: 'itp-remorca', name: 'ITP remorcă', icon: 'trailer', color: 'rose' },
        { id: 'card-salariu', name: 'Card salariu', icon: 'card', color: 'gray' }
      ],
      members: [],
      docs: [],
      prefs: { mode: 'tiles', member: '', hideNotifBanner: false, scale: 2 }
    };
  }

  var memoryStore = null;
  function load() {
    var raw = null;
    try { raw = localStorage.getItem(KEY); } catch (e) { raw = memoryStore; }
    if (!raw) return defaultState();
    try { return normalize(JSON.parse(raw)); } catch (e) { return defaultState(); }
  }
  function normalize(s) {
    var d = defaultState();
    s = s || {};
    s.types = Array.isArray(s.types) ? s.types : d.types;
    s.members = Array.isArray(s.members) ? s.members : [];
    s.docs = Array.isArray(s.docs) ? s.docs : [];
    s.prefs = Object.assign({}, d.prefs, s.prefs || {});
    s.version = 1;
    return s;
  }
  var state = load();
  var persisted = false;

  function save() {
    var raw = JSON.stringify(state);
    try { localStorage.setItem(KEY, raw); } catch (e) { memoryStore = raw; }
    syncForServiceWorker();
    if (!persisted && navigator.storage && navigator.storage.persist) { persisted = true; navigator.storage.persist().catch(function () {}); }
  }

  function syncForServiceWorker() {
    if (!('caches' in window)) return;
    var data = JSON.stringify({ types: state.types, members: state.members, docs: state.docs });
    caches.open(STATE_CACHE).then(function (c) {
      return c.put('./__stare.json', new Response(data, { headers: { 'Content-Type': 'application/json' } }));
    }).catch(function () {});
  }

  function typeById(id) { return state.types.find(function (t) { return t.id === id; }); }
  function memberById(id) { return state.members.find(function (m) { return m.id === id; }); }
  function docById(id) { return state.docs.find(function (d) { return d.id === id; }); }
  function memberName(id) { var m = memberById(id); return m ? m.name : 'Toată familia'; }

  function filteredDocs() {
    var f = state.prefs.member;
    return state.docs.filter(function (d) { return !f || d.memberId === f || (f === '__comun' && !d.memberId); });
  }
  function sortByExpiry(list) {
    return list.slice().sort(function (a, b) { return (a.expiry || '9999').localeCompare(b.expiry || '9999'); });
  }
  function docInfo(d) {
    var days = C.daysLeft(d);
    return { days: days, st: C.status(days) };
  }

  /* ---------- Navigare ---------- */
  var view = { name: 'home', typeId: null };
  var ignorePop = false;

  window.addEventListener('popstate', function () {
    if (ignorePop) { ignorePop = false; return; }
    var dlg = $('#sheet');
    if (dlg.open) { dlg.close(); return; }
    if (view.name === 'type') { view = { name: 'home' }; render(); window.scrollTo(0, 0); }
  });

  function openType(id) {
    view = { name: 'type', typeId: id };
    history.pushState({ v: 'type' }, '');
    render(); window.scrollTo(0, 0);
  }
  function goBack() { history.back(); }

  /* ---------- Randare ---------- */
  var app = $('#app');

  function render() {
    document.body.classList.toggle('on-type', view.name === 'type');
    if (view.name === 'type' && typeById(view.typeId)) renderType();
    else { view = { name: 'home' }; renderHome(); }
  }

  function renderHome() {
    var docs = filteredDocs();
    var counts = { expired: 0, urgent: 0, soon: 0, month: 0, ok: 0 };
    docs.forEach(function (d) { var s = docInfo(d).st.cls; if (counts[s] !== undefined) counts[s]++; });
    var attention = sortByExpiry(docs.filter(function (d) { var x = docInfo(d).days; return x !== null && x <= 31; }));

    var h = '';
    if (notifBannerVisible()) {
      h += '<div class="banner">' + '<span style="color:#B9752B">' + svg(UI.bell, 2) + '</span>' +
        '<p><b>Pornește notificările</b> ca să primești mementourile cu o lună, 10 zile și 3 zile înainte.</p>' +
        '<button class="btn small primary" data-act="notif-enable">Pornește</button>' +
        '<button class="x" data-act="hide-banner" aria-label="Închide">×</button></div>';
    }

    if (state.docs.length) {
      h += '<div class="stats">' +
        stat(counts.expired, 'Expirate', 'var(--st-expired)') +
        stat(counts.urgent + counts.soon, 'În 10 zile', 'var(--st-soon)') +
        stat(counts.month, 'În 30 de zile', 'var(--st-month)') +
        stat(counts.ok, 'Valabile', 'var(--st-ok)') + '</div>';

      h += '<div class="section-title"><h2>De urmărit</h2><small>expirate sau în următoarele 30 de zile</small></div>';
      if (attention.length) h += '<div class="list">' + attention.map(function (d) { return docRow(d, true); }).join('') + '</div>';
      else h += '<div class="calm">' + ui('check', 2) + 'Nimic nu expiră în următoarele 30 de zile.</div>';
    } else {
      h += '<div class="empty"><img src="icons/logo.svg" alt="" width="72" height="72" style="margin:0 auto 8px;border-radius:18px">' +
        '<h2 style="margin:6px 0 0">Bine ai venit!</h2><p>Apasă pe un buton pătrat de mai jos ca să adaugi primul act,<br>sau pe <b>Adaugă act</b>.</p></div>';
    }

    // Bara de filtrare
    var mopts = '<option value="">Toată familia</option>' +
      (state.members.length ? '<option value="__comun"' + (state.prefs.member === '__comun' ? ' selected' : '') + '>Doar actele comune</option>' : '') +
      state.members.map(function (m) { return '<option value="' + esc(m.id) + '"' + (state.prefs.member === m.id ? ' selected' : '') + '>' + esc(m.name) + '</option>'; }).join('');
    h += '<div class="toolbar"><select id="member-filter" aria-label="Arată actele pentru">' + mopts + '</select>' +
      '<div class="seg" role="tablist"><button data-act="mode" data-mode="tiles" class="' + (state.prefs.mode !== 'list' ? 'on' : '') + '">Pe tipuri</button>' +
      '<button data-act="mode" data-mode="list" class="' + (state.prefs.mode === 'list' ? 'on' : '') + '">După dată</button></div></div>';

    if (state.prefs.mode === 'list') {
      var all = sortByExpiry(docs);
      h += all.length ? '<div class="list">' + all.map(function (d) { return docRow(d, false); }).join('') + '</div>'
        : '<div class="empty"><p>Nu există acte pentru selecția aceasta.</p></div>';
    } else {
      h += '<div class="grid">' + state.types.map(function (t) { return tile(t, docs); }).join('') +
        '<button class="tile add" data-act="add-type"><span class="plus">' + svg(UI.plus, 2.6) + '</span><span class="tile-name">Tip nou</span></button></div>';
    }
    h += '<footer class="semnatura"><p>✨ Acum ai totul la zi și nu mai afli de la poliție că a expirat <span style="white-space:nowrap">ITP-ul. 😄</span></p>' +
      '<p class="autor">Lupașcu Veronica © 2026</p></footer>';
    app.innerHTML = h;
  }

  function stat(n, label, color) {
    return '<div class="stat" style="--c:' + color + '"><b>' + n + '</b><span>' + label + '</span></div>';
  }

  function tile(t, docs) {
    var mine = sortByExpiry(docs.filter(function (d) { return d.typeId === t.id; }));
    var next = mine[0];
    var meta, flag = '';
    if (next) {
      var inf = docInfo(next);
      meta = plural(mine.length, 'act', 'acte') + '<span class="d"><span class="dot st-' + inf.st.cls + '"></span>' + C.fmt(next.expiry) + '</span>';
      var FLAG = { expired: 'Expirat', urgent: 'Urgent', soon: '≤ 10 zile', month: '≤ 30 zile' };
      if (FLAG[inf.st.cls]) flag = '<span class="flag st-' + inf.st.cls + '">' + FLAG[inf.st.cls] + '</span>';
    } else meta = 'niciun act';
    return '<button class="tile" data-act="open-type" data-id="' + esc(t.id) + '" style="' + tvars(t) + '">' +
      '<span class="tile-ico">' + icon(t.icon) + '</span>' +
      '<span class="tile-name">' + esc(t.name) + '</span><span class="tile-meta">' + meta + '</span>' + flag + '</button>';
  }

  function docRow(d, withRenew) {
    var t = typeById(d.typeId) || { name: 'Document', icon: 'doc', color: 'gray' };
    var inf = docInfo(d);
    var who = [d.memberId ? memberName(d.memberId) : 'Toată familia', d.detail].filter(Boolean).join(' · ');
    var side = withRenew && inf.days !== null && inf.days <= 10
      ? '<div class="row-side"><button class="btn small soft" data-act="renew" aria-label="Reînnoit" title="Reînnoit" data-id="' + esc(d.id) + '">' + ui('renew') + '<span class="lbl">Reînnoit</span></button></div>' : '';
    return '<div class="row st-' + inf.st.cls + '"><button class="row-main" data-act="edit-doc" data-id="' + esc(d.id) + '">' +
      '<span class="ico" style="' + tvars(t) + '">' + icon(t.icon) + '</span>' +
      '<span class="row-text"><b>' + esc(t.name) + '</b><small>' + esc(who) + '</small></span>' +
      '<span class="row-date"><b>' + C.fmt(d.expiry) + '</b><span class="pill st-' + inf.st.cls + '">' + esc(C.daysText(inf.days)) + '</span></span>' +
      '</button>' + side + '</div>';
  }

  function renderType() {
    var t = typeById(view.typeId);
    var docs = sortByExpiry(state.docs.filter(function (d) { return d.typeId === t.id; }));
    var h = '<button class="back" data-act="back">' + ui('back', 2.2) + 'Înapoi</button>' +
      '<div class="type-head"><span class="ico" style="' + tvars(t) + '">' + icon(t.icon) + '</span><h2>' + esc(t.name) + '</h2></div>' +
      '<div class="type-actions"><button class="btn primary" data-act="add-doc" data-type="' + esc(t.id) + '">' + svg(UI.plus, 2.4) + 'Adaugă ' + esc(t.name) + '</button>' +
      '<button class="btn" data-act="edit-type" data-id="' + esc(t.id) + '">' + ui('edit') + 'Redenumește</button></div>';
    if (!docs.length) {
      h += '<div class="empty"><span class="ico" style="margin:0 auto;' + tvars(t) + '">' + icon(t.icon) + '</span>' +
        '<p>Încă nu ai adăugat niciun act de tipul acesta.</p>' +
        '<button class="btn primary" data-act="add-doc" data-type="' + esc(t.id) + '">' + svg(UI.plus, 2.4) + 'Adaugă primul</button></div>';
    } else {
      h += docs.map(docCard).join('');
    }
    app.innerHTML = h;
  }

  function docCard(d) {
    var inf = docInfo(d);
    var rem = d.reminders || {};
    var who = d.memberId ? memberName(d.memberId) : 'Toată familia';
    var rems = C.REMINDERS.map(function (r) {
      return '<span class="rem' + (rem[r.key] === false ? ' off' : '') + '">🔔 ' + r.short + '</span>';
    }).join('');
    return '<div class="card st-' + inf.st.cls + '">' +
      '<div class="card-top"><div><h3>' + esc(who) + '</h3>' + (d.detail ? '<div class="who">' + esc(d.detail) + '</div>' : '') + '</div>' +
      '<span class="pill st-' + inf.st.cls + '">' + inf.st.label + '</span></div>' +
      '<div class="exp">' + C.fmt(d.expiry) + '</div><div class="left">' + esc(C.daysText(inf.days)) + '</div>' +
      '<div class="rems">' + rems + '</div>' +
      (d.notes ? '<div class="notes">' + esc(d.notes) + '</div>' : '') +
      '<div class="card-actions">' +
      '<button class="btn small soft" data-act="renew" data-id="' + esc(d.id) + '">' + ui('renew') + 'Reînnoit</button>' +
      '<button class="btn small" data-act="edit-doc" data-id="' + esc(d.id) + '">' + ui('edit') + 'Modifică</button>' +
      '<button class="btn small" data-act="ics-one" data-id="' + esc(d.id) + '" title="Adaugă în calendarul telefonului">' + ui('cal') + 'Calendar</button>' +
      '<button class="btn small danger" data-act="del-doc" data-id="' + esc(d.id) + '">' + ui('trash') + 'Șterge</button>' +
      '</div></div>';
  }

  /* ---------- Fereastra de jos (sheet) ---------- */
  var sheet = $('#sheet'), sheetBody = $('#sheet-body');
  function openSheet(html) {
    sheetBody.innerHTML = html;
    if (!sheet.open) { sheet.showModal(); history.pushState({ s: 1 }, ''); }
    sheet.scrollTop = 0;
  }
  function closeSheet() {
    if (!sheet.open) return;
    sheet.close();
    ignorePop = true; history.back();
  }
  sheet.addEventListener('cancel', function (e) { e.preventDefault(); closeSheet(); });
  sheet.addEventListener('click', function (e) { if (e.target === sheet) closeSheet(); });

  /* ---------- Confirmare ---------- */
  var confirmDlg = $('#confirm');
  function ask(title, text, buttons) {
    return new Promise(function (resolve) {
      $('#confirm-body').innerHTML = '<h3>' + esc(title) + '</h3><p>' + esc(text) + '</p><div class="actions">' +
        buttons.map(function (b, i) { return '<button class="btn ' + (b.cls || '') + '" data-i="' + i + '">' + esc(b.label) + '</button>'; }).join('') + '</div>';
      confirmDlg.showModal();
      function done(v) { confirmDlg.close(); confirmDlg.removeEventListener('click', onClick); resolve(v); }
      function onClick(e) {
        var b = e.target.closest('button[data-i]');
        if (b) done(buttons[+b.dataset.i].value);
        else if (e.target === confirmDlg) done(null);
      }
      confirmDlg.addEventListener('click', onClick);
      confirmDlg.oncancel = function (e) { e.preventDefault(); done(null); };
    });
  }

  var toastTimer;
  function toast(msg) {
    var t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2600);
  }

  /* ---------- Formular act ---------- */
  var form = null; // starea formularului deschis

  function memberOptions(selected) {
    return '<option value="">Toată familia (comun)</option>' +
      state.members.map(function (m) { return '<option value="' + esc(m.id) + '"' + (m.id === selected ? ' selected' : '') + '>' + esc(m.name) + '</option>'; }).join('') +
      '<option value="__new">➕ Adaugă un membru nou…</option>';
  }

  function openDocForm(doc, typeId) {
    var isNew = !doc;
    doc = doc || { typeId: typeId || (state.types[0] && state.types[0].id), memberId: state.prefs.member && state.prefs.member !== '__comun' ? state.prefs.member : '', detail: '', expiry: '', reminders: { m1: true, d10: true, d3: true }, notes: '' };
    form = { id: doc.id || null, reminders: Object.assign({ m1: true, d10: true, d3: true }, doc.reminders || {}) };
    var details = Array.from(new Set(state.docs.map(function (d) { return d.detail; }).filter(Boolean)));
    var quick = [[6, '+6 luni'], [12, '+1 an'], [24, '+2 ani'], [60, '+5 ani'], [120, '+10 ani']];

    var h = '<h2>' + (isNew ? 'Adaugă un act' : 'Modifică actul') + '</h2>' +
      '<label class="fld"><span>Tip document</span><select id="f-type">' +
      state.types.map(function (t) { return '<option value="' + esc(t.id) + '"' + (t.id === doc.typeId ? ' selected' : '') + '>' + esc(t.name) + '</option>'; }).join('') +
      '</select></label>' +
      '<label class="fld"><span>Al cui este?</span><select id="f-member">' + memberOptions(doc.memberId) + '</select></label>' +
      '<div class="fld" id="new-member-box" hidden><div class="inline"><input type="text" id="f-newmember" placeholder="Numele (ex: Andrei)" maxlength="40">' +
      '<button class="btn primary" data-act="member-inline">Adaugă</button></div></div>' +
      '<label class="fld"><span>Detaliu (opțional)</span><input type="text" id="f-detail" list="dl-detail" maxlength="60" placeholder="ex: BZ 07 ABC · Dacia Logan" value="' + esc(doc.detail) + '">' +
      '<datalist id="dl-detail">' + details.map(function (x) { return '<option value="' + esc(x) + '">'; }).join('') + '</datalist></label>' +
      '<div class="fld"><span class="fld-label">Data expirării</span><input type="date" id="f-exp" value="' + esc(doc.expiry) + '">' +
      '<div class="chips"><small style="align-self:center;color:var(--muted);margin-right:2px">De azi:</small>' +
      quick.map(function (q) { return '<button type="button" class="chip" data-act="quick" data-m="' + q[0] + '">' + q[1] + '</button>'; }).join('') +
      '</div><div class="err" id="f-exp-err" hidden>Alege data expirării.</div></div>' +
      '<div class="fld"><span class="fld-label">Notificări — apasă ca să pornești / oprești</span><div class="toggles">' +
      C.REMINDERS.map(function (r) {
        var on = form.reminders[r.key] !== false;
        return '<button type="button" class="toggle' + (on ? ' on' : '') + '" data-act="toggle-rem" data-k="' + r.key + '" aria-pressed="' + on + '">' +
          svg(on ? UI.bell : UI.belloff, 2) + r.short + '<small>înainte</small></button>';
      }).join('') + '</div></div>' +
      '<label class="fld"><span>Observații (opțional)</span><textarea id="f-notes" rows="2" maxlength="300" placeholder="ex: se reînnoiește la ghișeu, cost aprox.">' + esc(doc.notes) + '</textarea></label>' +
      '<p class="hint">🔒 Datele rămân doar pe acest dispozitiv. Nu scrie CNP, serii de acte sau numere de card — e suficientă data expirării.</p>' +
      '<div class="actions"><button class="btn" data-act="close">Anulează</button><button class="btn primary" data-act="save-doc">Salvează</button></div>' +
      (isNew ? '' : '<div class="actions"><button class="btn danger block" data-act="del-doc" data-id="' + esc(doc.id) + '">' + ui('trash') + 'Șterge actul</button></div>');
    openSheet(h);
  }

  function saveDoc() {
    var exp = $('#f-exp').value;
    if (!exp || !C.parseDate(exp)) {
      $('#f-exp').classList.add('invalid'); $('#f-exp-err').hidden = false; $('#f-exp').focus(); return;
    }
    var memberId = $('#f-member').value;
    if (memberId === '__new') memberId = '';
    var data = {
      typeId: $('#f-type').value, memberId: memberId,
      detail: $('#f-detail').value.trim(), expiry: exp,
      reminders: Object.assign({}, form.reminders), notes: $('#f-notes').value.trim(), updated: Date.now()
    };
    if (form.id) Object.assign(docById(form.id), data);
    else { data.id = uid(); state.docs.push(data); }
    save(); closeSheet(); render();
    var inf = docInfo(data);
    toast('Salvat · ' + C.daysText(inf.days));
    checkReminders();
  }

  /* ---------- Reînnoire ---------- */
  function openRenew(doc) {
    var t = typeById(doc.typeId) || { name: 'Document' };
    var old = C.parseDate(doc.expiry);
    form = { id: doc.id, base: old && C.daysLeft(doc) >= 0 ? 'old' : 'today' };
    var h = '<h2>Reînnoire: ' + esc(t.name) + '</h2>' +
      '<p class="hint" style="margin-top:-8px">' + esc(doc.memberId ? memberName(doc.memberId) : 'Toată familia') + (doc.detail ? ' · ' + esc(doc.detail) : '') +
      ' — expira pe <b>' + C.fmt(doc.expiry) + '</b></p>' +
      '<div class="fld"><span class="fld-label">Calculează noua dată pornind de la</span><div class="seg" id="r-base">' +
      '<button data-act="renew-base" data-b="old" class="' + (form.base === 'old' ? 'on' : '') + '">Data veche</button>' +
      '<button data-act="renew-base" data-b="today" class="' + (form.base === 'today' ? 'on' : '') + '">Azi</button></div>' +
      '<div class="chips">' + [[6, '+6 luni'], [12, '+1 an'], [24, '+2 ani'], [60, '+5 ani'], [120, '+10 ani']].map(function (q) {
        return '<button type="button" class="chip" data-act="renew-quick" data-m="' + q[0] + '">' + q[1] + '</button>';
      }).join('') + '</div></div>' +
      '<label class="fld"><span>Noua dată de expirare</span><input type="date" id="r-exp"></label>' +
      '<div class="err" id="r-err" hidden>Alege noua dată.</div>' +
      '<div class="actions"><button class="btn" data-act="close">Anulează</button><button class="btn primary" data-act="save-renew">Salvează</button></div>';
    openSheet(h);
  }

  /* ---------- Tipuri de documente ---------- */
  function openTypeForm(t) {
    var isNew = !t;
    t = t || { name: '', icon: 'doc', color: 'olive' };
    form = { id: t.id || null, icon: t.icon, color: t.color };
    var sugg = ['Pașaport', 'Asigurare locuință (PAD)', 'Rovinietă', 'Card bancar', 'Revizie centrală', 'Verificare instalație gaz', 'Abonament transport', 'Carnet de sănătate', 'Garanție produs', 'Vaccin animal de companie'];
    var h = '<h2>' + (isNew ? 'Tip nou de document' : 'Modifică tipul') + '</h2>' +
      '<div class="preview-tile" id="t-preview"></div>' +
      '<label class="fld"><span>Denumire</span><input type="text" id="t-name" maxlength="32" list="dl-types" placeholder="ex: Pașaport" value="' + esc(t.name) + '">' +
      '<datalist id="dl-types">' + sugg.map(function (s) { return '<option value="' + esc(s) + '">'; }).join('') + '</datalist></label>' +
      '<div class="err" id="t-err" hidden>Scrie o denumire.</div>' +
      '<div class="fld"><span class="fld-label">Pictogramă</span><div class="icon-pick">' +
      ICON_ORDER.map(function (k) { return '<button type="button" data-act="pick-icon" data-k="' + k + '" class="' + (k === form.icon ? 'on' : '') + '">' + icon(k) + '</button>'; }).join('') +
      '</div></div>' +
      '<div class="fld"><span class="fld-label">Culoare</span><div class="color-pick">' +
      Object.keys(COLORS).map(function (k) { return '<button type="button" data-act="pick-color" data-k="' + k + '" class="' + (k === form.color ? 'on' : '') + '" style="background:' + COLORS[k].bg + '" aria-label="' + k + '"></button>'; }).join('') +
      '</div></div>' +
      '<div class="actions"><button class="btn" data-act="close">Anulează</button><button class="btn primary" data-act="save-type">Salvează</button></div>' +
      (isNew ? '' : '<div class="actions"><button class="btn danger block" data-act="del-type" data-id="' + esc(t.id) + '">' + ui('trash') + 'Șterge acest tip</button></div>');
    openSheet(h);
    updateTypePreview();
  }
  function updateTypePreview() {
    var p = $('#t-preview'); if (!p) return;
    var name = ($('#t-name') && $('#t-name').value.trim()) || 'Denumire';
    p.innerHTML = '<div class="tile" style="' + tvars({ color: form.color }) + '"><span class="tile-ico">' + icon(form.icon) + '</span><span class="tile-name">' + esc(name) + '</span></div>';
  }
  function saveType() {
    var name = $('#t-name').value.trim();
    if (!name) { $('#t-name').classList.add('invalid'); $('#t-err').hidden = false; return; }
    if (form.id) Object.assign(typeById(form.id), { name: name, icon: form.icon, color: form.color });
    else state.types.push({ id: 't-' + uid(), name: name, icon: form.icon, color: form.color });
    save(); closeSheet(); render(); toast('Tipul „' + name + '” a fost salvat');
  }

  /* ---------- Setări ---------- */
  function openSettings() {
    var perm = ('Notification' in window) ? Notification.permission : 'unsupported';
    var permLine = perm === 'granted' ? '<span class="dot st-ok"></span>Notificările sunt pornite pe acest dispozitiv'
      : perm === 'denied' ? '<span class="dot st-expired"></span>Notificările sunt blocate din setările browserului'
      : perm === 'unsupported' ? '<span class="dot st-none"></span>Browserul acesta nu suportă notificări'
      : '<span class="dot st-soon"></span>Notificările nu sunt pornite încă';
    var isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
    var canShare = !!(navigator.canShare && window.File && navigator.canShare({ files: [new File(['x'], 'x.json', { type: 'application/json' })] }));

    var h = '<h2>Setări</h2>' +
      '<div class="set-block"><h3>🔔 Notificări</h3><div class="status-line">' + permLine + '</div>' +
      '<p>Aplicația verifică termenele de fiecare dată când o deschizi (și, pe Android, uneori și în fundal). Pentru mementouri sigure chiar dacă nu deschizi aplicația, adaugă-le și în calendarul telefonului.</p>' +
      (perm !== 'granted' && perm !== 'unsupported' ? '<button class="btn primary block" data-act="notif-enable">' + ui('bell') + 'Pornește notificările</button>' : '') +
      (perm === 'granted' ? '<button class="btn soft block" data-act="notif-test">' + ui('bell') + 'Trimite o notificare de probă</button>' : '') +
      '<button class="btn block" data-act="ics-all">' + ui('cal') + 'Adaugă toate mementourile în calendar</button></div>' +

      '<div class="set-block"><h3>🔠 Mărimea textului</h3><p>Se aplică imediat, doar pe acest dispozitiv.</p><div class="seg">' +
      [[1, 'Normal'], [1.5, 'Mare'], [2, 'Foarte mare']].map(function (o) {
        return '<button data-act="scale" data-v="' + o[0] + '" class="' + (+state.prefs.scale === o[0] ? 'on' : '') + '">' + o[1] + '</button>';
      }).join('') + '</div></div>' +
      '<div class="set-block"><h3>👪 Membrii familiei</h3><p>Apar în lista „Al cui este?”. Poți redenumi direct în căsuță.</p>' +
      '<div id="members">' + state.members.map(function (m) {
        return '<div class="member-row"><input type="text" value="' + esc(m.name) + '" data-member="' + esc(m.id) + '" maxlength="40" aria-label="Nume membru">' +
          '<button class="icon-btn" data-act="member-del" data-id="' + esc(m.id) + '" aria-label="Șterge">' + ui('trash') + '</button></div>';
      }).join('') + '</div>' +
      '<div class="member-row"><input type="text" id="new-member" placeholder="Nume nou (ex: Maria)" maxlength="40">' +
      '<button class="btn primary" data-act="member-add">Adaugă</button></div></div>' +

      '<div class="set-block"><h3>💾 Copie de siguranță / alt telefon</h3>' +
      '<p>Datele stau doar pe dispozitivul acesta. Salvează din când în când o copie; o poți încărca pe telefonul altui membru al familiei sau după schimbarea telefonului.</p>' +
      (canShare ? '<button class="btn soft block" data-act="backup-share">' + ui('share') + 'Trimite copia (WhatsApp, e-mail…)</button>' : '') +
      '<button class="btn block" data-act="backup-export">' + ui('download') + 'Descarcă o copie (fișier)</button>' +
      '<button class="btn block" data-act="backup-import">' + ui('upload') + 'Încarcă o copie</button></div>' +

      (deferredInstall ? '<div class="set-block"><h3>📲 Instalare</h3><button class="btn primary block" data-act="install">Instalează aplicația</button></div>' :
        (isIOS && !isStandalone() ? '<div class="set-block"><h3>📲 Instalare pe iPhone</h3><p>În Safari apasă butonul <b>Partajează</b> (pătratul cu săgeată), apoi <b>Adaugă pe ecranul principal</b>.</p></div>' : '')) +

      '<div class="set-block"><h3>ℹ️ Despre</h3><p>Acte la Zi · versiunea 1.2<br>Statusuri: <span class="pill st-expired">Expirat</span> <span class="pill st-urgent">≤ 3 zile</span> <span class="pill st-soon">≤ 10 zile</span> <span class="pill st-month">≤ 30 zile</span> <span class="pill st-ok">Valabil</span></p></div>' +
      '<div class="actions"><button class="btn primary" data-act="close">Gata</button></div>';
    openSheet(h);
  }

  function addMember(name) {
    name = (name || '').trim();
    if (!name) return null;
    var m = { id: 'm-' + uid(), name: name };
    state.members.push(m); save();
    return m;
  }

  /* ---------- Fișiere: calendar și copii ---------- */
  function download(filename, text, type) {
    var blob = new Blob([text], { type: type });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = filename;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  }
  function exportICS(docs, name) {
    if (!docs.length) { toast('Nu există acte de adăugat în calendar'); return; }
    download(name, C.buildICS(state, docs), 'text/calendar;charset=utf-8');
    toast('Fișierul de calendar a fost descărcat — deschide-l');
  }
  function backupText() {
    return JSON.stringify({ app: 'acte-la-zi', exportat: new Date().toISOString(), date: { types: state.types, members: state.members, docs: state.docs } }, null, 2);
  }
  function backupName() { return 'acte-la-zi-copie-' + C.toISO(new Date()) + '.json'; }

  function importBackup(file) {
    var reader = new FileReader();
    reader.onload = function () {
      var data;
      try { data = JSON.parse(reader.result); data = data.date || data; } catch (e) { data = null; }
      if (!data || !Array.isArray(data.docs) || !Array.isArray(data.types)) { toast('Fișierul nu este o copie Acte la Zi'); return; }
      ask('Încarcă copia', 'Fișierul are ' + plural(data.docs.length, 'act', 'acte') + '. Le combini cu cele de aici sau înlocuiești tot?', [
        { label: 'Renunță', value: null, cls: 'ghost' },
        { label: 'Înlocuiește tot', value: 'replace', cls: 'danger' },
        { label: 'Combină', value: 'merge', cls: 'primary' }
      ]).then(function (mode) {
        if (!mode) return;
        if (mode === 'replace') {
          state.types = data.types; state.members = data.members || []; state.docs = data.docs;
        } else {
          ['types', 'members', 'docs'].forEach(function (k) {
            var map = {};
            state[k].forEach(function (x) { map[x.id] = x; });
            (data[k] || []).forEach(function (x) {
              if (!x || !x.id) return;
              if (!map[x.id] || (x.updated || 0) >= (map[x.id].updated || 0)) map[x.id] = x;
            });
            state[k] = Object.keys(map).map(function (id) { return map[id]; });
          });
        }
        save(); closeSheet(); render(); toast('Copia a fost încărcată');
        checkReminders();
      });
    };
    reader.readAsText(file);
  }

  /* ---------- Notificări ---------- */
  function isStandalone() { return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true; }
  function notifBannerVisible() {
    return 'Notification' in window && Notification.permission === 'default' && !state.prefs.hideNotifBanner && state.docs.length > 0;
  }
  function getNotified() {
    var fallback = function () { try { return JSON.parse(localStorage.getItem(KEY + '.notif') || '{}'); } catch (e) { return {}; } };
    if (!('caches' in window)) return Promise.resolve(fallback());
    return caches.open(STATE_CACHE).then(function (c) { return c.match('./__notificate.json'); })
      .then(function (r) { return r ? r.json() : fallback(); }).catch(fallback);
  }
  function setNotified(n) {
    var s = JSON.stringify(n);
    try { localStorage.setItem(KEY + '.notif', s); } catch (e) {}
    if ('caches' in window) caches.open(STATE_CACHE).then(function (c) {
      return c.put('./__notificate.json', new Response(s, { headers: { 'Content-Type': 'application/json' } }));
    }).catch(function () {});
  }
  function showNotification(title, body, tag) {
    var opts = { body: body, icon: 'icons/icon-192.png', badge: 'icons/badge-96.png', tag: tag };
    var viaPage = function () { try { new Notification(title, opts); return true; } catch (e) { return false; } };
    if ('serviceWorker' in navigator) {
      return navigator.serviceWorker.getRegistration().then(function (reg) {
        return reg ? reg.showNotification(title, opts).then(function () { return true; }) : viaPage();
      }).catch(viaPage);
    }
    return Promise.resolve(viaPage());
  }
  function checkReminders() {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    getNotified().then(function (notified) {
      var due = C.dueNotifications(state, notified);
      if (!due.length) return;
      due.forEach(function (n) { n.keys.forEach(function (k) { notified[k] = true; }); });
      setNotified(notified);
      due.forEach(function (n) { showNotification(n.title, n.body, 'act-' + n.doc.id); });
    });
  }
  function enableNotifications() {
    if (!('Notification' in window)) { toast('Browserul acesta nu suportă notificări'); return; }
    Notification.requestPermission().then(function (p) {
      if (p === 'granted') {
        toast('Notificările sunt pornite');
        registerPeriodicCheck(); checkReminders();
      } else toast('Notificările nu au fost permise');
      render();
      if (sheet.open && $('#sheet-body h2') && $('#sheet-body h2').textContent === 'Setări') openSettings();
    });
  }
  function registerPeriodicCheck() {
    if (!('serviceWorker' in navigator)) return;
    navigator.serviceWorker.ready.then(function (reg) {
      if (!reg.periodicSync || !navigator.permissions) return;
      return navigator.permissions.query({ name: 'periodic-background-sync' }).then(function (st) {
        if (st.state === 'granted') return reg.periodicSync.register('verifica-acte', { minInterval: 12 * 60 * 60 * 1000 });
      });
    }).catch(function () {});
  }

  /* ---------- Instalare ---------- */
  var deferredInstall = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); deferredInstall = e; $('#install-btn').hidden = false;
  });
  window.addEventListener('appinstalled', function () { deferredInstall = null; $('#install-btn').hidden = true; toast('Aplicația a fost instalată'); });

  /* ---------- Clicuri ---------- */
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]');
    if (!el) return;
    var act = el.dataset.act, id = el.dataset.id;
    switch (act) {
      case 'open-type': openType(id); break;
      case 'back': goBack(); break;
      case 'add-doc': openDocForm(null, el.dataset.type || (view.name === 'type' ? view.typeId : null)); break;
      case 'edit-doc': openDocForm(docById(id)); break;
      case 'close': closeSheet(); break;
      case 'save-doc': saveDoc(); break;
      case 'mode': state.prefs.mode = el.dataset.mode; save(); render(); break;
      case 'settings': openSettings(); break;
      case 'scale':
        state.prefs.scale = +el.dataset.v; applyScale(); save(); render(); openSettings();
        break;
      case 'hide-banner': state.prefs.hideNotifBanner = true; save(); render(); break;
      case 'notif-enable': enableNotifications(); break;
      case 'notif-test': showNotification('🔔 Acte la Zi', 'Așa vor arăta mementourile pentru actele care expiră.', 'test'); break;
      case 'install':
        if (deferredInstall) { deferredInstall.prompt(); deferredInstall.userChoice.finally(function () { deferredInstall = null; $('#install-btn').hidden = true; }); }
        break;

      case 'quick': {
        var d = C.addMonths(C.today(), +el.dataset.m);
        var inp = $('#f-exp'); inp.value = C.toISO(d); inp.classList.remove('invalid'); $('#f-exp-err').hidden = true;
        el.parentNode.querySelectorAll('.chip').forEach(function (c) { c.classList.toggle('on', c === el); });
        break;
      }
      case 'toggle-rem': {
        var k = el.dataset.k; var on = form.reminders[k] === false;
        form.reminders[k] = on;
        el.classList.toggle('on', on); el.setAttribute('aria-pressed', on);
        el.querySelector('svg').outerHTML = svg(on ? UI.bell : UI.belloff, 2);
        break;
      }
      case 'member-inline': {
        var m = addMember($('#f-newmember').value);
        if (!m) { $('#f-newmember').focus(); break; }
        $('#f-member').innerHTML = memberOptions(m.id);
        $('#new-member-box').hidden = true; toast('Am adăugat: ' + m.name);
        break;
      }
      case 'del-doc': {
        var doc = docById(id); if (!doc) break;
        var t = typeById(doc.typeId);
        ask('Ștergi actul?', (t ? t.name : 'Actul') + ' — ' + (doc.memberId ? memberName(doc.memberId) : 'Toată familia') + ', expiră ' + C.fmt(doc.expiry) + '.',
          [{ label: 'Renunță', value: false, cls: 'ghost' }, { label: 'Șterge', value: true, cls: 'danger solid' }]).then(function (ok) {
          if (!ok) return;
          state.docs = state.docs.filter(function (x) { return x.id !== id; });
          save(); closeSheet(); render(); toast('Actul a fost șters');
        });
        break;
      }
      case 'renew': openRenew(docById(id)); break;
      case 'renew-base':
        form.base = el.dataset.b;
        el.parentNode.querySelectorAll('button').forEach(function (b) { b.classList.toggle('on', b === el); });
        break;
      case 'renew-quick': {
        var doc2 = docById(form.id);
        var base = form.base === 'old' && C.parseDate(doc2.expiry) ? C.parseDate(doc2.expiry) : C.today();
        $('#r-exp').value = C.toISO(C.addMonths(base, +el.dataset.m)); $('#r-err').hidden = true;
        el.parentNode.querySelectorAll('.chip').forEach(function (c) { c.classList.toggle('on', c === el); });
        break;
      }
      case 'save-renew': {
        var v = $('#r-exp').value;
        if (!C.parseDate(v)) { $('#r-err').hidden = false; $('#r-exp').classList.add('invalid'); break; }
        var dd = docById(form.id); dd.expiry = v; dd.updated = Date.now();
        save(); closeSheet(); render(); toast('Reînnoit · expiră pe ' + C.fmt(v));
        break;
      }

      case 'add-type': openTypeForm(null); break;
      case 'edit-type': openTypeForm(typeById(id)); break;
      case 'pick-icon':
        form.icon = el.dataset.k;
        el.parentNode.querySelectorAll('button').forEach(function (b) { b.classList.toggle('on', b === el); });
        updateTypePreview(); break;
      case 'pick-color':
        form.color = el.dataset.k;
        el.parentNode.querySelectorAll('button').forEach(function (b) { b.classList.toggle('on', b === el); });
        updateTypePreview(); break;
      case 'save-type': saveType(); break;
      case 'del-type': {
        var ty = typeById(id); var n = state.docs.filter(function (x) { return x.typeId === id; }).length;
        ask('Ștergi tipul „' + ty.name + '”?', n ? 'Se vor șterge și ' + plural(n, 'act înregistrat', 'acte înregistrate') + ' la acest tip.' : 'Nu există acte la acest tip.',
          [{ label: 'Renunță', value: false, cls: 'ghost' }, { label: 'Șterge', value: true, cls: 'danger solid' }]).then(function (ok) {
          if (!ok) return;
          state.types = state.types.filter(function (x) { return x.id !== id; });
          state.docs = state.docs.filter(function (x) { return x.typeId !== id; });
          save(); closeSheet();
          if (view.name === 'type') { view = { name: 'home' }; history.back(); }
          render(); toast('Tipul a fost șters');
        });
        break;
      }

      case 'member-add': {
        var mm = addMember($('#new-member').value);
        if (mm) { openSettings(); render(); toast('Am adăugat: ' + mm.name); }
        break;
      }
      case 'member-del': {
        var mem = memberById(id);
        var cnt = state.docs.filter(function (x) { return x.memberId === id; }).length;
        ask('Ștergi pe ' + mem.name + '?', cnt ? 'Cele ' + plural(cnt, 'act', 'acte') + ' ale sale nu se șterg — vor apărea la „Toată familia”.' : 'Nu are acte înregistrate.',
          [{ label: 'Renunță', value: false, cls: 'ghost' }, { label: 'Șterge', value: true, cls: 'danger solid' }]).then(function (ok) {
          if (!ok) return;
          state.members = state.members.filter(function (x) { return x.id !== id; });
          state.docs.forEach(function (x) { if (x.memberId === id) x.memberId = ''; });
          if (state.prefs.member === id) state.prefs.member = '';
          save(); openSettings(); render();
        });
        break;
      }
      case 'ics-all': exportICS(sortByExpiry(state.docs), 'acte-la-zi-mementouri.ics'); break;
      case 'ics-one': {
        var od = docById(id); var tt = typeById(od.typeId);
        exportICS([od], 'memento-' + (tt ? tt.name : 'act').toLowerCase().replace(/[^a-z0-9ăâîșț]+/gi, '-') + '.ics');
        break;
      }
      case 'backup-export': download(backupName(), backupText(), 'application/json'); toast('Copia a fost descărcată'); break;
      case 'backup-share': {
        var f = new File([backupText()], backupName(), { type: 'application/json' });
        navigator.share({ files: [f], title: 'Copie Acte la Zi' }).catch(function () {});
        break;
      }
      case 'backup-import': $('#import-file').click(); break;
    }
  });

  document.addEventListener('change', function (e) {
    var t = e.target;
    if (t.id === 'member-filter') { state.prefs.member = t.value; save(); render(); }
    else if (t.id === 'f-member') {
      var box = $('#new-member-box');
      box.hidden = t.value !== '__new';
      if (t.value === '__new') setTimeout(function () { $('#f-newmember').focus(); }, 50);
    } else if (t.dataset && t.dataset.member) {
      var m = memberById(t.dataset.member); var v = t.value.trim();
      if (m && v) { m.name = v; save(); render(); toast('Nume salvat'); }
    } else if (t.id === 'import-file' && t.files[0]) { importBackup(t.files[0]); t.value = ''; }
    else if (t.id === 'f-exp' || t.id === 'r-exp') { t.classList.remove('invalid'); }
  });
  document.addEventListener('input', function (e) {
    if (e.target.id === 't-name') { e.target.classList.remove('invalid'); $('#t-err').hidden = true; updateTypePreview(); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter') return;
    if (e.target.id === 'new-member') { e.preventDefault(); $('[data-act="member-add"]').click(); }
    if (e.target.id === 'f-newmember') { e.preventDefault(); $('[data-act="member-inline"]').click(); }
  });

  function applyScale() {
    var v = +state.prefs.scale; if (!(v >= 1 && v <= 2)) v = 2;
    document.documentElement.style.setProperty('--scale', v);
  }

  /* ---------- Pornire ---------- */
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register('./sw.js').then(function () {
      if ('Notification' in window && Notification.permission === 'granted') registerPeriodicCheck();
    }).catch(function () {});
  }
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') { render(); checkReminders(); }
  });
  setInterval(function () { if (!sheet.open) render(); checkReminders(); }, 30 * 60 * 1000);

  applyScale();
  render();
  syncForServiceWorker();
  checkReminders();

  // pentru teste
  window.__acte = { state: function () { return state; } };
})();
