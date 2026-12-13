/* Disease and organism pages use the full width: no side list. With nothing chosen the page shows an index of
   everything; once one is chosen only its entry shows, with a link back to the index. Search is the site search bar. */
(function () {
  document.addEventListener('click', function (e) {
    var it = e.target.closest('.ir-layout.top .ir-item[data-pick]');
    if (it) { var l = it.closest('.ir-layout'); l.classList.remove('browse'); var r = l.getBoundingClientRect(); if (r.top < 0) l.scrollIntoView({ block: 'start' }); }
  }, true);
})();
