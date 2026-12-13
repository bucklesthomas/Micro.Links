/* Virology SMI flowcharts: renders window.SMI_DATA as interactive top-down flow diagrams. */
(function () {
  var root = document.getElementById('smi');
  if (!window.SMI_DATA) return;
  var D = window.SMI_DATA, hashMode = !!document.getElementById('view-links');
  var KIND = { s: 'Start', t: 'Test', q: 'Result', r: 'Report', a: 'Action' };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function letters(f) { return (f || '').split(',').map(function (x) { return x.trim(); }).filter(Boolean); }

  function node(n, fn, depth) {
    var fl = letters(n[2]), kids = n[3] || [];
    var sup = fl.length ? ' <sup class="smi-fn">' + fl.map(function (l) {
      return '<span tabindex="0" title="' + esc(fn && fn[l] ? l + ') ' + fn[l] : l) + '">' + esc(l) + '</span>';
    }).join(',') + '</sup>' : '';
    var h = '<li><div class="smi-n k-' + n[0] + '"><span class="smi-k">' + KIND[n[0]] + '</span>' + esc(n[1]) + sup + '</div>';
    if (kids.length) h += '<ul>' + kids.map(function (c) { return node(c, fn, depth + 1); }).join('') + '</ul>';
    return h + '</li>';
  }

  // Turn a flowchart tree into a click-through guide for the shared guide engine (guide.js).
  var PROMPT = { s: 'Which applies?', t: 'What is the result?', a: 'What happens next?', q: '' };
  function guide(f, s) {
    var Q = {}, R = {}, n = 0;
    function notes(ls) { var seen = {}; return ls.filter(function (l) { if (seen[l] || !(f.fn && f.fn[l])) return false; seen[l] = 1; return true; }).map(function (l) { return l + ') ' + f.fn[l]; }); }
    function at(nd, carry, isStart, ctx) {
      var kids = nd[3] || [], fl = carry.concat(letters(nd[2]));
      // A step with one follow-on is folded into that follow-on, so every click is a real choice.
      if (kids.length === 1 && (kids[0][0] !== 'q' || (kids[0][3] || []).length > 1)) return at(kids[0], fl, isStart, (ctx ? ctx + ' → ' : '') + nd[1]);
      var id = isStart ? 'start' : 'n' + (++n);
      if (!kids.length) {
        R[id] = { title: nd[1], tone: nd[0] === 'a' ? 'amber' : 'green', eyebrow: nd[0] === 'a' ? 'Next step' : nd[0] === 'r' ? 'Report' : 'Outcome', summary: ctx ? 'First: ' + ctx : '', notes: notes(fl) };
        return id;
      }
      var allQ = kids.every(function (c) { return c[0] === 'q'; });
      var prompt = nd[0] === 'q' ? '' : (allQ ? PROMPT[nd[0]] : 'These run alongside each other: pick one to follow.');
      var q = Q[id] = { q: nd[1], help: (ctx ? 'First: ' + ctx + '. ' : '') + prompt, notes: notes(fl), options: [] };
      kids.forEach(function (c) {
        var ck = c[3] || [], next;
        if (c[0] === 'q' && ck.length === 1) next = at(ck[0], letters(c[2]), false, '');
        else next = at(c, [], false, '');
        q.options.push({ label: c[1], sub: c[0] !== 'q' ? KIND[c[0]] : '', next: next });
      });
      return id;
    }
    at(f.tree, [], true, '');
    return { Q: Q, R: R, eyebrow: 'Outcome', ref: 'UKHSA SMI ' + s.code + ' (issue ' + s.issue + ', ' + s.date + '): ' + f.title + '.' };
  }

  function flow(f, i, s) {
    var h = '<section class="card smi-flow" id="smi-' + s.id + '-' + (i + 1) + '"><h3 class="smi-h3">' + esc(f.title) + '</h3>';
    var gid = 'smi-' + s.id + '-' + i;
    (window.GUIDES = window.GUIDES || {})[gid] = guide(f, s);
    h += '<div class="ie smi-guide" data-smi-guide="' + gid + '" aria-live="polite"></div>';
    if (f.note) h += '<p class="smi-note">' + esc(f.note) + '</p>';
    h += '<details class="smi-chart"><summary>Show the whole flowchart</summary><div class="smi-chart-in"><button type="button" class="sp-chip smi-view" aria-pressed="false">Show as list</button>';
    h += '<div class="smi-tree" tabindex="0" aria-label="Flowchart: ' + esc(f.title) + '"><ul>' + node(f.tree, f.fn, 0) + '</ul></div></div></details>';
    var keys = f.fn ? Object.keys(f.fn) : [];
    if (keys.length) {
      h += '<details class="smi-fns"><summary>Footnotes (' + keys.length + ')</summary><dl>';
      keys.forEach(function (k) { h += '<dt>' + esc(k) + '</dt><dd>' + esc(f.fn[k]) + '</dd>'; });
      h += '</dl></details>';
    }
    return h + '</section>';
  }

  // Light shading for result cells: positive green, negative red, not done yellow.
  function tone(c) {
    c = String(c).toLowerCase();
    if (/^(not detected|not reactive|non-reactive|negative)/.test(c) || /or negative$/.test(c)) return ' res-neg';
    if (/^(not tested|not done|not needed)/.test(c)) return ' res-nd';
    if (/^(positive|detected|reactive)/.test(c)) return ' res-pos';
    return '';
  }

  function table(t) {
    var h = '<section class="card af-card eo-tbl-wrap smi-tbl"><h3 class="smi-h3">' + esc(t.title) + '</h3><table class="ab-tbl eo-tbl"><thead><tr>';
    // Short result columns (e.g. "Not reactive") get uniform centred boxes; long text columns get room to breathe.
    var short = t.head.map(function (_, ci) { return t.rows.every(function (r) { return String(r[ci] || '').length <= 22; }); });
    t.head.forEach(function (c, ci) { h += '<th' + (short[ci] ? ' class="res-h"' : '') + '>' + esc(c) + '</th>'; });
    h += '</tr></thead><tbody>';
    t.rows.forEach(function (r) { h += '<tr>' + r.map(function (c, ci) { return short[ci] ? '<td class="smi-res' + tone(c) + '"><span class="res-pill">' + esc(c) + '</span></td>' : '<td class="smi-txt">' + esc(c) + '</td>'; }).join('') + '</tr>'; });
    return h + '</tbody></table>' + (t.foot ? '<p class="ab-note smi-foot">' + esc(t.foot) + '</p>' : '') + '</section>';
  }

  // Disease lookup pages that cover each SMI
  var DZ_OF = { ebv: [['Glandular fever (EBV)', 'ebv']], hav: [['Hepatitis A', 'hepa']], encephalitis: [['Encephalitis', 'encephalitis']], hcv: [['Hepatitis C', 'hepc']], hbv: [['Hepatitis B', 'hepb']], hiv: [['HIV', 'hiv']], syphilis: [['Syphilis', 'syphilis']], ctng: [['Chlamydia', 'chlamydia'], ['Gonorrhoea', 'gonorrhoea']], hev: [['Hepatitis E', 'hepe']], cmv: [['CMV', 'cmv']], rash: [['Parvovirus B19', 'parvo'], ['Rubella', 'rubella'], ['Measles', 'measles'], ['Chickenpox', 'chickenpox']] };
  var sbase = ((document.querySelector('script[data-base]') || { getAttribute: function () { return ''; } }).getAttribute('data-base') || '').replace(/\/$/, '');
  function dzHref(id) { return hashMode ? '#dz-' + id : sbase + '/diseases/#dz-' + id; }

  // The SMI's content: header, key points, click-through guides and tables. opts.inline: shown inside a disease page.
  function body(s, opts) {
    opts = opts || {};
    var h = '<article class="smi-doc">';
    h += '<header class="card smi-head"><p class="smi-code">SMI ' + esc(s.code) + ' · issue ' + esc(s.issue) + ' · ' + esc(s.date) + '</p><h2 class="smi-title">' + esc(s.title) + '</h2>';
    h += '<p class="smi-scope">' + esc(s.scope) + '</p>';
    var dz = (DZ_OF[s.id] || []).map(function (d) { return '<a class="sp-chip" href="' + esc(dzHref(d[1])) + '">' + esc(d[0]) + ': everything on one page</a>'; });
    if (!opts.inline && dz.length) h += '<p class="cov-chips smi-dz">' + dz.join('') + '</p>';
    if (s.url) h += '<p class="smi-src"><a href="' + esc(s.url) + '" target="_blank" rel="noopener">Find the full SMI</a></p>';
    h += '</header>';
    if (s.key && s.key.length) h += '<section class="card smi-key"><h3 class="smi-h3">Key points</h3><ul>' + s.key.map(function (k) { return '<li>' + esc(k) + '</li>'; }).join('') + '</ul></section>';
    if (s.flows.length > 1) h += '<nav class="smi-jump">Guides: ' + s.flows.map(function (f, i) { return '<a href="#smi-' + s.id + '-' + (i + 1) + '" data-jump="smi-' + s.id + '-' + (i + 1) + '">' + esc(f.title.replace(/^Algorithm \d+:\s*/, '')) + '</a>'; }).join('') + '</nav>';
    if (s.flows.length) h += '<p class="smi-legend smi-lg-guide">Each algorithm is a click-through guide: pick the answer that fits at each step. Open the whole flowchart under any guide if you want to see every branch at once.</p>';
    h += s.flows.map(function (f, i) { return flow(f, i, s); }).join('');
    h += (s.tables || []).map(table).join('');
    return h + '</article>';
  }
  function activate(box) {
    Array.prototype.forEach.call(box.querySelectorAll('[data-smi-guide]'), function (g) { g.setAttribute('data-guide', g.getAttribute('data-smi-guide')); if (window.GUIDE_API && window.GUIDE_API.mount) window.GUIDE_API.mount(g); });
    fit(box);
    if (box.getAttribute('data-smi-on')) return;
    box.setAttribute('data-smi-on', '1');
    box.addEventListener('toggle', function (e) { if (e.target.classList && e.target.classList.contains('smi-chart') && e.target.open) fit(box); }, true);
    box.addEventListener('click', function (e) {
      var v = e.target.closest('.smi-view');
      if (v) { var tr = v.parentNode.querySelector('.smi-tree'); tr.setAttribute('data-user', '1'); setList(tr, !tr.classList.contains('as-list')); return; }
      var j = e.target.closest('a[data-jump]');
      if (j && (hashMode || !root || !root.contains(j))) { e.preventDefault(); var t = document.getElementById(j.getAttribute('data-jump')); if (t) t.scrollIntoView({ behavior: 'smooth' }); }
    });
  }
  // Used by the disease pages: render one SMI into any element.
  window.SMI_RENDER = function (host, id) {
    var s = D.filter(function (x) { return x.id === id; })[0];
    if (!s) return false;
    host.innerHTML = body(s, { inline: true });
    activate(host);
    return true;
  };

  // An SMI that belongs to one disease lives on that disease page; this page links to it.
  function home(id) { return DZ_OF[id] && DZ_OF[id].length === 1 ? DZ_OF[id][0][1] : null; }
  function render(id) {
    var s = D.filter(function (x) { return x.id === id && !home(x.id); })[0] || D.filter(function (x) { return !home(x.id); })[0];
    var h = '<p class="smi-legend">On their disease pages: ' + D.filter(function (x) { return home(x.id); }).map(function (x) { return '<a href="' + esc(dzHref(home(x.id))) + '">' + esc(x.short) + '</a>'; }).join(', ') + '. Below are the SMIs that cover several infections.</p>';
    h += '<div class="smi-chips" role="tablist" aria-label="Choose an SMI">';
    D.forEach(function (x) { if (home(x.id)) return; var on = x === s; h += '<button type="button" role="tab" class="sp-chip' + (on ? ' on' : '') + '" aria-selected="' + on + '" data-id="' + x.id + '">' + esc(x.short) + '</button>'; });
    root.innerHTML = h + '</div>' + body(s);
    root.setAttribute('data-cur', s.id);
    activate(root);
  }

  function setList(t, on) {
    t.classList.toggle('as-list', on);
    var b = t.parentNode.querySelector('.smi-view');
    if (b) { b.textContent = on ? 'Show as chart' : 'Show as list'; b.setAttribute('aria-pressed', on); b.classList.toggle('on', on); }
    if (!on && t.scrollWidth > t.clientWidth) t.scrollLeft = (t.scrollWidth - t.clientWidth) / 2;
  }
  // Charts more than twice as wide as the screen start as an indented list; the button switches views.
  function fit(box) {
    Array.prototype.forEach.call((box || document).querySelectorAll('.smi-tree'), function (t) {
      if (t.getAttribute('data-user') || !t.clientWidth) return;
      setList(t, false);
      setList(t, t.scrollWidth > 2 * t.clientWidth);
    });
  }
  window.addEventListener('load', function () { fit(); });
  if (hashMode) window.addEventListener('hashchange', function () { setTimeout(fit, 60); });
  if (!root) return;
  function fromHash() { var m = /^#([a-z0-9-]+)$/.exec(location.hash); return m && !hashMode ? m[1].replace(/^smi-/, '').replace(/-\d+$/, '') : null; }
  root.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-id]');
    if (b) {
      render(b.getAttribute('data-id'));
      if (!hashMode && history.replaceState) history.replaceState(null, '', '#' + b.getAttribute('data-id'));
      return;
    }
  });
  var dh = fromHash() && home(fromHash());
  if (dh && !hashMode) { location.replace(dzHref(dh)); return; }
  if (window.GUIDE_API) render(fromHash());
  else document.addEventListener('DOMContentLoaded', function () { render(fromHash()); });
  var m = /^#smi-[a-z0-9]+-\d+$/.exec(location.hash);
  if (m && !hashMode) { var t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
  window.addEventListener('hashchange', function () { var id = fromHash(); if (id && id !== root.getAttribute('data-cur') && D.some(function (x) { return x.id === id; })) render(id); });
})();
