/* Simple tabs: buttons with data-tab show the matching data-panel. The URL hash picks the tab (e.g. #exclusion). */
(function () {
  var hashMode = !!document.getElementById('view-links');
  Array.prototype.forEach.call(document.querySelectorAll('.ic-tabs'), function (bar) {
    var wrap = bar.parentNode, panels = wrap.querySelectorAll('[data-panel]');
    function show(name, push) {
      var hit = false;
      Array.prototype.forEach.call(panels, function (p) { var on = p.getAttribute('data-panel') === name; p.hidden = !on; if (on) hit = true; });
      if (!hit) return false;
      Array.prototype.forEach.call(bar.querySelectorAll('[data-tab]'), function (b) { var on = b.getAttribute('data-tab') === name; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
      if (push && !hashMode && history.replaceState) history.replaceState(null, '', '#' + name);
      return true;
    }
    bar.addEventListener('click', function (e) { var b = e.target.closest('[data-tab]'); if (b) show(b.getAttribute('data-tab'), true); });
    wrap.addEventListener('click', function (e) { var a = e.target.closest('[data-tab-link]'); if (a && show(a.getAttribute('data-tab-link'), true)) { e.preventDefault(); bar.scrollIntoView({ block: 'start', behavior: 'smooth' }); } });
    function fromHash() {
      if (hashMode || !location.hash) return;
      var h = location.hash.slice(1);
      if (show(h, false)) return;
      Array.prototype.forEach.call(panels, function (p) { var pre = p.getAttribute('data-prefix'); if (pre && h.indexOf(pre) === 0) show(p.getAttribute('data-panel'), false); });
    }
    window.addEventListener('hashchange', fromHash);
    fromHash();
  });
})();
