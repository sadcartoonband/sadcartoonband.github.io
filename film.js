// Background video: picks the phone or desktop cut (4K on sharp screens that can play it), darkens as you scroll,
// and stays a still image for people who have motion turned off.
(function () {
  var v = document.querySelector(".film video"), dim = document.querySelector(".dim"), btn = document.getElementById("pause");
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches || (navigator.connection && navigator.connection.saveData);
  var tall = matchMedia("(max-aspect-ratio: 4/5)");
  var plays4k = v.canPlayType('video/mp4; codecs="hvc1.1.6.L153.B0"') !== "";
  function load() {
    var f = "video/loop-" + (tall.matches ? "tall" : "wide");
    var big = !tall.matches && plays4k && Math.max(innerWidth, innerHeight * 1.6) * devicePixelRatio > 2000;
    v.poster = f + ".jpg";
    v.src = f + (big ? "-4k" : "") + ".mp4";
    if (!still) v.play().catch(function () {});
  }
  // If the 4K file won't play on this computer, use the regular one.
  v.addEventListener("error", function () { if (plays4k && /-4k/.test(v.currentSrc || v.src)) { plays4k = false; load(); } });
  v.preload = still ? "none" : "auto";
  load();
  tall.addEventListener("change", load);
  function label() { btn.className = v.paused ? "paused" : ""; btn.setAttribute("aria-label", v.paused ? "Play background video" : "Pause background video"); }
  v.addEventListener("play", label); v.addEventListener("pause", label); label();
  btn.addEventListener("click", function () { if (v.paused) { still = false; v.play(); } else { still = true; v.pause(); } });
  var photo = document.querySelector(".photo"), calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function shade() {
    var h = innerHeight, r = photo.getBoundingClientRect();
    dim.style.opacity = .2 + Math.min(1, scrollY / (h * .8)) * .5;
    // Photo starts invisible and is fully there once it reaches the middle of the screen.
    var p = Math.max(0, Math.min(1, (h - r.top - r.height * .15) / (h * .5 + r.height * .35)));
    photo.style.opacity = calm ? 1 : p * p * (3 - 2 * p);
  }
  addEventListener("scroll", shade, { passive: true }); addEventListener("resize", shade); shade();
})();
