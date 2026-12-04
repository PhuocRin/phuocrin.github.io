/* Giao diện Tết: tự bật từ TU (sau Noel) tới hết DEN (giờ máy người xem), ngoài khoảng đó web giữ giao diện thường.
   Xem thử: ?tet=1 (lời chúc theo ngày hôm nay) hoặc ?tet=MM-DD (giả như hôm đó, ví dụ ?tet=02-06); tắt thử: ?tet=0.
   Mỗi năm sửa TET (ngày mùng 1 + tên năm âm lịch) và DEN (Rằm tháng Giêng). */
(function () {
  var TU = "12-28", DEN = "02-20";
  var TET = { 2027: ["02-06", "Đinh Mùi"] };
  var d = new Date(), pad = function (n) { return ("0" + n).slice(-2); };
  var md = pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  var q = /[?&]tet=(\d\d-\d\d|0|1)/.exec(location.search);
  var on = q ? q[1] !== "0" : (md >= TU || md <= DEN);
  if (!on) return;
  if (q && q[1].length === 5) md = q[1];
  var root = document.documentElement;
  root.classList.remove("noel");
  root.classList.add("tet");

  /* Lời chúc theo mốc: cuối năm → Tết tây → 23 tháng Chạp → mùng 1 → hết Rằm */
  var Y = d.getFullYear() + (d.getMonth() >= 6 ? 1 : 0); /* năm mới sắp tới (tháng 12) hoặc vừa sang (tháng 1, 2) */
  var t = TET[Y], chao;
  function back(mmdd, n) { var x = new Date(Y + "-" + mmdd + "T12:00:00"); x.setDate(x.getDate() - n); return pad(x.getMonth() + 1) + "-" + pad(x.getDate()); }
  if (md >= "12-01") chao = ["Đón năm mới", String(Y)];
  else if (!t || md < back(t[0], 7)) chao = ["Chúc mừng năm mới", String(Y)];
  else if (md < t[0]) chao = ["Sắp Tết", t[1]];
  else chao = ["Xuân", t[1] + " an khang"];

  /* Hoa mai 5 cánh */
  function mai(x, y, s, r) {
    var p = "";
    for (var k = 0; k < 5; k++) p += '<ellipse cx="0" cy="-5.4" rx="3.9" ry="5.3" transform="rotate(' + (k * 72) + ')"/>';
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ') rotate(' + (r || 0) + ')"><g fill="url(#tM)" stroke="#e9a400" stroke-width=".5">' + p + '</g>'
      + '<circle r="2.3" fill="#f07a10"/><g stroke="#c84f0a" stroke-width=".55" stroke-linecap="round">'
      + '<path d="M0 0 1.5-3.3M0 0 3.3-.6M0 0 1.9 2.8M0 0-1.9 2.8M0 0-3.3-.6M0 0-1.5-3.3"/></g></g>';
  }
  function nu(x, y, r) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="2.6" ry="3.6" transform="rotate(' + r + ' ' + x + ' ' + y + ')" fill="#ffd23f" stroke="#d99a00" stroke-width=".5"/>'; }
  var DEFS = '<defs><radialGradient id="tM" cx=".5" cy=".7" r=".8"><stop offset="0" stop-color="#fff6b0"/><stop offset=".55" stop-color="#ffd21f"/><stop offset="1" stop-color="#f6b400"/></radialGradient>'
    + '<linearGradient id="tB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7a4a2a"/><stop offset="1" stop-color="#4a2a16"/></linearGradient></defs>';
  /* Cành mai vươn lên cạnh iPhone */
  var CANH = '<svg viewBox="0 0 150 170" aria-hidden="true">' + DEFS
    + '<path d="M8 168C26 140 34 118 52 98c14-16 34-26 50-46 9-12 14-26 26-38" fill="none" stroke="url(#tB)" stroke-width="5.5" stroke-linecap="round"/>'
    + '<path d="M52 98c-12-6-20-18-24-32M80 70c10 4 26 4 40 0M100 50c-6-10-6-22-2-32M34 128c12 2 24 8 32 18" fill="none" stroke="url(#tB)" stroke-width="3" stroke-linecap="round"/>'
    + '<g fill="#5fa83a"><path d="M66 146q8-10 18-6-8 10-18 6Z"/><path d="M118 70q8-8 17-4-8 9-17 4Z"/><path d="M28 70q-8-6-6-15 8 5 6 15Z"/></g>'
    + mai(128, 14, 1.25, 10) + mai(102, 46, 1.1, -14) + mai(80, 70, 1.3, 22) + mai(120, 70, 1, 4) + mai(28, 64, 1.05, -8)
    + mai(54, 96, 1.2, 30) + mai(66, 144, 1, 12) + mai(36, 126, 1.15, -20) + mai(98, 20, .8, 0)
    + nu(140, 4, 20) + nu(112, 34, -10) + nu(90, 58, 30) + nu(20, 54, -30) + nu(76, 150, 50) + nu(44, 110, 10)
    + '</svg>';
  /* Đèn lồng đỏ, dây treo lắc nhẹ */
  var DEN_L = '<svg viewBox="0 0 48 118" aria-hidden="true"><defs>'
    + '<radialGradient id="tL" cx=".42" cy=".38" r=".7"><stop offset="0" stop-color="#ff6a4d"/><stop offset=".55" stop-color="#e01b24"/><stop offset="1" stop-color="#9c0a16"/></radialGradient>'
    + '<linearGradient id="tG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b97d10"/><stop offset=".5" stop-color="#ffe08a"/><stop offset="1" stop-color="#b97d10"/></linearGradient></defs>'
    + '<path d="M24 0v24" stroke="#b97d10" stroke-width="1.2"/><rect x="15" y="22" width="18" height="6" rx="2" fill="url(#tG)"/>'
    + '<ellipse cx="24" cy="52" rx="21" ry="25" fill="url(#tL)"/>'
    + '<g fill="none" stroke="#ffcf5a" stroke-opacity=".55" stroke-width="1"><path d="M24 27v50"/><path d="M24 27c-12 6-12 44 0 50M24 27c12 6 12 44 0 50"/><path d="M24 27c-22 4-22 46 0 50M24 27c22 4 22 46 0 50"/></g>'
    + '<ellipse cx="17" cy="42" rx="5" ry="9" fill="#fff" opacity=".22"/>'
    + '<rect x="15" y="75" width="18" height="6" rx="2" fill="url(#tG)"/><circle cx="24" cy="84" r="2.4" fill="#ffd25a"/>'
    + '<path d="M20 86h8l1 28q-5 3-10 0Z" fill="#e01b24"/><path d="M22 88v24M24 88v25M26 88v24" stroke="#ff7a6a" stroke-width=".6"/></svg>';
  var ICON = '<svg viewBox="-10 -10 20 20" aria-hidden="true">' + DEFS + mai(0, 0, 1.05, 0) + '</svg>';

  function decor() {
    var st = document.querySelector(".hero .stage"), hero = document.querySelector(".hero");
    if (!st || !hero) return;
    var c = document.createElement("div"); c.className = "tet-canh"; c.innerHTML = CANH; st.appendChild(c);
    ["l", "r"].forEach(function (s) { var e = document.createElement("div"); e.className = "tet-den tet-den-" + s; e.innerHTML = DEN_L; st.appendChild(e); });
    var p = document.createElement("div"); p.className = "tet-chao";
    p.innerHTML = '<span class="tet-ico">' + ICON + '</span><span></span><b></b>';
    p.children[1].textContent = chao[0]; p.children[2].textContent = chao[1];
    st.appendChild(p);
    var sky = document.createElement("canvas"); sky.className = "tet-sky"; sky.setAttribute("aria-hidden", "true");
    hero.insertBefore(sky, hero.firstChild);
    fireworks(sky, hero, st);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", decor); else decor();

  var calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function dark() {
    var th = root.getAttribute("data-theme");
    return th ? th === "dark" : !!(window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches);
  }

  /* Pháo hoa quanh iPhone đầu trang: chỉ chạy khi đầu trang đang hiện, tab đang mở, không mở trình xem hình nền. */
  function fireworks(cv, hero, st) {
    if (calm) return;
    var ctx = cv.getContext("2d"); if (!ctx) return;
    var W = 0, H = 0, R = 1, parts = [], next = 300, seen = true, last = 0, raf = 0;
    var COL = [["#ffd23f", "#fff2a8"], ["#ff4a3d", "#ffb199"], ["#ff9f1c", "#ffe0a3"], ["#ff5fa2", "#ffd0e4"]];
    var COL_S = [["#e6a100", "#d83a00"], ["#e0202e", "#ff7a00"], ["#f07800", "#e0202e"], ["#e83e8c", "#e6a100"]]; /* nền sáng: màu đậm hơn cho thấy rõ */
    function size() {
      R = Math.min(window.devicePixelRatio || 1, 2);
      W = cv.offsetWidth; H = cv.offsetHeight;
      cv.width = Math.round(W * R); cv.height = Math.round(H * R); ctx.setTransform(R, 0, 0, R, 0, 0);
    }
    function burst() {
      var cr = cv.getBoundingClientRect(), sr = st.getBoundingClientRect();
      var wide = innerWidth >= 880;
      var x0 = sr.left - cr.left - (wide ? 60 : 0), x1 = sr.right - cr.left + (wide ? 40 : 0);
      var y0 = sr.top - cr.top + (wide ? -30 : 20), y1 = sr.top - cr.top + sr.height * .55;
      var x = x0 + Math.random() * (x1 - x0), y = y0 + Math.random() * (y1 - y0);
      var L = dark() ? COL : COL_S, c = L[Math.random() * L.length | 0], n = 34 + (Math.random() * 14 | 0), sp = 70 + Math.random() * 50;
      for (var i = 0; i < n; i++) {
        var a = i / n * 6.283 + Math.random() * .15, v = sp * (.75 + Math.random() * .3);
        parts.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0, max: 1.3 + Math.random() * .5, c: Math.random() < .3 ? c[1] : c[0], r: (dark() ? 1.4 : 1.8) + Math.random() * 1.1 });
      }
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
        ctx.globalAlpha = f * (dk ? .95 : .85); ctx.fillStyle = p.c;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (.6 + f * .6), 0, 6.283); ctx.fill();
        ctx.globalAlpha = f * .18; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 3.2, 0, 6.283); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    function go() { if (!raf && seen && !document.hidden) raf = requestAnimationFrame(frame); }
    size(); addEventListener("resize", size);
    if (window.IntersectionObserver) new IntersectionObserver(function (e) { seen = e[0].isIntersecting; go(); }).observe(hero);
    document.addEventListener("visibilitychange", go);
    setInterval(go, 1000); /* chạy lại sau khi đóng trình xem hình nền */
    go();
  }

  /* Cánh mai (và ít cánh đào) rơi: canvas nằm sau nội dung như tuyết Noel. Tắt khi Giảm chuyển động. */
  if (calm) return;
  function petals() {
    var cv = document.createElement("canvas");
    cv.className = "tet-roi"; cv.setAttribute("aria-hidden", "true");
    document.body.appendChild(cv);
    var ctx = cv.getContext("2d"); if (!ctx) return;
    function sprite(c0, c1, line) {
      var s = document.createElement("canvas"); s.width = 40; s.height = 56;
      var x = s.getContext("2d"), g = x.createRadialGradient(20, 40, 2, 20, 30, 28);
      g.addColorStop(0, c0); g.addColorStop(1, c1);
      x.fillStyle = g; x.strokeStyle = line; x.lineWidth = 1.2;
      x.beginPath(); x.moveTo(20, 54); x.bezierCurveTo(2, 40, 2, 10, 14, 3); x.quadraticCurveTo(20, 9, 26, 3); x.bezierCurveTo(38, 10, 38, 40, 20, 54); x.fill(); x.stroke();
      return s;
    }
    var MAI = sprite("#fff3a0", "#f7b800", "rgba(214,150,0,.8)"), DAO = sprite("#fff0f4", "#f48fb1", "rgba(220,110,150,.7)");
    var W = 0, H = 0, R = 1, ps = [], run = true, last = 0;
    function make(y) {
      var r = Math.random();
      return { x: Math.random() * W, y: y == null ? Math.random() * H : y, s: 6 + r * 6, v: 26 + r * 30, w: Math.random() * 6.28, rot: Math.random() * 6.28,
        vr: (Math.random() - .5) * 2.4, fl: Math.random() * 6.28, img: Math.random() < .78 ? MAI : DAO, a: .5 + Math.random() * .3 };
    }
    function size() {
      R = Math.min(window.devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
      cv.width = Math.round(W * R); cv.height = Math.round(H * R); ctx.setTransform(R, 0, 0, R, 0, 0);
      var n = Math.min(26, Math.max(10, Math.round(W * H / 36000)));
      while (ps.length < n) ps.push(make()); ps.length = n;
    }
    function frame(t) {
      if (!run) return;
      requestAnimationFrame(frame);
      var dt = last ? Math.min((t - last) / 1000, .05) : .016; last = t;
      ctx.setTransform(R, 0, 0, R, 0, 0); ctx.clearRect(0, 0, W, H);
      if (root.style.overflow === "hidden") { cv.style.opacity = "0"; return; }
      cv.style.opacity = "";
      for (var i = 0; i < ps.length; i++) {
        var p = ps[i];
        p.y += p.v * dt; p.w += dt * 1.1; p.x += Math.sin(p.w) * 22 * dt; p.rot += p.vr * dt; p.fl += dt * 2.2;
        if (p.y > H + 20) { ps[i] = make(-20); continue; }
        var sx = Math.cos(p.fl), h = p.s * 1.4;
        ctx.setTransform(R * Math.cos(p.rot) * sx, R * Math.sin(p.rot) * sx, -R * Math.sin(p.rot), R * Math.cos(p.rot), R * p.x, R * p.y);
        ctx.globalAlpha = p.a * (.55 + .45 * Math.abs(sx));
        ctx.drawImage(p.img, -p.s / 2, -h / 2, p.s, h);
      }
      ctx.globalAlpha = 1;
    }
    size(); addEventListener("resize", size);
    document.addEventListener("visibilitychange", function () { run = !document.hidden; last = 0; if (run) requestAnimationFrame(frame); });
    requestAnimationFrame(frame);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", petals); else petals();
})();
