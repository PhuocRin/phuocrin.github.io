/* Giao diện Tết Dương lịch: tự bật từ TU tới hết DEN theo giờ Việt Nam (nối liền sau Noel, trước Tết Nguyên Đán).
   Cùng cách bật với js/noel.js. Xem thử: ?giaodien=duong (thêm &kieu=a|b để xem từng hướng, &ngay=2026-12-31 để giả như hôm đó).
   Tắt gấp: đổi TAT thành true. */
(function () {
  var TAT = false;
  var TU = "2026-12-28", DEN = "2027-01-03", KIEU = "a";
  var P = location.search, G = (/[?&]giaodien=([a-z]+)/.exec(P) || [])[1];
  var THAT = new Date(Date.now() + 252e5).toISOString().slice(0, 10); /* hôm nay theo giờ VN (UTC+7) */
  var NGAY = (/[?&]ngay=(\d{4}-\d\d-\d\d)/.exec(P) || [])[1] || THAT;
  var on = G ? G === "duong" : !TAT && NGAY >= TU && NGAY <= DEN;
  if (!on) return;
  var kieu = (/[?&]kieu=([ab])/.exec(P) || [])[1] || KIEU;
  var root = document.documentElement;
  root.classList.add("nam-moi", "nm-" + kieu);
  var SHIFT = Date.parse(NGAY + "T00:00:00Z") - Date.parse(THAT + "T00:00:00Z"); /* giả lập ngày khi xem thử */
  function now() { return Date.now() + SHIFT; }

  /* Năm mới sắp tới (tháng 12) hoặc vừa sang (tháng 1) */
  var Y = +NGAY.slice(0, 4) + (NGAY.slice(5, 7) === "12" ? 1 : 0);
  var GIAO = Date.UTC(Y, 0, 1) - 252e5; /* 00:00 ngày 1/1 giờ VN */
  function pad(n) { return ("0" + n).slice(-2); }
  function loi() {
    var ms = GIAO - now();
    if (ms <= 0) return "Chúc mừng năm mới";
    var ngay = Math.ceil(ms / 864e5);
    if (ngay > 1) return "Còn " + ngay + " ngày nữa là sang";
    var s = Math.floor(ms / 1000);
    return "Còn " + pad(Math.floor(s / 3600)) + ":" + pad(Math.floor(s / 60) % 60) + ":" + pad(s % 60) + " nữa là sang";
  }
  function bar() {
    var m = document.querySelectorAll('meta[name="theme-color"]'), c = kieu === "a" ? ["#060816", "#eef0f8"] : ["#0e0b07", "#f7f2e8"];
    for (var i = 0; i < m.length; i++) m[i].setAttribute("content", /dark/.test(m[i].getAttribute("media") || "") ? c[0] : c[1]);
  }
  /* Sao kim tuyến treo hai bên iPhone đầu trang chủ */
  function sao(id, c0, c1, len) {
    return '<svg viewBox="0 0 40 ' + (len + 40) + '" aria-hidden="true"><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c0 + '"/><stop offset="1" stop-color="' + c1 + '"/></linearGradient></defs>'
      + '<path d="M20 0v' + (len + 4) + '" stroke="' + c1 + '" stroke-width="1" opacity=".7"/>'
      + '<path transform="translate(20 ' + (len + 20) + ')" d="M0-18 5.3-7.3 17.1-5.6 8.6 2.7 10.6 14.5 0 8.9-10.6 14.5-8.6 2.7-17.1-5.6-5.3-7.3Z" fill="url(#' + id + ')" stroke="#fff" stroke-opacity=".7" stroke-width="1"/>'
      + '<path transform="translate(20 ' + (len + 20) + ')" d="M0-18 5.3-7.3 0-2Z" fill="#fff" opacity=".45"/></svg>';
  }
  /* Dây kim tuyến treo sao và quả châu ở góc đầu trang (mọi trang) */
  var MAU = kieu === "a" ? { v: ["#fff1b0", "#d39a00"], b: ["#ffffff", "#8e9ac4"], c: ["#7f93ff", "#1d2b8f"], d: "#d39a00" }
                         : { v: ["#fff1c8", "#c99a3a"], b: ["#fffaf0", "#cbb48a"], c: ["#ffd9c8", "#c47a5a"], d: "#c99a3a" };
  function day(id) {
    var g = '<defs><linearGradient id="' + id + 'v" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + MAU.v[0] + '"/><stop offset="1" stop-color="' + MAU.v[1] + '"/></linearGradient>'
      + '<linearGradient id="' + id + 'b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + MAU.b[0] + '"/><stop offset="1" stop-color="' + MAU.b[1] + '"/></linearGradient>'
      + '<radialGradient id="' + id + 'c" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="' + MAU.c[0] + '"/><stop offset="1" stop-color="' + MAU.c[1] + '"/></radialGradient></defs>';
    var STAR = "M0-11 3.2-4.4 10.5-3.4 5.2 1.7 6.5 8.9 0 5.5-6.5 8.9-5.2 1.7-10.5-3.4-3.2-4.4Z";
    function star(x, y, k, f) { return '<path transform="translate(' + x + ' ' + y + ') scale(' + k + ')" d="' + STAR + '" fill="url(#' + id + f + ')" stroke="#fff" stroke-opacity=".75" stroke-width=".9"/>'; }
    function ball(x, y, r) { return '<rect x="' + (x - 3) + '" y="' + (y - r - 4) + '" width="6" height="5" rx="1" fill="url(#' + id + 'v)"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#' + id + 'c)"/>'
      + '<ellipse cx="' + (x - r * .35) + '" cy="' + (y - r * .35) + '" rx="' + r * .28 + '" ry="' + r * .18 + '" fill="#fff" opacity=".75" transform="rotate(-35 ' + (x - r * .35) + ' ' + (y - r * .35) + ')"/>'; }
    var H = [[312, 34, 26, "s", "v", 1.3], [268, 54, 50, "b", 0, 11], [224, 62, 22, "s", "b", 1.05], [180, 56, 64, "s", "v", 1.5], [136, 44, 30, "b", 0, 9], [92, 44, 56, "s", "b", 1.15], [48, 58, 24, "s", "v", .95], [12, 80, 44, "b", 0, 8]];
    var o = '<svg viewBox="0 0 340 220" aria-hidden="true">' + g
      + '<path d="M346 6C290 70 214 74 160 46S56 30-6 96" fill="none" stroke="' + MAU.d + '" stroke-width="2" stroke-linecap="round" opacity=".9"/>'
      + '<path d="M346 6C290 70 214 74 160 46S56 30-6 96" fill="none" stroke="#fff" stroke-width="1" stroke-dasharray="1 9" stroke-linecap="round" opacity=".9"/>';
    H.forEach(function (h) {
      var x = h[0], y = h[1], L = h[2], ey = y + L;
      o += '<path d="M' + x + ' ' + y + 'V' + (ey - (h[3] === "b" ? h[5] + 4 : 9)) + '" stroke="' + MAU.d + '" stroke-width=".9" opacity=".75"/>';
      o += h[3] === "s" ? star(x, ey, h[5], h[4]) : ball(x, ey, h[5]);
    });
    return o + '</svg>';
  }
  var calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  function decor() {
    bar();
    var gw = document.createElement("div"); gw.className = "nm-gocs"; gw.setAttribute("aria-hidden", "true");
    gw.innerHTML = '<div class="nm-goc nm-goc-r">' + day("nmR") + '</div><div class="nm-goc nm-goc-l">' + day("nmL") + '</div>';
    document.body.insertBefore(gw, document.body.firstChild);
    var hero = document.querySelector(".hero"), st = hero && hero.querySelector(".stage");
    if (hero && st) {
      /* Bảng chào năm mới ở khoảng trống đầu trang chủ */
      var bn = document.createElement("div"); bn.className = "nm-bang"; bn.setAttribute("aria-hidden", "true");
      bn.innerHTML = '<span class="nm-bd">' + sao("nmB1", MAU.v[0], MAU.v[1], 26) + '</span><span class="nm-bt"><small></small><b>' + Y + '</b></span><span class="nm-bd nm-bd-r">' + sao("nmB2", MAU.b[0], MAU.b[1], 40) + '</span>';
      var sm = bn.querySelector("small");
      (function tick() { sm.textContent = loi(); if (GIAO - now() > 0 && GIAO - now() < 864e5) setTimeout(tick, 1000 - now() % 1000); })();
      hero.insertBefore(bn, hero.firstChild);
      var vang = ["#fff1b0", "#d39a00"], bac = kieu === "a" ? ["#ffffff", "#8e9ac4"] : ["#fff6dc", "#c99a3a"];
      [["l1", vang, 18], ["l2", bac, 58], ["r1", bac, 6], ["r2", vang, 44]].forEach(function (x) {
        var e = document.createElement("div"); e.className = "nm-sao nm-sao-" + x[0]; e.innerHTML = sao("nmS" + x[0], x[1][0], x[1][1], x[2]); st.appendChild(e);
      });
      if (kieu === "a" && !calm) {
        var sky = document.createElement("canvas"); sky.className = "nm-sky"; sky.setAttribute("aria-hidden", "true");
        hero.insertBefore(sky, hero.firstChild);
        fireworks(sky, hero, [st, bn]);
      }
    }
    if (kieu === "b" && !calm) sparkles();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", decor); else decor();

  function dark() {
    var th = root.getAttribute("data-theme");
    return th ? th === "dark" : !!(window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches);
  }

  /* Hướng A: pháo hoa thưa quanh iPhone đầu trang (máy tính thêm quanh bảng chào), nằm sau nội dung.
     Chỉ chạy khi đầu trang đang hiện, tab đang mở, không mở trình xem hình nền. */
  function fireworks(cv, hero, zones) {
    var ctx = cv.getContext("2d"); if (!ctx) return;
    var W = 0, H = 0, R = 1, parts = [], next = 500, seen = true, last = 0, raf = 0;
    var COL = [["#ffd76a", "#fff4c8"], ["#c9d4ff", "#ffffff"], ["#ffb347", "#ffe6b0"], ["#b8a4ff", "#efe8ff"]];
    var COL_S = [["#d39a00", "#2f3fb8"], ["#2f3fb8", "#d39a00"], ["#e07a00", "#6a4bd8"], ["#6a4bd8", "#d39a00"]];
    function size() {
      R = Math.min(window.devicePixelRatio || 1, 2); W = cv.offsetWidth; H = cv.offsetHeight;
      cv.width = Math.round(W * R); cv.height = Math.round(H * R); ctx.setTransform(R, 0, 0, R, 0, 0);
    }
    function burst() {
      var cr = cv.getBoundingClientRect(), wide = innerWidth >= 880;
      var z = wide && Math.random() < .4 ? zones[1] : zones[0], sr = z.getBoundingClientRect();
      var x0 = sr.left - cr.left - (wide ? 60 : 0), x1 = sr.right - cr.left + (wide ? 40 : 0);
      var y0 = sr.top - cr.top + (wide ? -30 : 20), y1 = sr.top - cr.top + (z === zones[1] ? sr.height + 30 : sr.height * .5);
      var x = x0 + Math.random() * (x1 - x0), y = y0 + Math.random() * (y1 - y0);
      var L = dark() ? COL : COL_S, c = L[Math.random() * L.length | 0], n = 30 + (Math.random() * 12 | 0), sp = 65 + Math.random() * 45;
      for (var i = 0; i < n; i++) {
        var a = i / n * 6.283 + Math.random() * .15, v = sp * (.75 + Math.random() * .3);
        parts.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0, max: 1.3 + Math.random() * .5, c: Math.random() < .3 ? c[1] : c[0], r: (dark() ? 1.3 : 1.7) + Math.random() }); }
    }
    function frame(t) {
      raf = 0;
      if (!seen || document.hidden || root.style.overflow === "hidden") { last = 0; return; }
      raf = requestAnimationFrame(frame);
      var dt = last ? Math.min((t - last) / 1000, .05) : .016; last = t;
      next -= dt * 1000; if (next <= 0) { burst(); next = 1100 + Math.random() * 1200; }
      ctx.clearRect(0, 0, W, H);
      var dk = dark(); ctx.globalCompositeOperation = dk ? "lighter" : "source-over";
      for (var i = parts.length - 1; i >= 0; i--) {
        var p = parts[i]; p.life += dt;
        if (p.life > p.max) { parts.splice(i, 1); continue; }
        var k = Math.pow(.18, dt); p.vx *= k; p.vy = p.vy * k + 40 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
        var f = 1 - p.life / p.max;
        ctx.globalAlpha = f * (dk ? .95 : .8); ctx.fillStyle = p.c;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (.6 + f * .6), 0, 6.283); ctx.fill();
        ctx.globalAlpha = f * .16; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 3.2, 0, 6.283); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    function go() { if (!raf && seen && !document.hidden) raf = requestAnimationFrame(frame); }
    size(); addEventListener("resize", size);
    if (window.IntersectionObserver) new IntersectionObserver(function (e) { seen = e[0].isIntersecting; go(); }).observe(hero);
    document.addEventListener("visibilitychange", go);
    setInterval(go, 1000);
    go();
  }

  /* Hướng B: vài ngôi sao kim tuyến đứng yên, nhấp nháy chậm, nằm sau nội dung (mọi trang). */
  function sparkles() {
    var cv = document.createElement("canvas"); cv.className = "nm-lap"; cv.setAttribute("aria-hidden", "true");
    document.body.appendChild(cv);
    var ctx = cv.getContext("2d"); if (!ctx) return;
    var W = 0, H = 0, R = 1, st = [], run = true, last = 0;
    function make() { return { x: Math.random(), y: Math.random(), s: 4 + Math.random() * 7, p: Math.random() * 6.28, v: .5 + Math.random() * .9 }; }
    function size() {
      R = Math.min(window.devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
      cv.width = Math.round(W * R); cv.height = Math.round(H * R);
      var n = Math.min(18, Math.max(8, Math.round(W * H / 50000)));
      while (st.length < n) st.push(make()); st.length = n;
    }
    function star(x, y, s) {
      ctx.beginPath(); ctx.moveTo(x, y - s); ctx.quadraticCurveTo(x, y, x + s, y); ctx.quadraticCurveTo(x, y, x, y + s);
      ctx.quadraticCurveTo(x, y, x - s, y); ctx.quadraticCurveTo(x, y, x, y - s); ctx.fill();
    }
    function frame(t) {
      if (!run) return;
      requestAnimationFrame(frame);
      if (t - last < 48) return; last = t; /* nhấp nháy chậm nên chỉ vẽ ~20 khung/giây cho nhẹ máy */
      ctx.setTransform(R, 0, 0, R, 0, 0); ctx.clearRect(0, 0, W, H);
      if (root.style.overflow === "hidden") return;
      ctx.fillStyle = dark() ? "#f3d68a" : "#c9952a";
      for (var i = 0; i < st.length; i++) {
        var a = st[i], k = .5 + .5 * Math.sin(t / 1000 * a.v + a.p);
        ctx.globalAlpha = .15 + k * .7; star(a.x * W, a.y * H, a.s * (.55 + k * .45));
      }
      ctx.globalAlpha = 1;
    }
    size(); addEventListener("resize", size);
    document.addEventListener("visibilitychange", function () { run = !document.hidden; if (run) requestAnimationFrame(frame); });
    requestAnimationFrame(frame);
  }
})();
