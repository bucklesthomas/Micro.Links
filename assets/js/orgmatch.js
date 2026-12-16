/* Organism match: pick a group, then pair each organism with its first key point (name blanked out).
   Right pair +1, wrong pair -1; play on until every pair in the group is found. Data: org-data.js. */
(function () {
  var host = document.getElementById('om'), O = window.ORG_DATA;
  if (!host || !O) return;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var VIR = O.groups.filter(function (g) { return /virus/i.test(g); });
  var DECKS = [
    ['Gram-positive bacteria', ['Gram-positive']],
    ['Gram-negative bacteria', ['Gram-negative']],
    ['Anaerobes and atypicals', ['Anaerobes', 'Atypicals']],
    ['Fungi', ['Fungi']],
    ['Viruses', VIR],
    ['Parasites', ['Protozoa', 'Helminths', 'Ectoparasites']],
    ['Everything', O.groups]
  ];

  // Blank out the organism's own name, abbreviations and synonyms so the description doesn't give it away.
  // Name words (4+ letters) and abbreviations; synonyms only when they are abbreviations written in capitals (MRSA, CMV).
  function rx(x) { return x.replace(/[.*+?^${}|[\]\\-]/g, '\\$&'); }
  function clue(o) {
    var nm = o.n.replace(/[()\/,]/g, ' ').split(/\s+/).filter(function (x) { return x.length >= 4 || /^[A-Z0-9-]{2,}$/.test(x); }).map(rx);
    var ab = (o.syn || '').split(/\s+/).filter(function (x) { return x.length >= 2 && x.length <= 5; }).map(function (x) { return rx(x.toUpperCase()); });
    var re = nm.length ? new RegExp('\\b(' + nm.join('|') + ')\\w*', 'gi') : null;
    var re2 = ab.length ? new RegExp('\\b(' + ab.join('|') + ')\\b', 'g') : null;
    var best = null;
    (o.facts || []).forEach(function (f) {
      var hits = (re ? (f.match(re) || []).length : 0) + (re2 ? (f.match(re2) || []).length : 0);
      if (!best || hits < best[1]) best = [f, hits];
    });
    if (!best) return '';
    var t = re ? best[0].replace(re, '…') : best[0];
    if (re2) t = t.replace(re2, '…');
    t = t.replace(/\b[A-Z]\.\s*…/g, '…').replace(/…(\s*…)+/g, '…');
    return t.charAt(0).toUpperCase() + t.slice(1);
  }

  var ALL = O.orgs.map(function (o) { return { id: o.id, n: o.n, g: o.g, c: clue(o) }; }).filter(function (x) { return x.c; });
  // Organisms that only appear in the clinical pearls (no card of their own): use their pearl line.
  var have = {}; O.orgs.forEach(function (o) { have[o.id] = 1; });
  if (O.pearls) O.pearls.secs.forEach(function (sec, si) {
    sec.items.forEach(function (it, ii) {
      if (it[2] && have[it[2]]) return;
      var g = /Coxiella|Chlamydia/.test(it[0]) ? 'Atypicals' : /naerob/.test(sec.sub) || /Fusobacterium/.test(it[0]) ? 'Anaerobes' : sec.g;
      ALL.push({ id: 'p' + si + '-' + ii, n: it[0], g: g, c: clue({ n: it[0], facts: [it[1]] }) });
    });
  });
  var st = { deck: null, round: [], names: [], clues: [], done: {}, sel: { n: null, c: null }, score: 0, wrong: 0, right: 0 };

  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function inDeck(d) { return ALL.filter(function (x) { return d[1].indexOf(x.g) !== -1; }); }

  function menu() {
    host.innerHTML = '<p class="om-lead">Choose a group to play:</p><div class="opts wide om-decks">' + DECKS.map(function (d, i) {
      var n = inDeck(d).length; if (n < 3) return '';
      return '<button type="button" class="opt" data-deck="' + i + '"><span class="opt-text"><b>' + esc(d[0]) + '</b><small>' + n + ' organisms</small></span></button>';
    }).join('') + '</div>';
  }

  function start(i) {
    st.deck = DECKS[i]; st.score = 0; st.wrong = 0; st.right = 0;
    st.round = inDeck(st.deck); st.names = shuffle(st.round); st.clues = shuffle(st.round); st.done = {}; st.sel = { n: null, c: null };
    draw();
  }
  function draw(flash) {
    var left = Object.keys(st.done).length, total = st.round.length;
    var h = '<div class="om-bar"><span class="om-deck">' + esc(st.deck[0]) + ' · ' + left + ' of ' + total + ' matched</span>' +
      '<span class="om-score">Marks <b>' + st.score + '</b> <small>(' + st.right + ' right, ' + st.wrong + ' wrong)</small></span>' +
      '<button type="button" class="reset" data-menu>Change group</button></div>';
    if (left === total) {
      h += '<div class="om-end"><p><b>All ' + total + ' matched.</b> ' + (st.wrong ? st.wrong + ' wrong along the way.' : 'No mistakes!') + '</p><button type="button" class="sp-chip on" data-again>Play again</button></div>';
    }
    h += '<div class="om-grid"><div class="om-col"><p class="org-lab">Organism</p>' + st.names.map(function (x) {
      var cls = st.done[x.id] ? ' ok' : st.sel.n === x.id ? ' on' : flash && flash.n === x.id ? ' bad' : '';
      return '<button type="button" class="om-card om-name' + cls + '" data-n="' + x.id + '"' + (st.done[x.id] ? ' disabled' : '') + '><i>' + esc(x.n) + '</i></button>';
    }).join('') + '</div><div class="om-col"><p class="org-lab">Key point</p>' + st.clues.map(function (x) {
      var cls = st.done[x.id] ? ' ok' : st.sel.c === x.id ? ' on' : flash && flash.c === x.id ? ' bad' : '';
      return '<button type="button" class="om-card om-clue' + cls + '" data-c="' + x.id + '"' + (st.done[x.id] ? ' disabled' : '') + '>' + esc(x.c) + '</button>';
    }).join('') + '</div></div>';
    host.innerHTML = h;
  }

  function check() {
    if (!st.sel.n || !st.sel.c) return draw();
    if (st.sel.n === st.sel.c) { st.done[st.sel.n] = 1; st.score++; st.right++; st.sel = { n: null, c: null }; draw(); }
    else { var f = st.sel; st.score--; st.wrong++; st.sel = { n: null, c: null }; draw(f); }
  }

  host.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-deck')) return start(+b.getAttribute('data-deck'));
    if (b.hasAttribute('data-menu')) return menu();
    if (b.hasAttribute('data-again')) return start(DECKS.indexOf(st.deck));
    if (b.hasAttribute('data-n')) { var n = b.getAttribute('data-n'); st.sel.n = st.sel.n === n ? null : n; return check(); }
    if (b.hasAttribute('data-c')) { var c = b.getAttribute('data-c'); st.sel.c = st.sel.c === c ? null : c; return check(); }
  });
  menu();
})();
