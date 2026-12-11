/*
 * Shared click-through guide engine.
 * A page includes one or more guide data files (assets/js/guides/*.js), each setting
 * window.GUIDES[name] = { Q, R, ref }, then this file, and a host element:
 *   <div class="ie" data-guide="name"></div>
 *
 * Q[id] = { q, help?, options: [{ label, sub?, next }] }
 *   next: a question id, a result id, or function (answers) → id
 * R[id] = result object, or function (answers) → result object
 *   { title, tone?: 'green'|'amber'|'red', verify?, summary?, regimens: [{ name?, cls?, items: [{ drug, dose, dur }] }], notes: [] }
 * answers: { questionId: { i: optionIndex, label: optionLabel } }
 */
(function () {
  var GUIDES = window.GUIDES = window.GUIDES || {};

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  // Copy plain text to the clipboard (Epic notes); falls back to a selectable box if the browser blocks it.
  function copyText(text, btn) {
    function done(ok) {
      var old = btn.getAttribute('data-label') || btn.textContent;
      btn.setAttribute('data-label', old);
      btn.textContent = ok ? 'Copied' : 'Select and copy below';
      setTimeout(function () { btn.textContent = old; }, 1800);
    }
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.className = 'mc-copy-box';
      btn.parentNode.appendChild(ta); ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) {}
      if (ok) ta.parentNode.removeChild(ta);
      done(ok);
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(function () { done(true); }, fallback);
    else fallback();
  }

  // Plain-text version of a result for pasting into a clinical note.
  function asText(st, G, page) {
    var r = st.result, L = [r.title];
    if (r.summary) L.push(r.summary);
    L.push('');
    st.steps.forEach(function (s) { L.push(s.q.q + ' ' + s.o.label); });
    (r.regimens || []).forEach(function (g, gi) {
      L.push('');
      if (gi > 0 && !g.noOr) L.push('or');
      if (g.name) L.push(g.name + ':');
      g.items.forEach(function (it) {
        var name = it.drug.replace(/^(or|and|plus|with or without) /i, ''), dose = String(it.dose || '');
        var line = dose.toLowerCase().indexOf(name.toLowerCase()) === 0 ? (it.drug.slice(0, it.drug.length - name.length) + dose) : (it.drug + ': ' + dose);
        L.push('- ' + line + (it.dur ? ' (' + it.dur + ')' : ''));
      });
    });
    var notes = (r.notes || []).filter(function (n) { return !/this guide|the .* (guide|page)\b|^choose |choose "/i.test(n); });
    if (notes.length) { L.push(''); notes.forEach(function (n) { L.push('- ' + n); }); }
    L.push('', 'Guide: ' + page + ' (Micro.Links). ' + (G.ref || ''));
    return L.join('\n').replace(/\n{3,}/g, '\n\n');
  }

  // Follow a list of option indexes from the start; returns the steps taken and where we ended up.
  function resolve(G, picks) {
    var id = 'start', answers = {}, steps = [];
    for (var k = 0; k < picks.length; k++) {
      var q = G.Q[id];
      if (!q) break;
      var o = q.options[picks[k]];
      answers[id] = { i: picks[k], label: o.label };
      steps.push({ id: id, q: q, o: o });
      id = typeof o.next === 'function' ? o.next(answers) : o.next;
    }
    var result = null;
    if (!G.Q[id] && G.R[id]) result = typeof G.R[id] === 'function' ? G.R[id](answers) : G.R[id];
    return { id: id, steps: steps, answers: answers, question: G.Q[id] || null, result: result };
  }

  // Drug names in results link to the antibiotics page (data from abx-index.js, or abx-data.js in the hosted copy)
  var hashMode = !!document.getElementById('view-links');
  var sbase = ((document.querySelector('script[data-base]') || { getAttribute: function () { return '/'; } }).getAttribute('data-base') || '/').replace(/\/$/, '');
  function drugLink(name, dose) {
    var idx = window.ABX_INDEX || (window.ABX_XLINKS && window.ABX_XLINKS.index), oral = window.ABX_ORAL || (window.ABX_XLINKS && window.ABX_XLINKS.oral) || {};
    var s = String(name || ''), m = /^((?:or|and|plus|then|with or without|switch to|followed by|if [^:]*:)\s+)?(.*)$/i.exec(s), pre = m[1] || '', rest = m[2];
    if (!idx) return esc(s);
    for (var i = 0; i < idx.length; i++) {
      var n = idx[i][0], low = rest.toLowerCase();
      if (low.indexOf(n.toLowerCase()) === 0 && !/[a-z–-]/i.test(rest.charAt(n.length) || ' ')) {
        var id = (oral[n] && /orally|\boral\b/i.test(String(dose || ''))) ? oral[n] : idx[i][1];
        var href = hashMode ? '#drug-' + id : sbase + '/antibiotics/#drug-' + id;
        return esc(pre) + '<a class="ie-druglink" href="' + esc(href) + '" title="Open ' + esc(n) + ' on the antibiotics page">' + esc(rest.slice(0, n.length)) + '</a>' + esc(rest.slice(n.length));
      }
    }
    return esc(s);
  }

  // Link buttons on a question or result: links: [[label, url], ...] (external, open in a new tab)
  function linkRow(links) {
    if (!links || !links.length) return '';
    return '<div class="rf-linkrow ie-links">' + links.map(function (l) {
      var u = String(l[1]);
      if (u.charAt(0) === '/') return '<a href="' + esc(hashMode ? '#' + u.replace(/^\/|\/$/g, '').split('/')[0] : sbase + u) + '">' + esc(l[0]) + '</a>';
      return '<a href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(l[0]) + ' <span class="ext" aria-hidden="true">↗</span></a>';
    }).join('') + '</div>';
  }

  // Per-line source tags. A guide may set S: { key: [label, url] }, T: [[regex, 'key key'], ...] and def: 'key'.
  // Every rule whose regex matches the line adds its keys; lines no rule matches get def. Keys with no url show as plain tags.
  // A rule with a third element 'title' matches the result's title instead, so a whole result can share a source.
  function srcTags(G, text, r) {
    if (!G.S) return '';
    var k = [];
    (G.T || []).forEach(function (t) { var on = t[2] === 'title' ? (r && r.title) || '' : text; if (new RegExp(t[0], 'i').test(on)) t[1].split(' ').forEach(function (x) { if (k.indexOf(x) < 0) k.push(x); }); });
    if (!k.length && G.def) k = G.def.split(' ');
    k = k.filter(function (x) { return G.S[x]; });
    if (!k.length) return '';
    return ' <span class="src-tags">' + k.map(function (x) {
      var s = G.S[x];
      if (!s[1]) return '<span class="src-tag pp">' + esc(s[0]) + '</span>';
      var u = String(s[1]);
      if (u.charAt(0) === '/') return '<a class="src-tag" href="' + esc(hashMode ? '#' + u.replace(/^\/|\/$/g, '').split('/')[0] : sbase + u) + '">' + esc(s[0]) + '</a>';
      return '<a class="src-tag" href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(s[0]) + '</a>';
    }).join('') + '</span>';
  }

  function renderResult(r, G) {
    var ref = G.ref;
    var h = '<section class="ie-result" aria-live="polite"' + (r.tone ? ' data-tone="' + r.tone + '"' : '') + '>' +
            '<p class="ie-eyebrow">' + esc(r.eyebrow || G.eyebrow || 'Suggested management') + '</p><h2>' + esc(r.title) + '</h2>';
    if (r.summary) h += '<p class="ie-summary">' + esc(r.summary) + srcTags(G, r.summary, r) + '</p>';
    h += linkRow(r.links);
    if (r.verify) h += '<p class="ie-verify">' + esc(r.verify) + '</p>';
    (r.regimens || []).forEach(function (g, gi) {
      if (gi > 0 && !g.noOr) h += '<p class="ie-or">or</p>';
      var head = '<span>' + esc(g.name || 'Regimen') + '</span>' +
                 (g.cls ? '<span class="ie-cls" title="Class of recommendation and level of evidence">ESC class ' + esc(g.cls.split(' ')[0]) + ', level ' + esc(g.cls.split(' ')[1]) + '</span>' : '') +
                 (g.tag ? '<span class="ie-cls">' + esc(g.tag) + '</span>' : '');
      h += '<div class="ie-regimen"><p class="ie-rname">' + head + '</p><ul>';
      g.items.forEach(function (it) {
        h += '<li><span class="ie-drug">' + drugLink(it.drug, it.dose) + '</span><span class="ie-dose">' + esc(it.dose) + srcTags(G, it.drug + ' ' + it.dose, r) + '</span>' +
             (it.dur ? '<span class="ie-dur">' + esc(it.dur) + '</span>' : '') + '</li>';
      });
      h += '</ul></div>';
    });
    if (r.notes && r.notes.length) {
      h += '<h3 class="ie-nhead">Notes</h3><ul class="ie-notes">' + r.notes.map(function (n) { return '<li>' + esc(n) + srcTags(G, n, r) + '</li>'; }).join('') + '</ul>';
    }
    if (ref) h += '<p class="ie-ref">' + esc(ref) + (G.S ? ' Tags on each line show its source; tap one to open it.' : '') + '</p>';
    return h + '</section>';
  }

  // Fewest and most questions still to answer from here (including the current one), for the progress bar.
  function remaining(G, picks, depth) {
    var st = resolve(G, picks);
    if (!st.question) return [0, 0];
    if (depth > 14) return [1, 1];
    var lo = Infinity, hi = 0;
    st.question.options.forEach(function (_, j) {
      var r = remaining(G, picks.concat([j]), depth + 1);
      if (r[0] + 1 < lo) lo = r[0] + 1;
      if (r[1] + 1 > hi) hi = r[1] + 1;
    });
    return [lo, hi];
  }

  function progress(G, picks, st) {
    var done = st.steps.length, dots = '', label;
    if (st.question) {
      var r = remaining(G, picks, 0), total = done + r[1], fixed = r[0] === r[1];
      for (var i = 0; i < total; i++) dots += '<i class="' + (i < done ? 'done' : i === done ? 'now' : (i < done + r[0] ? '' : 'maybe')) + '"></i>';
      label = 'Question <b>' + (done + 1) + '</b> of ' + (fixed ? total : 'up to ' + total);
    } else {
      for (var k = 0; k < done; k++) dots += '<i class="done"></i>';
      label = '<b>Result</b> after ' + done + ' question' + (done === 1 ? '' : 's');
    }
    return '<div class="ie-progress" aria-hidden="true"><span class="ie-dots">' + dots + '</span><span>' + label + '</span></div>';
  }

  function mount(host) {
    var name = host.getAttribute('data-guide');
    var G = GUIDES[name];
    if (!G) return;
    var picks = [], lastState = null;
    function pageName() {
      var box = host.parentNode, h;
      while (box && box !== document.body) { h = box.querySelector && box.querySelector('h1'); if (h) return h.textContent.trim(); box = box.parentNode; }
      return name;
    }

    function render(focus) {
      var st = resolve(G, picks);
      var html = progress(G, picks, st);
      st.steps.forEach(function (s, i) {
        html += '<div class="ie-done"><span class="ie-q">' + esc(s.q.q) + '</span>' +
                '<button type="button" class="ie-ans" data-back="' + i + '" aria-label="Change answer: ' + esc(s.o.label) + '">' +
                esc(s.o.label) + '<span class="ie-change">Change</span></button></div>';
      });
      if (st.question) {
        var q = st.question;
        html += '<fieldset class="ie-step"><legend>' + esc(q.q) + '</legend>' +
                (q.help ? '<p class="ie-help">' + esc(q.help) + '</p>' : '') + (q.notes && q.notes.length ? '<ul class="ie-help ie-qnotes">' + q.notes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul>' : '') + linkRow(q.links) + '<div class="ie-opts">';
        q.options.forEach(function (o, j) {
          html += '<button type="button" class="opt ie-opt" data-pick="' + j + '"><span class="opt-text">' + esc(o.label) + '</span>' +
                  (o.sub ? '<span class="ie-sub">' + esc(o.sub) + '</span>' : '') + '</button>';
        });
        html += '</div></fieldset>';
      } else if (st.result) {
        html += renderResult(st.result, G);
      }
      if (picks.length) html += '<div class="ie-actions"><button type="button" class="reset" data-restart>Start again</button>' +
        (st.result ? '<button type="button" class="reset ie-copy" data-copy title="Copy this result as plain text for a clinical note">Copy for Epic</button>' : '') + '</div>';
      lastState = st;
      host.innerHTML = html;
      host.setAttribute('data-node', st.id);

      if (focus) {
        var target = host.querySelector('.ie-result, .ie-step');
        if (target) {
          var first = target.querySelector('.ie-opt') || target;
          if (first === target) target.setAttribute('tabindex', '-1');
          first.focus({ preventScroll: true });
          var r = target.getBoundingClientRect();
          if (r.top < 80 || r.bottom > window.innerHeight) target.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        }
      }
    }

    host.addEventListener('click', function (e) {
      var pick = e.target.closest('[data-pick]');
      var back = e.target.closest('[data-back]');
      if (pick) { picks.push(Number(pick.getAttribute('data-pick'))); render(true); }
      else if (back) { picks = picks.slice(0, Number(back.getAttribute('data-back'))); render(true); }
      else if (e.target.closest('[data-restart]')) { picks = []; render(true); }
      else if (e.target.closest('[data-copy]') && lastState && lastState.result) copyText(asText(lastState, G, pageName()), e.target.closest('[data-copy]'));
    });
    render(false);
  }

  // Every route through a guide (used for testing): returns [{ picks, id, title }]
  function walk(name, limit) {
    var G = GUIDES[name], out = [], max = limit || 5000;
    (function dfs(picks) {
      if (out.length >= max) return;
      var st = resolve(G, picks);
      if (st.question) st.question.options.forEach(function (_, j) { dfs(picks.concat([j])); });
      else out.push({ picks: picks, id: st.id, title: st.result ? st.result.title : null });
    })([]);
    return out;
  }

  window.GUIDE_API = { resolve: function (n, p) { return resolve(GUIDES[n], p); }, walk: walk, mount: mount };
  Array.prototype.forEach.call(document.querySelectorAll('[data-guide]'), mount);
})();
