/* Home page: "Find an infection" box. Shows up to 10 disease pages matching what is typed; Enter opens the first. */
(function () {
  var q = document.getElementById('fi-q'), box = document.getElementById('fi-res');
  if (!q || !box) return;
  var all = Array.prototype.slice.call(box.querySelectorAll('.fi-chip'));
  function show() {
    var t = q.value.toLowerCase().trim(), n = 0;
    all.forEach(function (a) {
      var k = a.getAttribute('data-k'), hit = t && t.split(/\s+/).every(function (w) { return k.indexOf(w) !== -1; });
      a.hidden = !(hit && n < 10); if (!a.hidden) n++;
    });
    box.classList.toggle('none', !!t && !n);
  }
  q.addEventListener('input', show);
  q.addEventListener('keydown', function (e) { if (e.key === 'Enter') { var f = all.filter(function (a) { return !a.hidden; })[0]; if (f) location.href = f.href; } });
})();
