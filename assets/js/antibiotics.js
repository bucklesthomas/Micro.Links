/* Antibiotic reference: clickable boxes grouped by class, with a detail card. Data in abx-data.js (and intrinsic-data.js for EUCAST expected resistance). */
(function () {
  var A = window.ABX_DATA, IR = window.IR_DATA;
  if (!A) return;
  var hosts = document.querySelectorAll('[data-druglist], #abx');
  Array.prototype.forEach.call(hosts, function (host) { if (!host.__drugs) { host.__drugs = true; init(host); } });
  function init(host) {
  // Mode: abx (antibacterials), vir (antivirals), fun (antifungals), par (antiparasitics)
  var mode = host.getAttribute('data-druglist') || 'abx';
  var DID = host.id === 'abx' ? 'ab-detail' : host.id + '-detail', QID = host.id === 'abx' ? 'ab-q' : host.id + '-q';
  var NOUN = { abx: 'antibiotics', vir: 'antivirals', fun: 'antifungals', par: 'antiparasitics' }[mode];
  var covHref = host.getAttribute('data-coverage') || '';
  var irHref = host.getAttribute('data-intrinsic') || '';

  // Soft hyphen before common drug-name endings so long names (phenoxymethylpenicillin) break cleanly in small boxes
  function shy(n) { return String(n).replace(/([a-z]{5,}?)(penicillin|cillin|mycin|floxacin|cycline|sporin|azole|bactam|penem)/gi, '$1\u00AD$2'); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  // Source tags for a dose line: [[label, url], ...]; no url = practice point or local policy
  function srcTags(t) {
    if (!t || !t.length) return '';
    return ' <span class="src-tags">' + t.map(function (x) {
      return x[1] ? '<a class="src-tag" href="' + esc(x[1]) + '" target="_blank" rel="noopener">' + esc(x[0]) + '</a>' : '<span class="src-tag pp">' + esc(x[0]) + '</span>';
    }).join('') + '</span>';
  }
  function slug(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  var ALL = mode === 'abx' ? A.drugs : (A.para || []).filter(function (d) { return (d.kind || 'par') === mode; });
  var CLASSES = [];
  ALL.forEach(function (d) { if (CLASSES.indexOf(d.cls) === -1) CLASSES.push(d.cls); });
  var st = { aware: 'All', q: '', pick: null };

  // Internal links: site base path on the website; #view hashes in the single-page hosted copy
  var hashMode = !!document.getElementById('view-links');
  var sbase = ((document.querySelector('script[data-base]') || { getAttribute: function () { return '/'; } }).getAttribute('data-base') || '/').replace(/\/$/, '');
  function link(u) {
    if (hashMode) { var m = /^\/([^/]+)\/(#.*)?$/.exec(u); return m ? (m[2] || '#' + m[1]) : u; }
    return sbase + u;
  }

  function pass(d) { return st.aware === 'All' || d.aware === st.aware; }
  function badge(d) { return d.para ? '<span class="aw aw-para' + (/^Unlicensed/.test(d.lic) ? ' unlic' : '') + '">' + esc(/^Unlicensed/.test(d.lic) ? 'Unlicensed' : /^Specialist/.test(d.lic) ? 'Specialist' : 'Licensed') + '</span>' : awareBadge(d.aware); }
  function awareBadge(a) { return '<span class="aw aw-' + slug(a) + '">' + esc(a === 'Not listed' ? 'Not in UK-AWaRe' : a) + '</span>'; }

  function grid() {
    var q = st.q.toLowerCase().trim(), h = '';
    CLASSES.forEach(function (c) {
      var ds = ALL.filter(function (d) {
        return d.cls === c && pass(d) &&
          (!q || (d.name + ' ' + d.brands + ' ' + d.cls).toLowerCase().indexOf(q) !== -1);
      });
      if (!ds.length) return;
      h += '<h3 class="ab-cls" id="cls-' + slug(c) + '">' + esc(c) + '</h3><div class="ab-grid">';
      ds.forEach(function (d) {
        h += '<button type="button" class="ab-box' + (st.pick === d.id ? ' on' : '') + '" data-id="' + d.id + '" aria-expanded="' + (st.pick === d.id) + '">' +
          '<span class="ab-name">' + esc(shy(d.name)) + '</span><span class="ab-meta">' + badge(d) + '<span class="ab-route">' + esc(d.routes) + '</span></span></button>';
      });
      h += '</div>';
    });
    return h || '<p class="ir-empty">No drugs match.</p>';
  }

  function spectrum(d) {
    var h = '<div class="ab-spec">';
    A.groups.forEach(function (g) {
      h += '<div class="ab-spec-g"><p>' + esc(g) + '</p><ul>';
      A.orgs.forEach(function (o, i) {
        if (o[2] !== g) return;
        var v = d.cov.charAt(i);
        h += '<li class="cv cv' + v + '"><span class="dot" aria-hidden="true"></span>' + esc(o[1]) + '<span class="sr"> (' + (v === '2' ? 'usually active' : v === '1' ? 'variable' : 'not active') + ')</span></li>';
      });
      h += '</ul></div>';
    });
    return h + '</div>';
  }

  function intrinsic(d) {
    if (!IR || !d.ir.length) return '';
    var orgs = [];
    IR.groups.forEach(function (g) { g[1].forEach(function (o) { if (d.ir.some(function (n) { return o[1].indexOf(n) !== -1; })) orgs.push(o[0]); }); });
    if (!orgs.length) return '';
    return '<div class="ab-sec"><h4>Intrinsically resistant (EUCAST)</h4><p class="ab-pills">' + orgs.map(function (o) {
      return '<a class="ir-pill link" href="' + esc(irHref) + '#org-' + slug(o) + '"><i>' + esc(o) + '</i></a>';
    }).join('') + '</p></div>';
  }

  function paraDetail(d) {
    var h = '<div class="ab-detail card" id="' + DID + '" tabindex="-1">';
    h += '<div class="ab-head"><div><p class="ir-eyebrow">' + esc(d.cls) + '</p><h3>' + esc(d.name) + '</h3><p class="ab-sub">' + badge(d) + ' <span>' + esc(d.routes) + '</span></p></div>' +
      '<button type="button" class="sp-chip" data-close>Close</button></div>';
    h += '<div class="ab-cols"><div>';
    h += '<div class="ab-sec"><h4>Usual adult dose</h4><table class="ab-tbl">' + d.dose.map(function (r) { return '<tr><th>' + esc(r[0]) + '</th><td>' + esc(r[1]) + srcTags(r[2]) + '</td></tr>'; }).join('') +
      '<tr><th>Renal</th><td>' + esc(d.renal) + '</td></tr></table></div>';
    h += '<div class="ab-sec"><h4>Cautions</h4><ul>' + d.cautions.map(function (u) { return '<li>' + esc(u) + '</li>'; }).join('') + '</ul></div>';
    h += '</div><div>';
    h += '<div class="ab-sec"><h4>How it works</h4><p class="org-dx">' + esc(d.moa) + '</p></div>';
    h += '<div class="ab-sec"><h4>Pharmacokinetics</h4><table class="ab-tbl"><tr><th>Half-life</th><td>' + esc(d.pk.t12) + '</td></tr><tr><th>Absorption</th><td>' + esc(d.pk.f) + '</td></tr><tr><th>Elimination</th><td>' + esc(d.pk.elim) + '</td></tr></table></div>';
    h += '<div class="ab-sec"><h4>Licence and supply (UK)</h4><p class="org-dx">' + esc(d.lic) + '</p></div>';
    h += '</div></div>';
    if (d.acts && d.acts.length) h += '<div class="ab-sec"><h4>Used for</h4><p class="ab-pills">' + d.acts.map(function (o) { return o[1] ? '<a class="org-pill g" href="' + esc(link('/organisms/#bug-' + o[1])) + '"><i>' + esc(o[0]) + '</i></a>' : '<span class="org-pill g"><i>' + esc(o[0]) + '</i></span>'; }).join('') + '</p></div>';
    if (d.guides && d.guides.length) h += '<div class="ab-sec"><h4>In the guides on this site</h4><p class="cov-chips">' + d.guides.map(function (g) { return '<a class="sp-chip xl-guide" href="' + esc(link(g[1])) + '">' + esc(g[0]) + '</a>'; }).join('') + '</p></div>';
    return h + '</div>';
  }

  function detail(d) {
    if (d.para) return paraDetail(d);
    var h = '<div class="ab-detail card" id="' + DID + '" tabindex="-1">';
    h += '<div class="ab-head"><div><p class="ir-eyebrow">' + esc(d.cls) + '</p><h3>' + esc(d.name) + '</h3><p class="ab-sub">' + awareBadge(d.aware) + ' <span>' + esc(d.routes) + '</span></p></div>' +
      '<button type="button" class="sp-chip" data-close>Close</button></div>';
    if (d.site) h += '<div class="ir-flag low"><b>Site limitation</b> ' + esc(d.site) + '</div>';
    h += '<div class="ab-cols"><div>';
    h += '<div class="ab-sec"><h4>Usual adult dose</h4><table class="ab-tbl">' + d.dose.map(function (r) { return '<tr><th>' + esc(r[0]) + '</th><td>' + esc(r[1]) + srcTags(r[2]) + '</td></tr>'; }).join('') +
      '<tr><th>Renal</th><td>' + esc(d.renal) + '</td></tr></table></div>';
    h += '<div class="ab-sec"><h4>Main uses</h4><ul>' + d.uses.map(function (u) { return '<li>' + esc(u) + '</li>'; }).join('') + '</ul></div>';
    h += '<div class="ab-sec"><h4>Cautions</h4><ul>' + d.cautions.map(function (u) { return '<li>' + esc(u) + '</li>'; }).join('') + '</ul></div>';
    h += '</div><div>';
    h += '<div class="ab-sec"><h4>PK/PD</h4><table class="ab-tbl">' +
      '<tr><th>PD index</th><td>' + esc(d.pkpd.idx) + '</td></tr><tr><th>Target</th><td>' + esc(d.pkpd.target) + '</td></tr>' +
      '<tr><th>Half-life</th><td>' + esc(d.pk.t12) + '</td></tr><tr><th>Protein binding</th><td>' + esc(d.pk.pb) + '</td></tr>' +
      '<tr><th>Oral bioavailability</th><td>' + esc(d.pk.f) + '</td></tr><tr><th>Elimination</th><td>' + esc(d.pk.elim) + '</td></tr>' +
      '<tr><th>Penetration</th><td>' + esc(d.pk.pen) + '</td></tr>' +
      (d.tdm ? '<tr><th>TDM</th><td>' + esc(d.tdm) + '</td></tr>' : '') + '</table>' +
      '<p class="ab-note">' + esc(A.classes[d.cls] || '') + '</p></div>';
    h += '</div></div>';
    if (d.cov) h += '<div class="ab-sec"><h4>Spectrum</h4><p class="ab-key"><span class="cv cv2"><span class="dot"></span>usually active</span><span class="cv cv1"><span class="dot"></span>variable or limited role</span><span class="cv cv0"><span class="dot"></span>not active</span></p>' + spectrum(d) + '</div>';
    h += intrinsic(d);
    var X = window.ABX_XLINKS && window.ABX_XLINKS.by_drug ? window.ABX_XLINKS.by_drug[d.id] : null;
    if (X && X.g.length) h += '<div class="ab-sec"><h4>In the guides on this site</h4><p class="cov-chips">' + X.g.map(function (g) { return '<a class="sp-chip xl-guide" href="' + esc(link(g[1])) + '">' + esc(g[0]) + '</a>'; }).join('') + '</p></div>';
    if (X && X.o.length) h += '<div class="ab-sec"><h4>First line or an alternative for</h4><p class="ab-pills">' + X.o.map(function (o) { return '<a class="org-pill g" href="' + esc(link('/organisms/#bug-' + o[1])) + '"><i>' + esc(o[0]) + '</i></a>'; }).join('') + '</p></div>';
    if (d.cov) h += '<p class="ab-actions"><a class="sp-chip on" href="' + esc(covHref) + '#on-' + d.id + '">Check coverage with this antibiotic</a></p>';
    return h + '</div>';
  }

  function draw(focus) {
    var d = ALL.filter(function (x) { return x.id === st.pick; })[0];
    var h = '<div class="ab-bar"><input id="' + QID + '" class="ab-q" type="search" placeholder="Filter ' + NOUN + '…" value="' + esc(st.q) + '" aria-label="Filter ' + NOUN + '" autocomplete="off"><div class="ab-aw" role="group" aria-label="UK-AWaRe category">';
    if (mode === 'abx') ['All', 'Access', 'Watch', 'Reserve'].forEach(function (a) { h += '<button type="button" class="sp-chip' + (st.aware === a ? ' on' : '') + '" data-aw="' + a + '">' + a + '</button>'; });
    var shown = CLASSES.filter(function (c) { var q = st.q.toLowerCase().trim(); return ALL.some(function (d) { return d.cls === c && pass(d) && (!q || (d.name + ' ' + d.brands + ' ' + d.cls).toLowerCase().indexOf(q) !== -1); }); });
    h += '</div></div>' + (shown.length > 2 ? '<nav class="jump ab-jump" aria-label="Antibiotic classes">' + shown.map(function (c) { return '<a href="#cls-' + slug(c) + '">' + esc(c) + '</a>'; }).join('') + '</nav>' : '') + '<div class="ab-list">' + grid() + '</div>';
    host.innerHTML = h;
    if (d) {
      var box = host.querySelector('.ab-box[data-id="' + d.id + '"]');
      var wrap = document.createElement('div'); wrap.innerHTML = detail(d);
      var after = box ? box.parentNode : host.querySelector('.ab-list');
      after.parentNode.insertBefore(wrap.firstChild, after.nextSibling);
      if (focus) { var el = host.querySelector('.ab-detail'); var tb = document.querySelector('.topbar'), fl = document.querySelector('.jump-float'), off = (tb ? tb.getBoundingClientRect().height : 0) + (fl && host.querySelector('nav.jump') ? fl.getBoundingClientRect().height : 0) + 12; window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - off, behavior: 'smooth' }); el.focus({ preventScroll: true }); }
    }
  }

  host.addEventListener('click', function (e) {
    var b = e.target.closest('[data-id]'), a = e.target.closest('[data-aw]');
    if (b) { st.pick = st.pick === b.getAttribute('data-id') ? null : b.getAttribute('data-id'); draw(!!st.pick); if (!st.pick) b.focus(); }
    else if (a) { st.aware = a.getAttribute('data-aw'); draw(false); }
    else if (e.target.closest('[data-close]')) { var id = st.pick; st.pick = null; draw(false); var bx = host.querySelector('.ab-box[data-id="' + id + '"]'); if (bx) { bx.focus(); bx.scrollIntoView({ block: 'center' }); } }
  });
  host.addEventListener('input', function (e) {
    if (e.target.id !== QID) return;
    st.q = e.target.value; var pos = e.target.selectionStart; draw(false);
    var inp = host.querySelector('.ab-q'); inp.focus(); inp.setSelectionRange(pos, pos);
  });
  function fromHash() {
    var m = /^#drug-(.+)$/.exec(location.hash);
    if (m && ALL.some(function (d) { return d.id === m[1]; })) { st.pick = m[1]; st.q = ''; st.aware = 'All'; return true; }
    return false;
  }
  window.addEventListener('hashchange', function () { if (fromHash()) draw(true); });
  var deep = fromHash(); draw(deep);
  }
})();
