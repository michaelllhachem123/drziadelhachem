/* "How your child grows": a boy and a girl who grow from 2 months to 15 years beside a height meter.
   The pictures in assets/grow are drawn from one 3D child, 8 steps between every two ages, so the change
   is a real growth and not a cut. The meter is drawn here, to the same scale as the child.
   b00 to b48 = boy, g00 to g48 = girl; b32_30 = the 5-year-old turned by 30 degrees. */
(function () {
  "use strict";
  var box = document.querySelector("[data-grow]"); if (!box) return;
  var T = JSON.parse(document.getElementById("g").textContent), cv = box.querySelector("canvas"), img = box.querySelector("img"), ctx = cv.getContext("2d");
  var dial = box.querySelector("input"), cap = box.querySelector(".cap"), marks = [].slice.call(box.querySelectorAll(".ages > *")), sexes = [].slice.call(box.querySelectorAll("[data-sex]"));
  var hero = box.dataset.grow === "hero", calm = matchMedia("(prefers-reduced-motion:reduce)"), rtl = document.documentElement.dir === "rtl", phone = matchMedia("(max-width:900px)").matches;
  var thrift = navigator.connection && navigator.connection.saveData;
  var VIEW = [.76, .76, .94, 1.03, 1.27, 1.46, 1.93]; // metres from top to bottom of the picture at each age
  var FW = 640, FH = 860, GROUND = .085, STEP = 8, LAST = 48;
  var sex = "b", cur = hero && calm.matches ? 4 : 0, goal = cur, now = -1, raf = 0, last = 0, plan = null, seen = false, turn = 0, spin = 0, held = false;
  var lerp = function (L, i) { var k = Math.min(L.length - 2, Math.floor(i)), t = i - k; return L[k] * (1 - t) + L[k + 1] * t; };
  var view = function (i) { return Math.exp(lerp(VIEW.map(Math.log), i)); };
  var two = function (n) { return (n < 10 ? "0" : "") + n; };

  var HALF = 16; // up to one year the body changes most, so there is a picture at every half step too (b03h = 3.5)
  var nom = function (n) { return two(Math.floor(n)) + (n % 1 ? "h" : ""); };

  /* pictures: the seven ages first, the steps between them when the page is idle */
  var pics = {};
  function pic(n, urgent) {
    var p = pics[n]; if (p) return p.ok ? p : null;
    p = pics[n] = new Image(); p.decoding = "async"; if (!urgent && "fetchPriority" in p) p.fetchPriority = "low";
    p.onload = function () { p.ok = true; wake(); }; p.onerror = function () { p.bad = true; }; p.src = "/assets/grow/" + n + ".webp"; return null;
  }
  var idle = function (f) { return "requestIdleCallback" in window ? requestIdleCallback(f, { timeout: 1500 }) : setTimeout(f, 200); };
  function load(s) {
    for (var k = 0; k <= LAST; k += STEP) pic(s + two(k), k === Math.round(cur) * STEP);
    if (calm.matches || thrift) return;
    var q = []; [4, 2, 1].forEach(function (st) { for (var k = st; k < LAST; k += st) if (q.indexOf(k) < 0 && k % STEP) q.push(k); }); for (var j = .5; j < HALF; j++) q.push(j);
    (function more() { q.splice(0, 6).forEach(function (k) { pic(s + nom(k)); }); if (q.length) idle(more); })();
  }
  function near(f) { for (var d = 0; d <= LAST; d++) { for (var m = -1; m < 2; m += 2) { var k = f + d * m; if (k >= 0 && k <= LAST) { var p = pics[sex + two(k)]; if (p && p.ok) return [p, k]; } } } return null; }

  var mix = document.createElement("canvas"), mx = mix.getContext("2d");
  var HT = {}; // both pictures are drawn at the height of the moment, so their edges meet while one gives way to the next
  function tall(i) { var L = HT[sex] || (HT[sex] = T.h.map(function (x) { return x[sex === "g" ? 0 : 1]; })); return lerp(L, i); }
  function put(p, k, alpha, V, h, w) { // a picture at the scale of the moment, feet always on the same line
    var s = view(k / STEP) / V * tall(cur) / tall(k / STEP), H = h * s, W = H * FW / FH, y0 = h * (1 - GROUND); mx.globalAlpha = alpha; mx.drawImage(p, w / 2 - W / 2, y0 - H * (1 - GROUND), W, H);
  }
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
    var d = Math.min(devicePixelRatio || 1, 2), w = Math.round(cv.clientWidth * d), h = Math.round(cv.clientHeight * d); if (!w || !h) return false;
    var fh = Math.min(h, w * .98 * FH / FW); if (cv.width !== w || cv.height !== h) { cv.width = mix.width = w; cv.height = h; } if (mix.height !== Math.round(fh)) mix.height = Math.round(fh);
    var V = view(cur), f = cur * STEP, half = f < HALF - 1e-6 && (pics[sex + nom(Math.floor(f + 1e-6) + .5)] || {}).ok ? .5 : 1, a = Math.floor(f / half + 1e-6) * half, t = Math.max(0, Math.min(1, ((f - a) / half - .5) / .5 + .5)), k = Math.round(cur), A, B;
    mx.setTransform(1, 0, 0, 1, 0, 0); mx.clearRect(0, 0, w, fh); mx.globalCompositeOperation = "lighter"; mx.imageSmoothingQuality = "high";
    if (Math.abs(turn) > .5 && Math.abs(cur - k) < .02) { // turned by hand
      var lim = k ? 60 : 30, u = Math.max(-lim, Math.min(lim, turn)) / 30, lo = Math.floor(u), q = u - lo, nm = function (n) { n = Math.max(-2, Math.min(2, n)); return sex + two(k * STEP) + (n ? "_" + n * 30 : ""); };
      A = pic(nm(lo), 1); B = pic(nm(lo + 1), 1); if (A && B) { put(A, k * STEP, 1 - q, V, fh, w); put(B, k * STEP, q, V, fh, w); }
    }
    if (!A || !B || !(Math.abs(turn) > .5)) {
      mx.clearRect(0, 0, w, fh); A = pics[sex + nom(a)]; B = t > .001 ? pics[sex + nom(a + half)] : null; if (t > .999 && B) { A = B; a += half; t = 0; B = null; }
      if (A && A.ok && (!t || t <= .001 || (B && B.ok))) { put(A, a, B ? 1 - t : 1, V, fh, w); if (B) put(B, a + half, t, V, fh, w); }
      else { var n = near(Math.round(f)); if (!n) return false; put(n[0], n[1], 1, V, fh, w); }
    }
    mx.globalAlpha = 1; mx.globalCompositeOperation = "source-over";
    var cm = tall(cur), off = h - fh; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, w, h); ctx.translate(0, off);
    var m = meter(w, fh, V, cm, d); mark(w, m, cm, d); ctx.drawImage(mix, 0, 0); tag(w, m, Math.round(cm), d, 1 - Math.max(0, Math.min(1, (cur - 1.2) * 4)));
    if (!cv.classList.contains("on")) cv.classList.add("on"); return true;
  }
  function tick(t) {
    raf = 0; var d = Math.min(.05, (t - last) / 1000 || .016); last = t;
    if (plan && !calm.matches) { if (near(0)) plan.t += d; goal = cur = plan.f(plan.t); if (dial) dial.value = cur; if (plan.t >= plan.end) { plan = null; goal = cur = Math.round(cur); } }
    else if (calm.matches) cur = goal = Math.round(goal);
    else { var g = goal - cur, v = Math.max(-2.2, Math.min(2.2, g * 5)); cur = Math.abs(g) < .002 ? goal : cur + v * d; } // never faster than two ages a second, so the growth is seen
    if (!held && turn) { turn += (0 - turn) * (1 - Math.exp(-d * 3.2)); if (Math.abs(turn) < .5) turn = 0; }
    draw(); name(Math.round(cur)); if (seen && (plan || cur !== goal || (turn && !held))) raf = requestAnimationFrame(tick);
  }
  function wake() { if (seen && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }
  function go(s) { plan = null; if (Math.abs(s - goal) > .001) turn = 0; goal = s; wake(); }
  function name(i) {
    if (i === now) return; now = i;
    marks.forEach(function (m, j) { m.removeAttribute("aria-current"); if (j === i) m.setAttribute("aria-current", "true"); });
    if (cap) { cap.innerHTML = ""; var b = document.createElement("b"); b.textContent = T.ages[i][0] + ". "; cap.append(b, T.ages[i][1]); }
    if (dial) dial.setAttribute("aria-valuetext", T.ages[i][0] + ". " + T.ages[i][1]);
  }

  /* boy or girl */
  sexes.forEach(function (b) { b.addEventListener("click", function () { sex = b.dataset.sex; sexes.forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); load(sex); wake(); try { sessionStorage.setItem("grow-sex", sex); } catch (e) {} }); });
  try { if (sessionStorage.getItem("grow-sex") === "g") { sex = "g"; sexes.forEach(function (x) { x.setAttribute("aria-pressed", x.dataset.sex === "g"); }); } } catch (e) {}

  /* turning by hand, sideways only, so the page still scrolls */
  var x0 = 0, t0 = 0;
  cv.addEventListener("pointerdown", function (e) { held = true; plan = null; goal = Math.round(goal); if (Math.abs(cur - goal) < .02) cur = goal; if (dial) dial.value = goal; x0 = e.clientX; t0 = turn; cv.setPointerCapture(e.pointerId); [-30, 30, -60, 60].forEach(function (y) { pic(sex + two(goal * STEP) + "_" + y, 1); }); wake(); });
  cv.addEventListener("pointermove", function (e) { if (!held) return; turn = Math.max(-60, Math.min(60, t0 + (e.clientX - x0) * .45)); if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } });
  ["pointerup", "pointercancel"].forEach(function (n) { cv.addEventListener(n, function () { held = false; wake(); }); });

  new IntersectionObserver(function (e) { seen = e[0].isIntersecting; wake(); }).observe(cv);
  new ResizeObserver(wake).observe(cv);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(wake);

  if (hero) {
    box.querySelector(".dial").hidden = false; dial.value = cur; name(cur);
    dial.addEventListener("input", function () { go(+dial.value); });
    dial.addEventListener("change", function () { dial.value = Math.round(dial.value); go(+dial.value); });
    dial.addEventListener("keydown", function (e) {
      var d = { ArrowUp: 1, ArrowDown: -1, ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 }[e.key];
      if (!d) return; e.preventDefault(); dial.value = Math.max(0, Math.min(6, Math.round(+dial.value) + d)); go(+dial.value);
    });
    marks.forEach(function (m, i) { m.addEventListener("click", function () { dial.value = i; go(i); }); });
    // grows once by itself, resting a moment at every age, and stops at 5 years
    if (!calm.matches && !thrift) plan = { t: 0, end: 1.2 + 4 * 2, f: function (t) { t = Math.max(0, t - 1.2); var i = Math.floor(t / 2), f = Math.min(1, Math.max(0, (t / 2 - i - .35) / .65)); return Math.min(4, i + f * f * (3 - 2 * f)); } };
    else { cur = goal = 4; dial.value = 4; }
  } else {
    var list = [].slice.call(document.querySelectorAll(".age"));
    var place = function () { // which age is beside the figure, with a rest around the middle of each
      var small = innerWidth <= 900, line = small ? box.offsetHeight + (innerHeight - box.offsetHeight) * .45 : innerHeight * .5, s = 0;
      for (var i = 0; i < list.length; i++) { if (list[i].getBoundingClientRect().top > line) break; s = i; }
      go(s);
    };
    addEventListener("scroll", place, { passive: true }); addEventListener("resize", place); place(); cur = goal;
  }
  load(sex);
})();
