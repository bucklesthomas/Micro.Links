/* Disease pages: adds everything else on the site about an infection to its disease lookup entry:
   the organism card, the viral serology interpreter for that virus, the UKHSA SMI click-through guides and the lab tests.
   Links come from infection-map.js; content from org-data.js, serology.js, smi-data.js/smi.js and labtests.js. */
(function () {
  var MAP = window.INF_MAP || {};
  var hashMode = !!document.getElementById('view-links');
  var sbase = ((document.querySelector('script[data-base]') || { getAttribute: function () { return ''; } }).getAttribute('data-base') || '').replace(/\/$/, '');
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function href(path, hash) { return hashMode ? '#' + (hash || path.replace(/^\/|\/$/g, '')) : sbase + path + (hash ? '#' + hash : ''); }
  var SERO_NAME = { hbv: 'hepatitis B', hcv: 'hepatitis C', hav: 'hepatitis A', hev: 'hepatitis E', ebv: 'EBV', cmv: 'CMV', vzv: 'VZV', mea: 'measles' };

  // Antibiotic activity, for organisms whose only home is this disease page.
  function spectrum(o) {
    var A = window.ABX_DATA; if (!A || !o.cov) return '';
    var i = -1; A.orgs.forEach(function (x, j) { if (x[0] === o.cov) i = j; });
    if (i < 0) return '';
    var good = [], mid = [];
    A.drugs.forEach(function (d) { var v = d.cov.charAt(i); if (v === '2') good.push(d); else if (v === '1') mid.push(d); });
    function pills(ds, cls) { return ds.map(function (d) { return '<a class="org-pill ' + cls + '" href="' + esc(href('/antibiotics/', 'drug-' + d.id)) + '">' + esc(d.name) + '</a>'; }).join(''); }
    var h = '';
    if (good.length) h += '<p class="org-lab">Usually active (typical UK isolates)</p><p class="ab-pills">' + pills(good, 'g') + '</p>';
    if (mid.length) h += '<p class="org-lab">Variable: check susceptibility</p><p class="ab-pills">' + pills(mid, 'm') + '</p>';
    return h;
  }

  function orgCard(o, open) {
    var h = '<details class="dzm-org"' + (open ? ' open' : '') + '><summary><b>' + esc(o.n) + '</b>' + (open ? '' : '<span>' + esc((o.facts || [])[0] || '') + '</span>') + '</summary><div class="dzm-org-in">';
    if (o.facts && o.facts.length) h += '<ul>' + o.facts.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>';
    // Diagnosis and treatment are left out here: the disease summary above already gives them.
    if (o.pearls && o.pearls.length) h += '<p class="org-lab">Clinical pearls</p><ul class="org-pearls">' + o.pearls.map(function (f) { var i = f.indexOf(': '); return '<li>' + (i > 0 ? '<b>' + esc(f.slice(0, i)) + '</b> ' + esc(f.slice(i + 2)) : esc(f)) + '</li>'; }).join('') + '</ul>';
    var IR = window.IR_DATA, ir = null, am = IR && IR.ampc && o.ir ? IR.ampc[o.ir] : null;
    if (IR && o.ir) IR.groups.forEach(function (g) { g[1].forEach(function (x) { if (x[0] === o.ir) ir = x[1]; }); });
    if (am) h += '<div class="ir-flag ' + am[0] + '"><b>' + (am[0] === 'high' ? 'AmpC: high risk' : 'AmpC: low risk') + '</b> ' + esc(am[1]) + '</div>';
    if (ir && ir.length) h += '<p class="org-lab">Intrinsically resistant to (EUCAST)</p><p class="ab-pills">' + ir.map(function (n) { return '<span class="ir-pill">' + esc(n) + '</span>'; }).join('') + '</p>';
    if ((window.INF_HOME || {})[o.id]) h += spectrum(o);
    else h += '<p class="dzm-link"><a href="' + esc(href('/organisms/', 'bug-' + o.id)) + '">Full organism card, spectrum and resistance</a></p>';
    return h + '</div></details>';
  }

  // Load a guide's scripts in order (each time, so page-level scripts such as the endocarditis pathway run again), then start its click-through guides.
  function loadGuide(gd, sec) {
    var i = 0;
    (function next() {
      if (!sec.isConnected) return;
      if (i >= gd.js.length) {
        Array.prototype.forEach.call(sec.querySelectorAll('[data-guide]'), function (g) { if (window.GUIDE_API) window.GUIDE_API.mount(g); });
        return;
      }
      var sc = document.createElement('script');
      sc.src = sbase + gd.js[i++];
      sc.onload = next; sc.onerror = next;
      document.body.appendChild(sc);
    })();
  }

  window.DZ_MORE = function (d, el) {
    // Called before the other scripts have loaded: try again once the page is ready.
    if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', function () { if (el.isConnected && !el.querySelector('.dzm')) window.DZ_MORE(d, el); }); return; }
    if (el.querySelector('.dzm')) return;
    var m = MAP[d.id];
    if (!m) return;
    var orgs = ((window.ORG_DATA && window.ORG_DATA.orgs) || []).filter(function (o) { return (m.org || []).indexOf(o.id) >= 0; });
    orgs.sort(function (a, b) { return m.org.indexOf(a.id) - m.org.indexOf(b.id); });
    var labs = (window.LAB_DATA || []).filter(function (t) { return (m.lab || []).indexOf(t[0]) >= 0; });
    var smis = (m.smi || []).filter(function () { return !!window.SMI_RENDER; });
    // A virus-specific SMI with its own results table, so the serology interpreter would repeat it.
    var ownSmi = smis.some(function (id) { var x = (window.SMI_DATA || []).filter ? (window.SMI_DATA || []).filter(function (q) { return q.id === id; })[0] : (window.SMI_DATA || {})[id]; return id !== 'rash' && x && x.tables && x.tables.length; });
    var sero = m.sero && window.SERO_MOUNT && !ownSmi ? m.sero : null;
    var secs = [], h = '';
    var gd = (window.DZ_GUIDES || {})[d.id];
    if (gd) {
      secs.push(['dzm-guide', 'Step-by-step guide']);
      h += '<section class="dzm-sec dzm-guide" id="dzm-guide"><h4 class="dzm-h">Step-by-step guide: ' + gd.t + '</h4><p class="dzm-note">' + gd.lede + '</p>' + gd.body + '<p class="page-meta dzm-meta">' + gd.meta + '</p></section>';
    }
    if (orgs.length) {
      secs.push(['dzm-org', orgs.length > 1 ? 'Organisms' : 'Organism']);
      h += '<section class="dzm-sec" id="dzm-org"><h4 class="dzm-h">' + (orgs.length > 1 ? 'Organisms' : 'Organism') + '</h4>' + orgs.map(function (o, i) { return orgCard(o, orgs.length === 1); }).join('') + '</section>';
    }
    if (sero) {
      secs.push(['dzm-sero', 'Serology']);
      h += '<section class="dzm-sec" id="dzm-sero"><h4 class="dzm-h">Reading ' + esc(SERO_NAME[sero] || '') + ' serology</h4><p class="dzm-note">Pick each result to see the usual interpretation and next steps.</p><div class="dzm-sero-host"></div></section>';
    }
    if (smis.length) {
      secs.push(['dzm-smi', 'UKHSA testing guide']);
      h += '<section class="dzm-sec" id="dzm-smi"><h4 class="dzm-h">UKHSA testing guide (SMI)</h4>' + smis.map(function (id) { return '<div class="dzm-smi-host" data-smi="' + id + '"></div>'; }).join('') +
        '</section>';
    }
    if (labs.length) {
      secs.push(['dzm-lab', 'Lab tests']);
      h += '<section class="dzm-sec" id="dzm-lab"><h4 class="dzm-h">Which sample and where to send it</h4><div class="sp-scroll"><table class="cov-tbl pg-tbl lab-tbl"><thead><tr><th>Test</th><th>Sample</th><th>How to send</th><th>Where</th></tr></thead><tbody>' +
        labs.map(function (t) { return '<tr><th scope="row">' + esc(t[0]) + '</th><td>' + esc(t[2]) + '</td><td>' + esc(t[3]) + '</td><td>' + esc(t[4]) + '</td></tr>'; }).join('') +
        '</tbody></table></div><p class="dzm-link"><a href="' + esc(href('/lab-tests/')) + '">All lab tests</a></p></section>';
    }
    var ipc = (window.INF_IPC || {})[d.id] || [[], []];
    var iso = (window.ISO_DATA || []).filter(function (r) { return ipc[0].indexOf(r[0]) >= 0; });
    var exc = (window.EXCL_DATA || []).filter(function (r) { return ipc[1].indexOf(r[0]) >= 0; });
    if (iso.length || exc.length) {
      var PREC = { C: ['c', 'Contact'], D: ['d', 'Droplet'], A: ['a', 'Airborne'] };
      secs.push(['dzm-ipc', 'Isolation and exclusion']);
      h += '<section class="dzm-sec" id="dzm-ipc"><h4 class="dzm-h">Isolation and exclusion</h4>';
      iso.forEach(function (r) {
        h += '<div class="dzm-iso"><p class="dzm-iso-n"><b>' + esc(r[0]) + '</b> ' + r[1].split('').map(function (c) { return PREC[c] ? '<span class="iso-tag ' + PREC[c][0] + '">' + PREC[c][1] + '</span>' : ''; }).join(' ') + (r[5] ? ' <span class="iso-tag n">Notifiable</span>' : '') + '</p>' +
          '<dl class="dz-dl"><dt>Room</dt><dd>' + esc(r[2]) + '</dd><dt>Staff RPE</dt><dd>' + esc(r[3]) + '</dd><dt>How long</dt><dd>' + esc(r[4]) + '</dd></dl></div>';
      });
      if (exc.length) h += '<dl class="dz-dl dzm-exc">' + exc.map(function (r) { return '<dt>School and nursery exclusion' + (exc.length > 1 ? ': ' + esc(r[0]) : '') + '</dt><dd>' + esc(r[1]) + (r[2] ? ' <span class="dzm-hpt">Contact the health protection team: ' + esc(r[2].charAt(0).toLowerCase() + r[2].slice(1)) + '.</span>' : '') + '</dd>'; }).join('') + '</dl>';
      h += '<p class="dzm-link"><a href="' + esc(hashMode ? '#isolation' : href('/infection-control/')) + '">Infection control: isolation, exclusion and infectious period calculator</a></p></section>';
    }
    if (!secs.length) return;
    var box = document.createElement('div');
    box.className = 'dzm';
    box.innerHTML = h;
    // Clicks inside these sections belong to their own tools, not to the disease list (guide options also use data-pick).
    box.addEventListener('click', function (e) { if (e.target.closest('[data-pick]')) e.stopPropagation(); });
    var actions = el.querySelector('.ie-actions');
    el.insertBefore(box, actions || null);
    // Jump row under the summary
    var nav = document.createElement('nav');
    nav.className = 'dzm-jump';
    nav.setAttribute('aria-label', 'On this page');
    nav.innerHTML = '<span>On this page:</span>' + [['dzm-top', 'Treatment']].concat(secs).map(function (s) { return '<a class="sp-chip" href="#' + s[0] + '" data-dzm="' + s[0] + '">' + esc(s[1]) + '</a>'; }).join('');
    var sum = el.querySelector('.dz-sum') || el.querySelector('h3');
    sum.parentNode.insertBefore(nav, sum.nextSibling);
    var top = el.querySelector('.org-tx') || el.querySelector('.ab-sec');
    if (top) top.id = 'dzm-top';
    if (sero) window.SERO_MOUNT(box.querySelector('.dzm-sero-host'), sero);
    Array.prototype.forEach.call(box.querySelectorAll('.dzm-smi-host'), function (x) { window.SMI_RENDER(x, x.getAttribute('data-smi')); });
    if (gd) loadGuide(gd, box.querySelector('#dzm-guide'));
    // Marker must not be data-dzm itself: closest('[data-dzm]') would then match every click and block links and toggles.
    if (!el.getAttribute('data-dzm-on')) {
      el.setAttribute('data-dzm-on', '1');
      el.addEventListener('click', function (e) {
        var a = e.target.closest('[data-dzm]');
        if (!a) return;
        e.preventDefault();
        var t = document.getElementById(a.getAttribute('data-dzm'));
        if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  };
})();
