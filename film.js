// Background video. index.html starts it; this file keeps it playing and darkens it as you scroll.
// It plays even with Reduce Motion on. It stays a still image only when a browser asks to save data.
(function () {
  var film = window.film, v = film.video, dim = document.querySelector(".dim"), stand;
  // If the 4K file won't play on this computer, use the regular one.
  v.addEventListener("error", function () { if (film.plays4k && /-4k/.test(v.currentSrc || v.src)) { film.plays4k = false; film.load(); } });
  film.tall.addEventListener("change", film.load);
  // iPhones in Low Power Mode refuse to autoplay videos. Safari can show the same clip as a moving picture
  // instead, and the first tap anywhere starts the real video.
  film.blocked = function () {
    if (stand || film.still) return;
    stand = new Image();
    stand.alt = "";
    stand.onerror = function () { stand.remove(); };
    stand.src = v.currentSrc || v.src;
    v.after(stand);
  };
  if (film.refused) film.blocked();
  v.addEventListener("playing", function () { if (stand) { stand.remove(); stand = null; } });
  function nudge() { if (v.paused) film.play(); }
  ["touchend", "click"].forEach(function (e) { document.addEventListener(e, nudge, { passive: true }); });
  // Coming back from another app or tab
  addEventListener("pageshow", nudge);
  document.addEventListener("visibilitychange", function () { if (!document.hidden) nudge(); });
  var photo = document.querySelector(".photo"), more = document.querySelector(".more"), calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function shade() {
    var h = innerHeight, r = photo.getBoundingClientRect();
    dim.style.opacity = .2 + Math.min(1, scrollY / (h * .8)) * .5;
    more.style.opacity = Math.max(0, 1 - scrollY / (h * .25));
    // Photo starts invisible and is fully there once it reaches the middle of the screen.
    var p = Math.max(0, Math.min(1, (h - r.top - r.height * .15) / (h * .5 + r.height * .35)));
    photo.style.opacity = calm ? 1 : p * p * (3 - 2 * p);
  }
  addEventListener("scroll", shade, { passive: true }); addEventListener("resize", shade); shade();
})();
