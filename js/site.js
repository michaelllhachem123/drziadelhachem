/* Clinic status in Beirut time, language memory, sharing and the feedback form. */
(function () {
  "use strict";
  var root = document.documentElement, lang = root.lang, S = JSON.parse(document.getElementById("s").textContent);
  var $ = function (q, r) { return (r || document).querySelector(q); };
  var $$ = function (q, r) { return Array.prototype.slice.call((r || document).querySelectorAll(q)); };

  $$("[data-lang]").forEach(function (a) {
    a.addEventListener("click", function () { try { localStorage.setItem("drziad-lang", a.dataset.lang); } catch (e) {} });
  });

  /* Hours in minutes, 0 = Sunday. Change them here and in src/build.py together. */
  var HOURS = { 1: [900, 1200], 2: [600, 840], 3: [900, 1200], 4: [600, 840], 5: [900, 1200] };
  /* Lebanese public holidays that fall on the same date every year (month-day). */
  var HOLIDAYS = ["01-01", "01-06", "02-09", "03-25", "05-01", "05-25", "08-15", "11-01", "11-22", "12-25"];

  function clock(m) {
    var h = Math.floor(m / 60), mm = m % 60, h12 = (h + 11) % 12 + 1;
    if (lang === "fr") return h + "h" + (mm ? String(mm).padStart(2, "0") : "");
    var t = h12 + (mm ? ":" + String(mm).padStart(2, "0") : "");
    return lang === "ar" ? t + (h < 12 ? " صباحًا" : h < 15 ? " ظهرًا" : " مساءً") : t + (h < 12 ? " AM" : " PM");
  }
  function beirut(date) {
    var p = {};
    new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Beirut", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
      .formatToParts(date).forEach(function (x) { p[x.type] = x.value; });
    return { y: +p.year, m: +p.month, d: +p.day, mins: +p.hour * 60 + +p.minute };
  }
  function status(date) {
    var n = beirut(date);
    var at = function (i) {
      var u = new Date(Date.UTC(n.y, n.m - 1, n.d + i));
      return { day: u.getUTCDay(), off: HOLIDAYS.indexOf(u.toISOString().slice(5, 10)) >= 0 };
    };
    var t = at(0), h = HOURS[t.day];
    if (h && t.off) return { open: false, day: t.day, text: S.hol };
    if (h && n.mins >= h[0] && n.mins < h[1]) return { open: true, day: t.day, text: S.open.replace("{t}", clock(h[1])) };
    for (var i = 0; i < 14; i++) {
      var x = at(i), k = HOURS[x.day];
      if (!k || x.off || (i === 0 && n.mins >= k[1])) continue;
      var d = i === 0 ? S.today : i === 1 ? S.tomorrow : S.days[(x.day + 6) % 7];
      return { open: false, day: t.day, text: S.closed.replace("{d}", d).replace("{t}", clock(k[0])) };
    }
  }
  window.clinicStatus = status;
  function paint() {
    try {
      var s = status(new Date());
      $$(".now").forEach(function (e) { e.textContent = s.text; e.dataset.open = s.open ? "1" : "0"; });
      $$(".hrs li").forEach(function (e) { e.toggleAttribute("data-today", +e.dataset.day === s.day); });
    } catch (e) { /* the fixed text stays */ }
  }
  paint(); setInterval(paint, 60000);

  /* Small once-only movements start when they come into view. */
  var watch = $$("[data-view]");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("seen"); io.unobserve(e.target); } }); }, { threshold: .25 });
    watch.forEach(function (e) { io.observe(e); });
  } else watch.forEach(function (e) { e.classList.add("seen"); });

  $$("[data-copy]").forEach(function (b) {
    var label = b.textContent;
    b.addEventListener("click", function () {
      navigator.clipboard.writeText(b.dataset.copy).then(function () {
        b.textContent = S.copied; setTimeout(function () { b.textContent = label; }, 1800);
      });
    });
    if (!navigator.clipboard) b.hidden = true;
  });

  /* Clinic photos: they move by themselves, one at a time. A touch, the mouse, the keyboard or the pause button stops them. */
  $$("[data-car]").forEach(function (box) {
    var tr = $(".track", box), play = $("[data-play]", box), items = $$("li", tr), n = items.length, rtl = root.dir === "rtl" ? -1 : 1, calm = matchMedia("(prefers-reduced-motion:reduce)");
    var on = !calm.matches, hold = false, seen = false, rest = 0;
    items.forEach(function (li) { var c = li.cloneNode(true); c.setAttribute("aria-hidden", "true"); $("img", c).loading = "lazy"; $("img", c).alt = ""; tr.append(c); });
    var step = function () { return Math.abs(items[1].getBoundingClientRect().left - items[0].getBoundingClientRect().left); };
    var pos = function () { return Math.abs(tr.scrollLeft); };
    var jump = function (x) { tr.style.scrollBehavior = "auto"; tr.scrollLeft = x * rtl; tr.style.scrollBehavior = ""; };
    var move = function (k) { // the second set of photos makes the row endless
      var w = step(), i = Math.round(pos() / w); if (i >= n) { jump(pos() - n * w); i -= n; } if (i + k < 0) { jump(pos() + n * w); i += n; }
      tr.scrollTo({ left: (i + k) * w * rtl, behavior: calm.matches ? "auto" : "smooth" });
    };
    var paint = function () { play.setAttribute("aria-label", on ? play.dataset.stop : play.dataset.go); box.toggleAttribute("data-on", on); };
    $("[data-prev]", box).addEventListener("click", function () { rest = Date.now() + 6000; move(-1); });
    $("[data-next]", box).addEventListener("click", function () { rest = Date.now() + 6000; move(1); });
    play.addEventListener("click", function () { on = !on; rest = 0; paint(); if (on) move(1); });
    tr.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") hold = true; }); tr.addEventListener("pointerleave", function () { hold = false; });
    tr.addEventListener("focus", function () { if (tr.matches(":focus-visible")) hold = true; }); tr.addEventListener("blur", function () { hold = false; });
    ["touchstart", "touchmove", "touchend", "wheel"].forEach(function (x) { tr.addEventListener(x, function () { rest = Date.now() + 6000; }, { passive: true }); });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { seen = e[0].isIntersecting; }, { threshold: .3 }).observe(tr); else seen = true;
    setInterval(function () { if (on && seen && !hold && !document.hidden && Date.now() > rest) move(1); }, 2800); paint();
  });

  var form = $("#fb");
  if (!form) return;
  var done = $("#fbDone"), send = $("#fbSend");
  var rating = function () { var c = $("input[name=rating]:checked", form); return c ? +c.value : 0; };
  var stars = function () { var v = rating(); $$(".rate label", form).forEach(function (l, i) { l.classList.toggle("on", i < v); }); };
  stars();
  form.addEventListener("change", function () { stars(); if (rating()) $("#e1").hidden = true; });
  $("#msg").addEventListener("input", function () { $("#e2").hidden = true; });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var v = rating(), msg = $("#msg").value.trim(), name = $("#nm").value.trim();
    $("#e1").hidden = v > 0; $("#e2").hidden = !!msg;
    if (!v) return $("#r1").focus();
    if (!msg) return $("#msg").focus();
    var text = [S.head, S.rate + ": " + v + "/5", "", msg].concat(name ? ["", name] : []).join("\n");
    send.href = "https://wa.me/96170338272?text=" + encodeURIComponent(text);
    form.hidden = true; done.hidden = false; $("h2", done).focus();
    window.open(send.href, "_blank", "noopener");
  });
  $("#fbEdit").addEventListener("click", function () { done.hidden = true; form.hidden = false; $("#msg").focus(); });
})();
