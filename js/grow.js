/* "How your child grows": a boy and a girl at eight ages, from birth to 15 years, beside a height meter.
   One still picture per age, assets/grow/boy-1.webp to boy-8.webp and girl-1 to girl-8. src/stills.py makes them
   from cut-out pictures. One picture fades into the next and only the meter moves. */
(function () {
  "use strict";
  var box = document.querySelector("[data-grow]"); if (!box) return;
  var T = JSON.parse(document.getElementById("g").textContent), cv = box.querySelector("canvas"), ctx = cv.getContext("2d");
  var dial = box.querySelector("input"), cap = box.querySelector(".cap"), marks = [].slice.call(box.querySelectorAll(".ages > *")), sexes = [].slice.call(box.querySelectorAll("[data-sex]"));
  var hero = box.dataset.grow === "hero", calm = matchMedia("(prefers-reduced-motion:reduce)"), rtl = document.documentElement.dir === "rtl", thrift = navigator.connection && navigator.connection.saveData;
  var VIEW = [.76, .86, .76, .94, 1.03, 1.27, 1.46, 1.93]; // metres from top to bottom of the picture at each age, the same numbers as in src/stills.py
  var FW = 640, FH = 860, GROUND = .085, FADE = .7, SLIDE = 1;
  var sex = "b", cur = 0, goal = 0, from = 0, clock = 1, now = -1, raf = 0, last = 0, play = 0, seen = false;
  var lerp = function (L, i) { var k = Math.min(L.length - 2, Math.floor(i)), t = i - k; return L[k] * (1 - t) + L[k + 1] * t; };
  var ease = function (t) { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
  var view = function (i) { return Math.exp(lerp(VIEW.map(Math.log), i)); };
  function tall(i) { return lerp(T.h.map(function (x) { return x[sex === "g" ? 0 : 1]; }), i); }

  /* pictures: the one on show first, then the other ages, then the other child */
  var pics = {};
  function pic(n, first) {
    var p = pics[n]; if (p) return p; p = pics[n] = new Image(); p.decoding = "async"; if (!first && "fetchPriority" in p) p.fetchPriority = "low"; p.w = 0;
    p.onload = function () { p.ok = true; wake(); }; p.src = "/assets/grow/" + n + ".webp"; return p;
  }
  function key(s, i) { return (s === "g" ? "girl-" : "boy-") + (i + 1); }
  function load(s) { pic(key(s, goal), 1); for (var i = 0; i < 8; i++) pic(key(s, i)); }

  var mix = document.createElement("canvas"), mx = mix.getContext("2d");
  function meter(w, h, V, cm, d) {
    var g = h * (1 - GROUND), px = h / V / 100, bw = Math.max(46 * d, Math.min(66 * d, h * .10)), hy = g - cm * px, ty = Math.max(4 * d, hy - 35 * d), fw = h * FW / FH, x = Math.min(w - bw - 4 * d, w / 2 + fw * .47), top = 0, c, y, L;
    if (rtl) x = w - x - bw;
    ctx.fillStyle = "rgba(231,239,241,.13)"; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, -20, bw, g + 20, 6 * d); else ctx.rect(x, 0, bw, g); ctx.fill();
    ctx.textBaseline = "middle"; ctx.textAlign = rtl ? "right" : "left"; ctx.font = "400 " + Math.round(12.5 * d) + "px Readex,Arial,sans-serif";
    var fine = px > 2.4 * d, big = px * 10 > 21 * d ? 10 : 20;
    for (c = 0; c * px < g + 10; c++) {
      if (!fine && c % 5) continue; y = g - c * px; L = c % 10 === 0 ? .42 : c % 5 === 0 ? .30 : .17;
      ctx.fillStyle = c % 10 === 0 ? "#E7EFF1" : "rgba(231,239,241,.55)"; ctx.fillRect(rtl ? x + bw - bw * L : x, y - d * .6, bw * L, d * 1.2);
      if (c % big === 0 && c && (y < ty - 9 * d || y > Math.max(hy, ty + 30 * d) + 9 * d)) ctx.fillText(c, rtl ? x + bw * .50 : x + bw * .50, y);
    }
    return { x: x, bw: bw, y: g - cm * px, g: g };
  }
  function mark(w, m, cm, d) { // the gold line at the child's height
    var a = rtl ? m.x + m.bw : m.x, b = w / 2, gold = "#EFB02E"; ctx.strokeStyle = gold; ctx.lineWidth = 2 * d; ctx.setLineDash([]); ctx.beginPath(); ctx.moveTo(rtl ? m.x : m.x + m.bw, m.y); ctx.lineTo(a, m.y); ctx.stroke();
    ctx.setLineDash([3 * d, 5 * d]); ctx.lineWidth = 1.5 * d; ctx.beginPath(); ctx.moveTo(a, m.y); ctx.lineTo(b, m.y); ctx.stroke(); ctx.setLineDash([]);
  }
  function tag(w, m, cm, d, lying) {
    var t = cm + " " + T.cm, s = lying > .02 ? T.lying : ""; ctx.font = "500 " + Math.round(17 * d) + "px Messiri,Readex,sans-serif"; var tw = ctx.measureText(t).width + 20 * d, th = 30 * d, x = rtl ? m.x + m.bw - 2 * d : m.x + m.bw - tw + 2 * d;
    x = Math.max(4 * d, Math.min(w - tw - 4 * d, x)); var y = Math.max(4 * d, m.y - th - 5 * d);
    ctx.fillStyle = "#EFB02E"; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, tw, th, th / 2); else ctx.rect(x, y, tw, th); ctx.fill(); ctx.fillStyle = "#12303F"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(t, x + tw / 2, y + th / 2 + d);
    if (s) { ctx.globalAlpha = Math.min(1, lying); ctx.font = "400 " + Math.round(13 * d) + "px Readex,Arial,sans-serif"; ctx.fillStyle = "#E7EFF1"; ctx.textAlign = rtl ? "left" : "right"; var nar = w < 560 * d; ctx.fillText(s, rtl ? x + tw + 8 * d : x - 8 * d, nar || m.y < y + th ? Math.max(m.y, y + th) + 16 * d : y + th / 2); ctx.globalAlpha = 1; }
  }
  function draw() {
    var d = Math.min(devicePixelRatio || 1, 2), w = Math.round(cv.clientWidth * d), h = Math.round(cv.clientHeight * d); if (!w || !h) return;
    var fh = Math.round(Math.min(h, w * .98 * FH / FW)), fw = fh * FW / FH, any = false, n;
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } if (mix.width !== w || mix.height !== fh) { mix.width = w; mix.height = fh; }
    mx.clearRect(0, 0, w, fh); mx.globalCompositeOperation = "lighter"; mx.imageSmoothingQuality = "high";
    for (n in pics) if (pics[n].w > 0) { any = true; mx.globalAlpha = ease(pics[n].w); mx.drawImage(pics[n], w / 2 - fw / 2, 0, fw, fh); }
    if (!any) return; // the plain picture stays until the first one is here
    var cm = tall(cur); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, w, h); ctx.translate(0, h - fh);
    var m = meter(w, fh, view(cur), cm, d); mark(w, m, cm, d); ctx.drawImage(mix, 0, 0); tag(w, m, Math.round(cm), d, 1 - Math.max(0, Math.min(1, (cur - 2.2) * 4)));
    cv.classList.add("on");
  }
  function tick(t) {
    raf = 0; var d = Math.min(.05, (t - last) / 1000 || .016), busy = false, show = pic(key(sex, goal), 1), rest = 0, n; last = t;
    if (play) { play -= d; busy = true; if (play <= 0) { play = 0; if (goal < 5) { go(goal + 1, true); if (dial) dial.value = goal; play = goal < 5 ? 2.1 : 0; } } }
    if (clock < 1) { clock = calm.matches ? 1 : Math.min(1, clock + d / SLIDE); cur = from + (goal - from) * ease(clock); busy = busy || clock < 1; }
    if (show.ok && show.w < 1) { // the new picture comes in while whatever is on show gives way
      for (n in pics) if (pics[n] !== show) rest += pics[n].w;
      show.w = calm.matches || !rest ? 1 : Math.min(1, show.w + d / FADE);
      for (n in pics) if (pics[n] !== show && pics[n].w) pics[n].w = show.w < 1 ? pics[n].w * (1 - show.w) / rest : 0;
      busy = busy || show.w < 1;
    }
    draw(); name(goal); if (seen && busy) raf = requestAnimationFrame(tick);
  }
  function wake() { if (seen && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }
  function go(i, self) { if (!self) play = 0; if (i !== goal) { from = cur; goal = i; clock = 0; } wake(); }
  function name(i) {
    if (i === now) return; now = i;
    marks.forEach(function (m, j) { m.removeAttribute("aria-current"); if (j === i) m.setAttribute("aria-current", "true"); });
    if (cap) { cap.innerHTML = ""; var b = document.createElement("b"); b.textContent = T.ages[i][0] + ". "; cap.append(b, T.ages[i][1]); }
    if (dial) dial.setAttribute("aria-valuetext", T.ages[i][0] + ". " + T.ages[i][1]);
  }

  /* boy or girl */
  function press() { sexes.forEach(function (x) { x.setAttribute("aria-pressed", x.dataset.sex === sex); }); }
  sexes.forEach(function (b) { b.addEventListener("click", function () { sex = b.dataset.sex; press(); load(sex); wake(); try { sessionStorage.setItem("grow-sex", sex); } catch (e) {} }); });
  try { if (sessionStorage.getItem("grow-sex") === "g") { sex = "g"; press(); } } catch (e) {}

  new IntersectionObserver(function (e) { seen = e[0].isIntersecting; wake(); }).observe(cv);
  new ResizeObserver(wake).observe(cv);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(wake);

  if (hero) {
    box.querySelector(".dial").hidden = false;
    dial.addEventListener("input", function () { go(Math.round(dial.value)); });
    dial.addEventListener("change", function () { dial.value = goal; });
    dial.addEventListener("keydown", function (e) {
      var d = { ArrowUp: 1, ArrowDown: -1, ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 }[e.key];
      if (!d) return; e.preventDefault(); dial.value = Math.max(0, Math.min(7, goal + d)); go(+dial.value);
    });
    marks.forEach(function (m, i) { m.addEventListener("click", function () { dial.value = i; go(i); }); });
    // goes through the ages once by itself and stops at 5 years
    if (!calm.matches && !thrift) play = 2.4; else cur = goal = 5;
    dial.value = goal; name(goal);
  } else {
    var list = [].slice.call(document.querySelectorAll(".age"));
    var place = function () { // which age is beside the figure
      var small = innerWidth <= 900, line = small ? box.offsetHeight + (innerHeight - box.offsetHeight) * .45 : innerHeight * .5, s = 0;
      for (var i = 0; i < list.length; i++) { if (list[i].getBoundingClientRect().top > line) break; s = i; }
      go(s);
    };
    addEventListener("scroll", place, { passive: true }); addEventListener("resize", place); place(); cur = goal; clock = 1;
  }
  load(sex);
})();
