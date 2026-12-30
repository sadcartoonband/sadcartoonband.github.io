// Puts the words and links from content.js onto the page.
(function () {
  var S = window.SITE;
  function el(tag, text, cls) { var e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; }
  function link(text, url) { var a = el("a", text); a.href = url; a.target = "_blank"; a.rel = "noopener"; return a; }

  S.links.forEach(function (i) {
    var li = el("li"), a = link("", i.url), img = el("img");
    a.setAttribute("aria-label", i.name); a.title = i.name;
    img.src = "icons/" + i.icon + ".svg"; img.alt = ""; img.width = img.height = 24;
    a.append(img); li.append(a); document.getElementById("links").append(li);
  });

  // Countdown
  var c = S.countdown, box = document.getElementById("countdown"), end = c && c.date ? Date.parse(c.date) : NaN;
  if (!isNaN(end)) {
    var pre = null;
    if (S.presave && S.presave.url && end > Date.now()) {
      pre = link(S.presave.text, S.presave.url); pre.id = "presave"; box.after(pre);
    }
    var parts = ["d", "h", "m", "s"].map(function (u) {
      var s = el("span"), n = el("b"); s.append(n, u); box.append(s); return n;
    });
    var tick = function () {
      var t = Math.ceil((end - Date.now()) / 1000);
      if (t <= 0) { clearInterval(timer); if (pre) pre.remove(); box.removeAttribute("role"); box.removeAttribute("aria-label"); box.replaceChildren(link(c.after, c.afterUrl)); return; }
      [Math.floor(t / 86400), Math.floor(t / 3600) % 24, Math.floor(t / 60) % 60, t % 60].forEach(function (v, i) {
        parts[i].textContent = String(v).padStart(2, "0");
      });
    };
    var timer = setInterval(tick, 1000);
    box.hidden = false; tick();
  }

  // Add ?shows to the address to preview the Shows section with dummy rows.
  var shows = S.shows;
  if (!shows.length && /[?&]shows/.test(location.search)) {
    shows = [1, 2].map(function () { return { date: "[DATE]", city: "[CITY]", venue: "[VENUE]", tickets: "#shows" }; });
  }
  if (shows.length) {
    document.getElementById("shows").hidden = false;
    shows.forEach(function (s) {
      var li = el("li");
      li.append(el("span", s.date), el("span", s.city + ", " + s.venue));
      if (s.tickets) li.append(link("Tickets", s.tickets));
      document.getElementById("show-list").append(li);
    });
  }

  document.getElementById("signup-text").textContent = S.signupText;
  var b = document.getElementById("booking");
  b.textContent = S.bookingEmail; b.href = "mailto:" + S.bookingEmail;

  // Email signup. Addresses go straight to Kit; nothing is stored here.
  var form = document.querySelector("form"), note = document.getElementById("form-note"), join = form.querySelector("button");
  if (S.kitFormId) { form.method = "post"; form.action = "https://app.kit.com/forms/" + S.kitFormId + "/subscriptions"; }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!S.kitFormId) { note.textContent = "Signup isn't connected yet"; return; }
    join.disabled = true; note.textContent = "";
    fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        // Kit sometimes wants an extra check; if so, finish on Kit's own page.
        if (d.status !== "success") { form.submit(); return; }
        form.reset(); note.textContent = S.signupThanks;
      })
      .catch(function () { note.textContent = "That didn't work. Please try again."; })
      .then(function () { join.disabled = false; });
  });
})();
