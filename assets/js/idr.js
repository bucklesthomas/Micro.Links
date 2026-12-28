/* Infection risk by drug (IDSA 2026): filter the list by drug or group name. */
(function () {
  var q = document.getElementById('idr-q'), list = document.getElementById('idr-list'), none = document.getElementById('idr-none');
  if (!q || !list) return;
  var rows = [].slice.call(list.querySelectorAll('.idr-row')), groups = [].slice.call(list.querySelectorAll('.idr-grp'));
  q.addEventListener('input', function () {
    var v = q.value.trim().toLowerCase();
    var hits = rows.filter(function (r) { var ok = !v || r.getAttribute('data-s').indexOf(v) >= 0; r.hidden = !ok; return ok; });
    rows.forEach(function (r) { r.open = !!v && hits.length === 1 && r === hits[0]; });
    groups.forEach(function (g) { g.hidden = !g.querySelector('.idr-row:not([hidden])'); });
    none.hidden = hits.length > 0;
  });
})();
