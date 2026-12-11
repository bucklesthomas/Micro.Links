/* Virology SMI flowcharts: renders window.SMI_DATA as interactive top-down flow diagrams. */
(function () {
  var root = document.getElementById('smi');
  if (!root || !window.SMI_DATA) return;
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

  function flow(f, i, s) {
    var h = '<section class="card smi-flow" id="smi-' + s.id + '-' + (i + 1) + '"><button type="button" class="sp-chip smi-view" aria-pressed="false">Show as list</button><h3 class="smi-h3">' + esc(f.title) + '</h3>';
    h += '<div class="smi-tree" tabindex="0" aria-label="Flowchart: ' + esc(f.title) + '"><ul>' + node(f.tree, f.fn, 0) + '</ul></div>';
    if (f.note) h += '<p class="smi-note">' + esc(f.note) + '</p>';
    var keys = f.fn ? Object.keys(f.fn) : [];
    if (keys.length) {
      h += '<details class="smi-fns"><summary>Footnotes (' + keys.length + ')</summary><dl>';
      keys.forEach(function (k) { h += '<dt>' + esc(k) + '</dt><dd>' + esc(f.fn[k]) + '</dd>'; });
      h += '</dl></details>';
    }
    return h + '</section>';
  }

  function table(t) {
    var h = '<section class="card af-card eo-tbl-wrap smi-tbl"><h3 class="smi-h3">' + esc(t.title) + '</h3><table class="ab-tbl eo-tbl"><thead><tr>';
    t.head.forEach(function (c) { h += '<th>' + esc(c) + '</th>'; });
    h += '</tr></thead><tbody>';
    t.rows.forEach(function (r) { h += '<tr>' + r.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>'; });
    return h + '</tbody></table></section>';
  }

  function render(id) {
    var s = D.filter(function (x) { return x.id === id; })[0] || D[0];
    var h = '<div class="smi-chips" role="tablist" aria-label="Choose an SMI">';
    D.forEach(function (x) { var on = x === s; h += '<button type="button" role="tab" class="sp-chip' + (on ? ' on' : '') + '" aria-selected="' + on + '" data-id="' + x.id + '">' + esc(x.short) + '</button>'; });
    h += '</div><article class="smi-doc">';
    h += '<header class="card smi-head"><p class="smi-code">SMI ' + esc(s.code) + ' · issue ' + esc(s.issue) + ' · ' + esc(s.date) + '</p><h2 class="smi-title">' + esc(s.title) + '</h2>';
    h += '<p class="smi-scope">' + esc(s.scope) + '</p>';
    if (s.url) h += '<p class="smi-src"><a href="' + esc(s.url) + '" target="_blank" rel="noopener">Find the full SMI</a></p>';
    h += '</header>';
    if (s.key && s.key.length) h += '<section class="card smi-key"><h3 class="smi-h3">Key points</h3><ul>' + s.key.map(function (k) { return '<li>' + esc(k) + '</li>'; }).join('') + '</ul></section>';
    if (s.flows.length > 1) h += '<nav class="smi-jump">Flowcharts: ' + s.flows.map(function (f, i) { return '<a href="#smi-' + s.id + '-' + (i + 1) + '" data-jump="smi-' + s.id + '-' + (i + 1) + '">' + esc(f.title.replace(/^Algorithm \d+:\s*/, '')) + '</a>'; }).join('') + '</nav>';
    if (s.flows.length) h += '<p class="smi-legend"><span class="smi-n k-s">Start</span><span class="smi-n k-t">Test</span><span class="smi-n k-q">Result</span><span class="smi-n k-a">Action</span><span class="smi-n k-r">Report</span><span class="smi-lg-note">Letters are footnotes: hover or tap them, or open the list under each chart. Wide charts scroll sideways.</span></p>';
    h += s.flows.map(function (f, i) { return flow(f, i, s); }).join('');
    h += (s.tables || []).map(table).join('');
    root.innerHTML = h + '</article>';
    root.setAttribute('data-cur', s.id);
    fit();
  }

  function setList(t, on) {
    t.classList.toggle('as-list', on);
    var b = t.parentNode.querySelector('.smi-view');
    if (b) { b.textContent = on ? 'Show as chart' : 'Show as list'; b.setAttribute('aria-pressed', on); b.classList.toggle('on', on); }
    if (!on && t.scrollWidth > t.clientWidth) t.scrollLeft = (t.scrollWidth - t.clientWidth) / 2;
  }
  // Charts more than twice as wide as the screen start as an indented list; the button switches views.
  function fit() {
    Array.prototype.forEach.call(root.querySelectorAll('.smi-tree'), function (t) {
      if (t.getAttribute('data-user') || !t.clientWidth) return;
      setList(t, false);
      setList(t, t.scrollWidth > 2 * t.clientWidth);
    });
  }
  window.addEventListener('load', fit);
  if (hashMode) window.addEventListener('hashchange', function () { setTimeout(fit, 60); });
  function fromHash() { var m = /^#([a-z0-9-]+)$/.exec(location.hash); return m && !hashMode ? m[1].replace(/^smi-/, '').replace(/-\d+$/, '') : null; }
  root.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-id]');
    if (b) {
      render(b.getAttribute('data-id'));
      if (!hashMode && history.replaceState) history.replaceState(null, '', '#' + b.getAttribute('data-id'));
      return;
    }
    var v = e.target.closest('.smi-view');
    if (v) { var tr = v.parentNode.querySelector('.smi-tree'); tr.setAttribute('data-user', '1'); setList(tr, !tr.classList.contains('as-list')); return; }
    var j = e.target.closest('a[data-jump]');
    if (j && hashMode) { e.preventDefault(); var t = document.getElementById(j.getAttribute('data-jump')); if (t) t.scrollIntoView({ behavior: 'smooth' }); }
  });
  render(fromHash());
  var m = /^#smi-[a-z0-9]+-\d+$/.exec(location.hash);
  if (m && !hashMode) { var t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
  window.addEventListener('hashchange', function () { var id = fromHash(); if (id && id !== root.getAttribute('data-cur') && D.some(function (x) { return x.id === id; })) render(id); });
})();
