/* Organism match: pick a group from the family trees, then pair every organism with its summary (name blanked out).
   Right pair +1, wrong pair -1; play on until every pair in the group is found. Data: org-data.js and familymap-data.js. */
(function () {
  var host = document.getElementById('om'), O = window.ORG_DATA;
  if (!host || !O) return;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var T = window.FAM_TREES;
  if (!T) return;
  // Every organism on the family trees: those with an organism card use its first key point (as the tree's summary does),
  // the rest use their one-line tree note. No treatment is shown.
  var ORG = {}; O.orgs.forEach(function (o) { ORG[o.id] = o; });
  function leaves(kind) {
    var out = [];
    (T[kind] ? T[kind].tree : []).forEach(function (p) { p[3].forEach(function (f) { f[1].forEach(function (g) { g[1].forEach(function (l) {
      var o = ORG[l[0]];
      if (o) out.push({ id: o.id, n: o.n, syn: o.syn, k: l[1], d: (o.facts || [])[0] || '' });
      else out.push({ id: kind + ':' + l[0], n: l[0], syn: l[3] || '', k: l[1], d: l[2] || '' });
    }); }); }); });
    return out;
  }
  var B = leaves('bacteria');
  // Easy = organisms with their own card plus these classic exam organisms from the trees; hard = the rest.
  var CLASSIC = ["Staphylococcus epidermidis", "Staphylococcus saprophyticus", "Bacillus anthracis", "Bacillus cereus", "Streptococcus dysgalactiae", "Streptococcus gallolyticus", "Streptococcus mitis/oralis", "Clostridium botulinum", "Clostridium tetani", "Clostridium septicum", "Nocardia species", "Corynebacterium diphtheriae", "Cutibacterium acnes", "Actinomyces israelii", "Gardnerella vaginalis", "Erysipelothrix rhusiopathiae", "Klebsiella oxytoca", "Shigella sonnei", "Shigella flexneri", "Yersinia enterocolitica", "Yersinia pestis", "Vibrio cholerae", "Vibrio vulnificus", "Haemophilus ducreyi", "Pasteurella multocida", "Francisella tularensis", "Coxiella burnetii", "Burkholderia pseudomallei", "Bordetella pertussis", "Eikenella corrodens", "Brucella melitensis", "Bartonella henselae", "Helicobacter pylori", "Fusobacterium necrophorum", "Capnocytophaga canimorsus", "Leptospira interrogans", "Treponema pallidum", "Chlamydia trachomatis", "Borreliella burgdorferi"];
  function paged(x) { return !!ORG[x.id] || CLASSIC.indexOf(x.n) !== -1; }
  function only(keys) { return B.filter(function (x) { return keys.indexOf(x.k) !== -1; }); }
  var DECKS = [
    // Easy: common and classic organisms. Hard: the rarer ones.
    ['Gram-positive bacteria: easy', only(['p']).filter(paged)],
    ['Gram-positive bacteria: hard', only(['p']).filter(function (x) { return !paged(x); })],
    ['Gram-negative bacteria: easy', only(['n']).filter(paged)],
    ['Gram-negative bacteria: hard', only(['n']).filter(function (x) { return !paged(x); })],
    ['Acid-fast bacteria and bacteria without a cell wall', only(['a', 'x'])],
    ['Viruses', leaves('viruses')],
    ['Fungi', leaves('fungi')],
    ['Parasites', leaves('parasites')]
  ];
  var seen = {}, every = [];
  DECKS.forEach(function (d) { d[1].forEach(function (x) { if (!seen[x.id]) { seen[x.id] = 1; every.push(x); } }); });
  DECKS.push(['Everything', every]);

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

  DECKS.forEach(function (d) { d[1] = d[1].filter(function (x) { if (!('c' in x)) x.c = clue({ n: x.n, syn: x.syn, facts: [x.d] }); return x.c; }); });
  var st = { deck: null, round: [], names: [], clues: [], done: {}, sel: { n: null, c: null }, score: 0, wrong: 0, right: 0 };

  // High scores per group, kept only in this browser (localStorage).
  var HS_KEY = 'orgmatch-best';
  function bests() { try { return JSON.parse(localStorage.getItem(HS_KEY)) || {}; } catch (e) { return {}; } }
  function best(d) { var b = bests()[d[0]]; return b == null ? null : b; }
  function saveBest(d, v) { var b = bests(); if (b[d[0]] == null || v > b[d[0]]) { b[d[0]] = v; try { localStorage.setItem(HS_KEY, JSON.stringify(b)); } catch (e) {} return true; } return false; }

  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function inDeck(d) { return d[1]; }

  function menu() {
    host.innerHTML = '<p class="om-lead">Choose a group to play:</p><div class="opts wide om-decks">' + DECKS.map(function (d, i) {
      var n = inDeck(d).length; if (n < 2) return '';
      return '<button type="button" class="opt" data-deck="' + i + '"><span class="opt-text"><b>' + esc(d[0]) + '</b><small>' + n + ' organisms</small></span></button>';
    }).join('') + '</div>' + table();
  }
  // Always-visible high-score table under the group buttons.
  function canStore() { try { localStorage.setItem('om-t', '1'); localStorage.removeItem('om-t'); return true; } catch (e) { return false; } }
  // Percentage of the maximum marks, graded from red (0%) through amber to dark green (100%).
  function pct(b, n) {
    var p = Math.max(0, Math.min(100, Math.round(100 * b / n))), hue = Math.round(p * 1.3), lig = 46 - Math.round(p * 0.18);
    return '<b class="om-pct" style="background:hsl(' + hue + ' 70% ' + lig + '%)">' + p + '%</b>';
  }
  function table() {
    if (!canStore()) return '<p class="ab-note om-hst">High scores can’t be saved in this browser (storage is blocked, e.g. private browsing).</p>';
    return '<div class="om-hst"><h3 class="om-hst-h">Your high scores <small>(this browser)</small></h3><table class="ab-tbl"><tbody>' + DECKS.map(function (d) {
      var b = best(d); return '<tr><th scope="row">' + esc(d[0]) + '</th><td>' + (b == null ? '<span class="om-none">Not finished yet</span>' : pct(b, d[1].length) + ' <small class="om-raw">' + b + ' / ' + d[1].length + '</small>') + '</td></tr>';
    }).join('') + '</tbody></table><p class="ab-note">A score is saved when you match every organism in a group.</p></div>';
  }

  function start(i) {
    st.deck = DECKS[i]; st.score = 0; st.wrong = 0; st.right = 0; st.newBest = undefined;
    st.round = inDeck(st.deck); st.names = st.round.slice().sort(function (a, b) { return a.n.localeCompare(b.n, 'en', { sensitivity: 'base' }); }); st.clues = shuffle(st.round); st.done = {}; st.sel = { n: null, c: null };
    draw();
  }
  function draw(flash) {
    var left = Object.keys(st.done).length, total = st.round.length;
    var h = '<div class="om-bar"><span class="om-deck">' + esc(st.deck[0]) + ' · ' + left + ' of ' + total + ' matched</span>' +
      '<span class="om-score">Marks <b>' + st.score + '</b> <small>(' + st.right + ' right, ' + st.wrong + ' wrong)' + (best(st.deck) != null ? ' · best ' + best(st.deck) : '') + '</small></span>' +
      '<button type="button" class="reset" data-menu>Change group</button></div>';
    if (left === total) {
      if (st.newBest === undefined) { var prev = best(st.deck); st.newBest = saveBest(st.deck, st.score) ? { was: prev } : false; }
      h += '<div class="om-end"><p><b>All ' + total + ' matched: ' + st.score + ' marks.</b> ' + (st.wrong ? st.wrong + ' wrong along the way.' : 'No mistakes!') +
        (st.newBest ? ' <b class="om-hs">New high score' + (st.newBest.was != null ? ' (was ' + st.newBest.was + ')' : '') + '!</b>' : ' High score: ' + best(st.deck) + '.') + '</p><button type="button" class="sp-chip on" data-again>Play again</button></div>';
    }
    h += '<div class="om-grid"><div class="om-col"><p class="org-lab">Organism</p>' + st.names.map(function (x) {
      if (st.done[x.id] && x.id !== st.just) return '';
      var cls = st.done[x.id] ? ' ok' : st.sel.n === x.id ? ' on' : flash && flash.n === x.id ? ' bad' : '';
      return '<button type="button" class="om-card om-name' + cls + '" data-n="' + x.id + '"' + (st.done[x.id] ? ' disabled' : '') + '><i>' + esc(x.n) + '</i></button>';
    }).join('') + '</div><div class="om-col"><p class="org-lab">Key point</p>' + st.clues.map(function (x) {
      if (st.done[x.id] && x.id !== st.just) return '';
      var cls = st.done[x.id] ? ' ok' : st.sel.c === x.id ? ' on' : flash && flash.c === x.id ? ' bad' : '';
      return '<button type="button" class="om-card om-clue' + cls + '" data-c="' + x.id + '"' + (st.done[x.id] ? ' disabled' : '') + '>' + esc(x.c) + '</button>';
    }).join('') + '</div></div>';
    host.innerHTML = h;
  }

  function check() {
    if (!st.sel.n || !st.sel.c) return draw();
    if (st.sel.n === st.sel.c) {
      // Right: show the pair in green for a moment, then take it off the board.
      st.done[st.sel.n] = 1; st.score++; st.right++; st.just = st.sel.n; st.sel = { n: null, c: null }; draw();
      var j = st.just; setTimeout(function () { if (st.just === j) { st.just = null; draw(); } }, 450);
    }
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
