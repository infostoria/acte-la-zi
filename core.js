/* Acte la Zi — logică comună (folosită și de aplicație, și de service worker) */
(function (g) {
  'use strict';

  var LUNI = ['ian.', 'feb.', 'mar.', 'apr.', 'mai', 'iun.', 'iul.', 'aug.', 'sep.', 'oct.', 'nov.', 'dec.'];

  // Mementourile posibile: cheie, etichetă, cum se calculează data
  var REMINDERS = [
    { key: 'm1', label: 'cu 1 lună înainte', short: '1 lună', months: 1 },
    { key: 'd10', label: 'cu 10 zile înainte', short: '10 zile', days: 10 },
    { key: 'd3', label: 'cu 3 zile înainte', short: '3 zile', days: 3 }
  ];

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function parseDate(s) {
    if (!s) return null;
    var p = String(s).split('-');
    if (p.length !== 3) return null;
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    return isNaN(d) ? null : d;
  }

  function toISO(d) {
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }

  function today() {
    var n = new Date();
    return new Date(n.getFullYear(), n.getMonth(), n.getDate());
  }

  function addDays(d, n) {
    return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  }

  // Adaugă luni păstrând ziua (31 ian + 1 lună = 28/29 feb)
  function addMonths(d, n) {
    var y = d.getFullYear(), m = d.getMonth() + n, day = d.getDate();
    var last = new Date(y, m + 1, 0).getDate();
    return new Date(y, m, Math.min(day, last));
  }

  function daysBetween(a, b) {
    var ua = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
    var ub = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
    return Math.round((ub - ua) / 86400000);
  }

  function fmt(d) {
    if (typeof d === 'string') d = parseDate(d);
    if (!d) return '—';
    return pad(d.getDate()) + '.' + pad(d.getMonth() + 1) + '.' + d.getFullYear();
  }

  function fmtLong(d) {
    if (typeof d === 'string') d = parseDate(d);
    if (!d) return '—';
    return d.getDate() + ' ' + LUNI[d.getMonth()] + ' ' + d.getFullYear();
  }

  function reminderDate(expiry, r) {
    return r.months ? addMonths(expiry, -r.months) : addDays(expiry, -r.days);
  }

  function daysLeft(doc, ref) {
    var e = parseDate(doc.expiry);
    if (!e) return null;
    return daysBetween(ref || today(), e);
  }

  // Starea unui act, după câte zile mai are
  function status(days) {
    if (days === null || days === undefined) return { cls: 'none', label: 'Fără dată' };
    if (days < 0) return { cls: 'expired', label: 'Expirat' };
    if (days === 0) return { cls: 'expired', label: 'Expiră azi' };
    if (days <= 3) return { cls: 'urgent', label: 'Urgent' };
    if (days <= 10) return { cls: 'soon', label: 'În curând' };
    if (days <= 31) return { cls: 'month', label: 'Luna aceasta' };
    return { cls: 'ok', label: 'Valabil' };
  }

  function daysText(days) {
    if (days === null || days === undefined) return '';
    if (days < -1) return 'expirat de ' + (-days) + ' zile';
    if (days === -1) return 'expirat de ieri';
    if (days === 0) return 'expiră azi';
    if (days === 1) return 'expiră mâine';
    if (days < 20) return 'mai are ' + days + ' zile';
    return 'mai are ' + days + ' de zile';
  }

  function docTitle(doc, state) {
    var t = (state.types || []).find(function (x) { return x.id === doc.typeId; });
    var m = (state.members || []).find(function (x) { return x.id === doc.memberId; });
    var parts = [t ? t.name : 'Document'];
    var who = [m ? m.name : '', doc.detail || ''].filter(Boolean).join(', ');
    return { type: parts[0], who: who };
  }

  /*
   * Ce notificări trebuie trimise acum.
   * notified = { "docId|cheie|dataExpirare": true }
   * Pentru fiecare act se trimite o singură notificare (cea mai recentă etapă atinsă),
   * iar etapele mai vechi sunt marcate ca trimise.
   */
  function dueNotifications(state, notified, ref) {
    ref = ref || today();
    var out = [];
    (state.docs || []).forEach(function (doc) {
      var e = parseDate(doc.expiry);
      if (!e) return;
      var rem = doc.reminders || {};
      var stages = [];
      REMINDERS.forEach(function (r) {
        if (rem[r.key] === false) return;
        var rd = reminderDate(e, r);
        if (daysBetween(rd, ref) >= 0) stages.push({ key: r.key, date: rd });
      });
      var dl = daysBetween(ref, e);
      var anyOn = REMINDERS.some(function (r) { return rem[r.key] !== false; });
      if (dl <= 0 && anyOn) stages.push({ key: 'exp', date: e });
      if (!stages.length) return;
      var fresh = stages.filter(function (s) { return !notified[doc.id + '|' + s.key + '|' + doc.expiry]; });
      if (!fresh.length) return;
      var keys = stages.map(function (s) { return doc.id + '|' + s.key + '|' + doc.expiry; });
      var t = docTitle(doc, state);
      var title = (dl < 0 ? '❗ Expirat: ' : dl <= 3 ? '⏰ ' : '🔔 ') + t.type;
      var body = (t.who ? t.who + ' — ' : '') + (dl < 0 ? 'a expirat pe ' : dl === 0 ? 'expiră AZI, ' : 'expiră pe ') +
        fmt(e) + (dl > 0 ? ' (' + daysText(dl).replace('mai are ', 'peste ').replace('expiră mâine', 'mâine') + ')' : '') + '.';
      out.push({ doc: doc, title: title, body: body, keys: keys, days: dl });
    });
    out.sort(function (a, b) { return a.days - b.days; });
    return out;
  }

  // Fișier de calendar (.ics) cu evenimente în zilele de memento și în ziua expirării
  function buildICS(state, docs) {
    var lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Acte la Zi//RO', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];
    var now = new Date();
    var stamp = now.getUTCFullYear() + pad(now.getUTCMonth() + 1) + pad(now.getUTCDate()) + 'T' +
      pad(now.getUTCHours()) + pad(now.getUTCMinutes()) + pad(now.getUTCSeconds()) + 'Z';
    var t0 = today();
    function esc(s) { return String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n'); }
    function ymd(d) { return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()); }
    function ev(uid, d, summary, desc) {
      lines.push('BEGIN:VEVENT', 'UID:' + uid + '@actelazi', 'DTSTAMP:' + stamp,
        'DTSTART:' + ymd(d) + 'T090000', 'DTEND:' + ymd(d) + 'T093000',
        'SUMMARY:' + esc(summary), 'DESCRIPTION:' + esc(desc),
        'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + esc(summary), 'TRIGGER:-PT0M', 'END:VALARM',
        'END:VEVENT');
    }
    docs.forEach(function (doc) {
      var e = parseDate(doc.expiry);
      if (!e) return;
      var t = docTitle(doc, state);
      var name = t.type + (t.who ? ' (' + t.who + ')' : '');
      var rem = doc.reminders || {};
      REMINDERS.forEach(function (r) {
        if (rem[r.key] === false) return;
        var rd = reminderDate(e, r);
        if (daysBetween(t0, rd) < 0) return;
        ev(doc.id + '-' + r.key + '-' + doc.expiry, rd, '🔔 ' + name + ' expiră peste ' + r.short,
          name + ' expiră pe ' + fmt(e) + '. Memento din aplicația Acte la Zi.');
      });
      var anyOn = REMINDERS.some(function (r) { return rem[r.key] !== false; });
      if (anyOn && daysBetween(t0, e) >= 0) {
        ev(doc.id + '-exp-' + doc.expiry, e, '❗ Expiră azi: ' + name, name + ' expiră astăzi (' + fmt(e) + ').');
      }
    });
    lines.push('END:VCALENDAR');
    return lines.join('\r\n');
  }

  g.ActeCore = {
    REMINDERS: REMINDERS, parseDate: parseDate, toISO: toISO, today: today, addDays: addDays,
    addMonths: addMonths, daysBetween: daysBetween, fmt: fmt, fmtLong: fmtLong, reminderDate: reminderDate,
    daysLeft: daysLeft, status: status, daysText: daysText, docTitle: docTitle,
    dueNotifications: dueNotifications, buildICS: buildICS
  };
})(typeof self !== 'undefined' ? self : this);
