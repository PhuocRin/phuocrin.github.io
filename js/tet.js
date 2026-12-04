/* Giao diện Tết Nguyên Đán: tự bật từ TU tới hết DEN theo giờ Việt Nam (nối liền sau Tết Dương lịch).
   Cùng cách bật với js/noel.js. Xem thử: ?giaodien=am (thêm &kieu=a|b để xem từng hướng, &ngay=2027-02-06 để giả như hôm đó).
   Tắt gấp: đổi TAT thành true. Năm sau: sửa TU, DEN, MUNG1 và TEN_NAM. */
(function () {
  var TAT = false;
  var TU = "2027-01-04", DEN = "2027-02-15", KIEU = "a";
  var MUNG1 = "2027-02-06", TEN_NAM = "Đinh Mùi";
  var P = location.search, G = (/[?&]giaodien=([a-z]+)/.exec(P) || [])[1];
  var THAT = new Date(Date.now() + 252e5).toISOString().slice(0, 10); /* hôm nay theo giờ VN (UTC+7) */
  var NGAY = (/[?&]ngay=(\d{4}-\d\d-\d\d)/.exec(P) || [])[1] || THAT;
  var on = G ? G === "am" : !TAT && NGAY >= TU && NGAY <= DEN;
  if (!on) return;
  var kieu = (/[?&]kieu=([ab])/.exec(P) || [])[1] || KIEU;
  var root = document.documentElement;
  root.classList.add("tet", "tet-" + kieu);
  var calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var SHIFT = Date.parse(NGAY + "T00:00:00Z") - Date.parse(THAT + "T00:00:00Z"); /* giả lập ngày khi xem thử */
  function now() { return Date.now() + SHIFT; }
  var GIAO = Date.parse(MUNG1 + "T00:00:00Z") - 252e5; /* 00:00 mùng 1 giờ VN */
  function pad(n) { return ("0" + n).slice(-2); }

  /* Lời chúc theo mốc: đếm ngày tới Tết → mùng 1 trở đi chúc năm mới */
  var con = Math.round((Date.parse(MUNG1) - Date.parse(NGAY)) / 864e5), Y = MUNG1.slice(0, 4), chao;
  if (con > 7) chao = ["Đón Tết " + TEN_NAM, "Còn " + con + " ngày là Tết"];
  else if (con > 1) chao = ["Sắp Tết rồi", "Còn " + con + " ngày là Tết"];
  else if (con === 1) chao = ["Tối nay giao thừa", ""];
  else chao = ["Chúc mừng năm mới", "Xuân " + TEN_NAM + " " + Y];

  function bar() {
    var m = document.querySelectorAll('meta[name="theme-color"]'), c = kieu === "a" ? ["#14070a", "#fbf0e1"] : ["#160607", "#f8f1e6"];
    for (var i = 0; i < m.length; i++) m[i].setAttribute("content", /dark/.test(m[i].getAttribute("media") || "") ? c[0] : c[1]);
  }

  /* ---------- Hình vẽ ---------- */
  function mai(x, y, s, r) {
    var p = "";
    for (var k = 0; k < 5; k++) p += '<ellipse cx="0" cy="-5.4" rx="3.9" ry="5.3" transform="rotate(' + (k * 72) + ')"/>';
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ') rotate(' + (r || 0) + ')"><g fill="url(#tM)" stroke="#e9a400" stroke-width=".5">' + p + '</g>'
      + '<circle r="2.3" fill="#f07a10"/><path stroke="#c84f0a" stroke-width=".55" stroke-linecap="round" d="M0 0 1.5-3.3M0 0 3.3-.6M0 0 1.9 2.8M0 0-1.9 2.8M0 0-3.3-.6M0 0-1.5-3.3"/></g>';
  }
  function dao(x, y, s, r) {
    var p = "";
    for (var k = 0; k < 5; k++) p += '<path d="M0 0C-4.6-2.4-5.4-8.4-2-10.4c1.1-.6 1.6.6 2 1.6.4-1 .9-2.2 2-1.6C5.4-8.4 4.6-2.4 0 0Z" transform="rotate(' + (k * 72) + ')"/>';
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ') rotate(' + (r || 0) + ')"><g fill="url(#tD)" stroke="#e0739a" stroke-width=".45">' + p + '</g>'
      + '<circle r="2" fill="#c2185b"/><path stroke="#a3124a" stroke-width=".5" stroke-linecap="round" d="M0 0 1.2-3.4M0 0 3.3-1M0 0 2 2.8M0 0-2 2.8M0 0-3.3-1M0 0-1.2-3.4"/></g>';
  }
  /* hoa vẽ nét vàng (hướng B, kiểu khảm vàng trên sơn mài) */
  function net(x, y, s, r) {
    var p = "";
    for (var k = 0; k < 5; k++) p += '<ellipse cx="0" cy="-5.4" rx="3.6" ry="5" transform="rotate(' + (k * 72) + ')"/>';
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ') rotate(' + (r || 0) + ')" fill="none" stroke="url(#tV)" stroke-width=".9">' + p + '<circle r="1.6" fill="url(#tV)"/></g>';
  }
  function nu(x, y, r) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="2.6" ry="3.6" transform="rotate(' + r + ' ' + x + ' ' + y + ')" fill="#ffd23f" stroke="#d99a00" stroke-width=".5"/>'; }
  var DEFS = '<defs><radialGradient id="tM" cx=".5" cy=".7" r=".8"><stop offset="0" stop-color="#fff6b0"/><stop offset=".55" stop-color="#ffd21f"/><stop offset="1" stop-color="#f6b400"/></radialGradient>'
    + '<radialGradient id="tD" cx=".5" cy=".75" r=".8"><stop offset="0" stop-color="#fff2f6"/><stop offset=".6" stop-color="#ffb3cc"/><stop offset="1" stop-color="#f27aa3"/></radialGradient>'
    + '<linearGradient id="tV" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7dc8a"/><stop offset=".5" stop-color="#c99428"/><stop offset="1" stop-color="#e8c060"/></linearGradient>'
    + '<linearGradient id="tB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7a4a2a"/><stop offset="1" stop-color="#4a2a16"/></linearGradient></defs>';
  var B = kieu === "a" ? "url(#tB)" : "url(#tV)";
  function hoa(kind) { return kieu === "b" ? net : kind === "mai" ? mai : dao; }

  /* Cành mai cạnh iPhone đầu trang chủ */
  function canh() {
    var f = hoa("mai"), w = kieu === "a" ? [5.5, 3] : [2.2, 1.4];
    return '<svg viewBox="0 0 150 170" aria-hidden="true">' + DEFS
      + '<path d="M8 168C26 140 34 118 52 98c14-16 34-26 50-46 9-12 14-26 26-38" fill="none" stroke="' + B + '" stroke-width="' + w[0] + '" stroke-linecap="round"/>'
      + '<path d="M52 98c-12-6-20-18-24-32M80 70c10 4 26 4 40 0M100 50c-6-10-6-22-2-32M34 128c12 2 24 8 32 18" fill="none" stroke="' + B + '" stroke-width="' + w[1] + '" stroke-linecap="round"/>'
      + f(128, 14, 1.25, 10) + f(102, 46, 1.1, -14) + f(80, 70, 1.3, 22) + f(120, 70, 1, 4) + f(28, 64, 1.05, -8)
      + f(54, 96, 1.2, 30) + f(66, 144, 1, 12) + f(36, 126, 1.15, -20)
      + (kieu === "a" ? nu(140, 4, 20) + nu(112, 34, -10) + nu(20, 54, -30) + nu(44, 110, 10) : "") + '</svg>';
  }
  /* Cành lớn ở góc đầu trang (mọi trang) */
  function goc(kind) {
    var f = hoa(kind), w = kieu === "a" ? [7, 3.6] : [2.4, 1.5];
    return '<svg viewBox="0 0 320 260" aria-hidden="true">' + DEFS
      + '<path d="M320 18C262 30 214 58 176 98c-30 32-62 50-104 62-26 8-46 24-62 50" fill="none" stroke="' + B + '" stroke-width="' + w[0] + '" stroke-linecap="round"/>'
      + '<path d="M232 50c-8-18-6-34 4-46M176 98c18 8 40 10 62 2M120 138c-6-20-2-40 10-56M72 160c4 22 0 46-12 64" fill="none" stroke="' + B + '" stroke-width="' + w[1] + '" stroke-linecap="round"/>'
      + f(300, 22, 1.9, 8) + f(262, 34, 1.6, -20) + f(236, 6, 1.4, 14) + f(238, 102, 1.7, 30) + f(206, 72, 1.5, -6)
      + f(176, 98, 1.8, 20) + f(134, 84, 1.5, -24) + f(124, 136, 1.7, 6) + f(84, 150, 1.6, 40) + f(60, 222, 1.5, -10) + f(40, 188, 1.3, 18)
      + (kieu === "a" && kind === "mai" ? nu(312, 46, 20) + nu(214, 18, -15) + nu(160, 74, 30) + nu(100, 112, -20) : "") + '</svg>';
  }
  var DEN_L = '<svg viewBox="0 0 48 118" aria-hidden="true"><defs>'
    + '<radialGradient id="tL" cx=".42" cy=".38" r=".7"><stop offset="0" stop-color="#ff6a4d"/><stop offset=".55" stop-color="#e01b24"/><stop offset="1" stop-color="#9c0a16"/></radialGradient>'
    + '<linearGradient id="tG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b97d10"/><stop offset=".5" stop-color="#ffe08a"/><stop offset="1" stop-color="#b97d10"/></linearGradient></defs>'
    + '<path d="M24 0v24" stroke="#b97d10" stroke-width="1.2"/><rect x="15" y="22" width="18" height="6" rx="2" fill="url(#tG)"/>'
    + '<ellipse cx="24" cy="52" rx="21" ry="25" fill="url(#tL)"/>'
    + '<g fill="none" stroke="#ffcf5a" stroke-opacity=".55" stroke-width="1"><path d="M24 27v50"/><path d="M24 27c-12 6-12 44 0 50M24 27c12 6 12 44 0 50"/><path d="M24 27c-22 4-22 46 0 50M24 27c22 4 22 46 0 50"/></g>'
    + '<ellipse cx="17" cy="42" rx="5" ry="9" fill="#fff" opacity=".22"/>'
    + '<rect x="15" y="75" width="18" height="6" rx="2" fill="url(#tG)"/><circle cx="24" cy="84" r="2.4" fill="#ffd25a"/>'
    + '<path d="M20 86h8l1 28q-5 3-10 0Z" fill="#e01b24"/><path d="M22 88v24M24 88v25M26 88v24" stroke="#ff7a6a" stroke-width=".6"/></svg>';
  var LIXI = '<svg viewBox="0 0 60 84" aria-hidden="true"><defs><linearGradient id="tX" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ef3340"/><stop offset="1" stop-color="#b00d1f"/></linearGradient>'
    + '<linearGradient id="tY" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b3"/><stop offset=".5" stop-color="#f5c542"/><stop offset="1" stop-color="#c48a12"/></linearGradient></defs>'
    + '<rect x="1" y="1" width="58" height="82" rx="7" fill="url(#tX)"/><path d="M1 8a7 7 0 0 1 7-7h44a7 7 0 0 1 7 7v14Q30 40 1 22Z" fill="#c8101f"/>'
    + '<path d="M1 22Q30 40 59 22" fill="none" stroke="url(#tY)" stroke-width="1.6"/><circle cx="30" cy="31" r="9" fill="url(#tY)"/>'
    + '<g transform="translate(30 31) scale(.95)" fill="#c8101f"><ellipse cy="-4.2" rx="2.6" ry="3.6"/><ellipse cy="-4.2" rx="2.6" ry="3.6" transform="rotate(72)"/><ellipse cy="-4.2" rx="2.6" ry="3.6" transform="rotate(144)"/><ellipse cy="-4.2" rx="2.6" ry="3.6" transform="rotate(216)"/><ellipse cy="-4.2" rx="2.6" ry="3.6" transform="rotate(288)"/></g>'
    + '<g fill="none" stroke="url(#tY)" stroke-width="1.2" opacity=".85"><path d="M10 58q6-6 12 0t12 0 12 0 8 0"/><path d="M10 68q6-6 12 0t12 0 12 0 8 0"/></g>'
    + '<rect x="4" y="4" width="52" height="76" rx="5" fill="none" stroke="url(#tY)" stroke-width=".9" opacity=".7"/></svg>';
  /* Dây pháo giấy đỏ treo hai bên bảng chúc (máy tính) */
  var PHAO = (function () {
    var o = '<svg viewBox="0 0 44 190" aria-hidden="true"><defs><linearGradient id="tP" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9c0a16"/><stop offset=".45" stop-color="#ff4a3d"/><stop offset="1" stop-color="#b00d1f"/></linearGradient>'
      + '<linearGradient id="tQ" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b97d10"/><stop offset=".5" stop-color="#ffe08a"/><stop offset="1" stop-color="#b97d10"/></linearGradient></defs>'
      + '<path d="M22 0v168" stroke="#b97d10" stroke-width="1.4"/>' + mai(22, 14, .9, 0).replace(/url\(#tM\)/g, "#ffd21f");
    for (var i = 0; i < 9; i++) {
      var y = 30 + i * 15, l = i % 2 ? 1 : -1;
      o += '<g transform="translate(22 ' + y + ') rotate(' + (l * 62) + ')"><rect x="-4" y="-1" width="8" height="17" rx="1.6" fill="url(#tP)"/><rect x="-4" y="-1" width="8" height="2.6" fill="url(#tQ)"/><rect x="-4" y="12.6" width="8" height="2.2" fill="url(#tQ)"/></g>';
    }
    return o + '<path d="M16 168h12l2 20q-8 3-16 0Z" fill="#e01b24"/><circle cx="22" cy="168" r="3.2" fill="url(#tQ)"/></svg>';
  })();
  /* Câu đối hai bên trang (màn máy tính rộng) */
  var CAU = [["An", "Khang", "Thịnh", "Vượng"], ["Vạn", "Sự", "Như", "Ý"]];
  /* Ấn son "Xuân" (hướng B) */
  var AN = '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="3" y="3" width="58" height="58" rx="7" fill="#b3121f"/><rect x="7" y="7" width="50" height="50" rx="4" fill="none" stroke="#ffe3a0" stroke-width="1.4" opacity=".85"/>'
    + '<text x="32" y="35" text-anchor="middle" font-family="Be Vietnam Pro,system-ui,sans-serif" font-weight="800" font-size="19" fill="#fff4d6">Xuân</text>'
    + '<text x="32" y="50" text-anchor="middle" font-family="Be Vietnam Pro,system-ui,sans-serif" font-weight="600" font-size="8.6" letter-spacing=".6" fill="#ffd77a">' + TEN_NAM.toUpperCase() + '</text></svg>';
  /* Vòng hoa văn trống đồng cách điệu, nét vàng rất nhạt (hướng B) */
  function trong() {
    var r = '', i;
    for (i = 0; i < 14; i++) r += '<path d="M0-30L5-8 0-12-5-8Z" transform="rotate(' + (i * 360 / 14) + ')"/>';
    var tick = '';
    for (i = 0; i < 72; i++) tick += '<path d="M0-118v10" transform="rotate(' + (i * 5) + ')"/>';
    var ring = '';
    for (i = 0; i < 18; i++) ring += '<circle cx="0" cy="-150" r="6" transform="rotate(' + (i * 20) + ')"/>';
    return '<svg viewBox="-200 -200 400 400" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.4">'
      + '<circle r="40"/><circle r="70"/><circle r="100"/><circle r="128"/><circle r="172"/><circle r="194"/>'
      + '<g fill="currentColor" stroke="none">' + r + '</g><g>' + tick + '</g><g>' + ring + '</g>'
      + '<path d="M-60 0c10-12 20-12 30 0s20 12 30 0 20-12 30 0 20 12 30 0" transform="translate(0 -85)"/>'
      + '<path d="M-60 0c10-12 20-12 30 0s20 12 30 0 20-12 30 0 20 12 30 0" transform="rotate(180) translate(0 -85)"/></g></svg>';
  }

  function decor() {
    bar();
    if (kieu === "a") { var nen = document.createElement("div"); nen.className = "tet-nen"; nen.setAttribute("aria-hidden", "true"); document.body.insertBefore(nen, document.body.firstChild); }
    /* cành lớn chỉ ở đầu trang, cuộn xuống thì đi theo trang (không nằm sau chữ lúc đọc) */
    var gw = document.createElement("div"); gw.className = "tet-gocs" + (document.querySelector(".hero .stage") ? "" : " tet-gocs-con"); /* trang con: cành nhỏ hơn để không chạm tiêu đề */ gw.setAttribute("aria-hidden", "true");
    gw.innerHTML = (kieu === "b" ? '<div class="tet-trong">' + trong() + '</div>' : '')
      + (kieu === "a" ? CAU.map(function (c, i) { return '<div class="tet-cau tet-cau-' + (i ? "r" : "l") + '"><span>' + c.join("</span><span>") + '</span></div>'; }).join("") : "")
      + '<div class="tet-goc tet-goc-mai">' + goc("mai") + '</div><div class="tet-goc tet-goc-dao">' + goc("dao") + '</div>';
    var au = document.querySelector("body > .aura"); /* đặt sau lớp nền màu để cành hoa, câu đối không bị nhuộm mờ */
    document.body.insertBefore(gw, au ? au.nextSibling : document.body.firstChild);
    var cf = document.getElementById("cafe");
    if (cf) { var lx = document.createElement("div"); lx.className = "tet-lixi"; lx.setAttribute("aria-hidden", "true"); lx.innerHTML = LIXI; cf.appendChild(lx); }
    var hero = document.querySelector(".hero"), st = hero && hero.querySelector(".stage");
    if (hero && st) {
      var c = document.createElement("div"); c.className = "tet-canh"; c.innerHTML = canh(); st.appendChild(c);
      ["l", "r"].forEach(function (s) { var e = document.createElement("div"); e.className = "tet-den tet-den-" + s; e.innerHTML = DEN_L; st.appendChild(e); });
      if (kieu === "a") { var ph = document.createElement("div"); ph.className = "tet-phao-st"; ph.innerHTML = PHAO; st.appendChild(ph); }
      var bn = document.createElement("div"); bn.className = "tet-bang"; bn.setAttribute("aria-hidden", "true");
      bn.innerHTML = (kieu === "a" ? '<span class="tet-phao">' + PHAO + '</span><span class="tet-bd">' + DEN_L + '</span>' : '<span class="tet-an">' + AN + '</span>')
        + '<span class="tet-bt"><b></b><small></small></span>' + (kieu === "a" ? '<span class="tet-bd tet-bd-r">' + DEN_L + '</span><span class="tet-phao tet-phao-r">' + PHAO + '</span>' : '');
      bn.querySelector("b").textContent = chao[0];
      var sm = bn.querySelector("small");
      if (con === 1) (function tick() { /* đêm 29 tháng Chạp: đếm từng giây tới giao thừa */
        var ms = GIAO - now();
        if (ms <= 0) { bn.querySelector("b").textContent = "Chúc mừng năm mới"; sm.textContent = "Xuân " + TEN_NAM + " " + Y; return; }
        var t = Math.floor(ms / 1000); sm.textContent = "Còn " + pad(Math.floor(t / 3600)) + ":" + pad(Math.floor(t / 60) % 60) + ":" + pad(t % 60);
        setTimeout(tick, 1000 - now() % 1000);
      })(); else sm.textContent = chao[1];
      hero.insertBefore(bn, hero.firstChild);
      if (kieu === "a" && !calm) {
        var sky = document.createElement("canvas"); sky.className = "tet-sky"; sky.setAttribute("aria-hidden", "true");
        hero.insertBefore(sky, hero.firstChild);
        fireworks(sky, hero, [st, bn]);
      }
    }
    if (kieu === "a" && !calm) petals();
    if (kieu === "a") nhanh();
  }
  /* Cành mai / đào ôm góc trên phải của mọi nút, ô kính và ô hình nền: chạy dọc mép trên rồi rủ xuống mép phải,
     dài theo kích thước từng ô. Mỗi cỡ (làm tròn 24px) vẽ một lần thành một class CSS dùng chung, nên vài trăm ô vẫn nhẹ.
     Chừa thanh menu, trình xem hình nền, bảng Xem tất cả, nút có thanh %, phần tử có overflow khác visible, phần tử quá nhỏ. */
  function nhanh() {
    var SEL = ".btn, .glass, .wp", dem = 0, da = {}, css = document.createElement("style"), PAD = 14;
    document.head.appendChild(css);
    function bong(x, y, k, r, mai) {
      var p = "";
      for (var i = 0; i < 5; i++) p += mai ? "<ellipse cy='-5.4' rx='3.9' ry='5.3' transform='rotate(" + i * 72 + ")'/>"
        : "<path d='M0 0C-4.6-2.4-5.4-8.4-2-10.4c1.1-.6 1.6.6 2 1.6.4-1 .9-2.2 2-1.6C5.4-8.4 4.6-2.4 0 0Z' transform='rotate(" + i * 72 + ")'/>";
      return "<g transform='translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") scale(" + k + ") rotate(" + r + ")'><g fill='" + (mai ? "#ffd21f" : "#ffb3cc") + "' stroke='" + (mai ? "#d99a00" : "#e0739a") + "' stroke-width='.6'>" + p
        + "</g><circle r='2.1' fill='" + (mai ? "#f07a10" : "#c2185b") + "'/></g>";
    }
    function nu(x, y, r, mai) { return "<ellipse cx='" + x.toFixed(1) + "' cy='" + y.toFixed(1) + "' rx='2.4' ry='3.4' transform='rotate(" + r + " " + x.toFixed(1) + " " + y.toFixed(1) + ")' fill='" + (mai ? "#ffe066" : "#ffc6d8") + "' stroke='" + (mai ? "#d99a00" : "#e0739a") + "' stroke-width='.5'/>"; }
    /* L: dài dọc mép trên, D: dài dọc mép phải; góc ô nằm ở (W-PAD, PAD) trong hình */
    function ve(L, D, mai) {
      var W = L + PAD * 2, H = D + PAD * 2, cx = W - PAD, cy = PAD, o = "", i, n, t, x, y;
      var ngang = "M" + (cx + 8) + " " + (cy - 6) + "C" + (cx - L * .3) + " " + (cy - 4) + " " + (cx - L * .55) + " " + (cy + 5) + " " + (cx - L) + " " + (cy + 1);
      var doc = "M" + (cx + 6) + " " + (cy - 4) + "C" + (cx + 3) + " " + (cy + D * .35) + " " + (cx - 4) + " " + (cy + D * .6) + " " + (cx + 1) + " " + (cy + D);
      o += "<path d='" + ngang + "' fill='none' stroke='#6b3d1f' stroke-width='2.4' stroke-linecap='round'/>";
      if (D > 20) o += "<path d='" + doc + "' fill='none' stroke='#6b3d1f' stroke-width='1.8' stroke-linecap='round'/>";
      n = Math.max(2, Math.round(L / 30));
      for (i = 0; i <= n; i++) { t = i / n; x = cx + 6 - (L + 6) * t; y = cy - 4 + Math.sin(t * 3.1) * 5 + (i % 2 ? 5 : -4);
        o += i === n ? nu(x - 2, y, -60, mai) : bong(x, y, +(0.95 - t * .3 + (i % 3) * .06).toFixed(2), i * 37 % 72, mai);
        if (mai && i % 3 === 1) o += "<path d='M" + x.toFixed(1) + " " + (y + 4).toFixed(1) + "q6 5 12 2-6-6-12-2Z' fill='#5fa83a'/>"; }
      if (D > 20) { n = Math.max(1, Math.round(D / 32));
        for (i = 1; i <= n; i++) { t = i / n; x = cx + (i % 2 ? 5 : -4); y = cy + D * t;
          o += i === n ? nu(x, y + 2, 10, mai) : bong(x, y, +(0.85 - t * .25).toFixed(2), i * 29 % 72, mai); } }
      return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + W + " " + H + "'>" + o + "</svg>";
    }
    function lop(L, D, mai) {
      var k = "tn" + L + "x" + D + (mai ? "m" : "d");
      if (!da[k]) { /* insertRule từng quy tắc, không ghi lại cả khối style (Safari sẽ đứng vì phải đọc lại toàn bộ) */
        da[k] = 1;
        try { css.sheet.insertRule("." + k + "{width:" + (L + PAD * 2) + "px;height:" + (D + PAD * 2) + "px;background-image:url(\"data:image/svg+xml," + encodeURIComponent(ve(L, D, mai)) + "\")}", css.sheet.cssRules.length); } catch (e) {}
      }
      return k;
    }
    function co(el) {
      var w = el.offsetWidth, h = el.offsetHeight, r = 40, wp = el.classList.contains("wp"), nut = el.classList.contains("btn");
      var L = Math.min(Math.round(w * (nut ? .7 : wp ? .6 : .55) / r) * r, 300), D = wp || nut ? 0 : Math.min(Math.round(h * .4 / r) * r, 168); /* nút đứng sát nhau nên chỉ chạy mép trên */
      return [Math.max(L, 48), D];
    }
    function want(el) {
      if (el.closest(".nav, .viewer, .sheet, .vdl, .lens, .lens-inner, .me, .xt, .tet-nhanh")) return false;
      var cs = getComputedStyle(el);
      if (cs.display === "none" || cs.overflow !== "visible" && cs.overflowY !== "visible") return false;
      return el.offsetWidth >= 60;
    }
    /* Đọc cỡ mọi ô trước rồi mới gắn cành, để trình duyệt không phải tính lại bố cục sau từng ô */
    function quet(r, lai) {
      if (r.nodeType !== 1 || r.classList.contains("tet-nhanh")) return;
      var l = [].slice.call(r.querySelectorAll(SEL)); if (r.matches(SEL)) l.unshift(r);
      var viec = [], i, el, c;
      for (i = 0; i < l.length; i++) {
        el = l[i]; c = el._tn;
        if (c) { if (c.parentNode !== el) el.appendChild(c); if (!lai) continue; }
        else if (!want(el)) continue;
        if (!el.offsetWidth) continue;
        viec.push([el, co(el), getComputedStyle(el).position === "static"]);
      }
      for (i = 0; i < viec.length; i++) {
        el = viec[i][0]; c = el._tn;
        if (!c) { c = document.createElement("i"); c.setAttribute("aria-hidden", "true"); c._mai = dem++ % 2 === 0; el._tn = c;
          if (viec[i][2]) el.style.position = "relative"; /* để cành bám đúng góc */
          el.appendChild(c); }
        c.className = "tet-nhanh " + lop(viec[i][1][0], viec[i][1][1], c._mai) + (el.id === "cafe" ? " trai" : ""); /* thẻ cà phê: cành bên trái, chừa góc phải cho bao lì xì */
      }
    }
    quet(document.body);
    var hen = 0;
    addEventListener("resize", function () { clearTimeout(hen); hen = setTimeout(function () { quet(document.body, true); }, 300); });
    if (!window.MutationObserver) return;
    var q = [], raf = 0;
    new MutationObserver(function (ms) {
      for (var i = 0; i < ms.length; i++) {
        var m = ms[i]; if (m.target.nodeType === 1 && m.target._tn) q.push(m.target);
        for (var j = 0; j < m.addedNodes.length; j++) q.push(m.addedNodes[j]);
      }
      if (!raf) raf = requestAnimationFrame(function () { raf = 0; var l = q; q = []; for (var k = 0; k < l.length; k++) if (l[k].isConnected) quet(l[k]); });
    }).observe(document.body, { childList: true, subtree: true });
    addEventListener("load", function () { quet(document.body, true); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", decor); else decor();

  function dark() {
    var th = root.getAttribute("data-theme");
    return th ? th === "dark" : !!(window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches);
  }
  /* Hướng A: pháo hoa quanh iPhone (máy tính thêm quanh bảng chúc), nằm sau nội dung; chỉ chạy khi đầu trang đang hiện. */
  function fireworks(cv, hero, zones) {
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
      var cr = cv.getBoundingClientRect(), z = innerWidth >= 880 && Math.random() < .45 ? zones[1] : zones[0], sr = z.getBoundingClientRect();
      var wide = innerWidth >= 880 || z === zones[1];
      var x0 = sr.left - cr.left - (wide ? 60 : 0), x1 = sr.right - cr.left + (wide ? 40 : 0);
      var y0 = sr.top - cr.top + (wide ? -30 : 20), y1 = sr.top - cr.top + (z === zones[1] ? sr.height + 40 : sr.height * .55);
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
      next -= dt * 1000; if (next <= 0) { burst(); next = (con <= 0 && con >= -2 ? 650 : 1100) + Math.random() * 1200; /* mùng 1–3 nổ dày hơn */ }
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

  /* Hướng A: vài cánh mai (ít cánh đào) rơi thưa, nằm sau nội dung. */
  function petals() {
    var cv = document.createElement("canvas"); cv.className = "tet-roi"; cv.setAttribute("aria-hidden", "true");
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
    var LX = (function () { var c = document.createElement("canvas"); c.width = 40; c.height = 56; var x = c.getContext("2d");
      var g = x.createLinearGradient(0, 0, 40, 56); g.addColorStop(0, "#f03a44"); g.addColorStop(1, "#b00d1f");
      x.fillStyle = g; x.beginPath(); x.roundRect ? x.roundRect(2, 2, 36, 52, 5) : x.rect(2, 2, 36, 52); x.fill();
      x.fillStyle = "#c8101f"; x.beginPath(); x.moveTo(2, 7); x.quadraticCurveTo(20, 26, 38, 7); x.lineTo(38, 4); x.lineTo(2, 4); x.fill();
      x.strokeStyle = "#f5c542"; x.lineWidth = 1.4; x.beginPath(); x.moveTo(2, 14); x.quadraticCurveTo(20, 28, 38, 14); x.stroke();
      x.fillStyle = "#f5c542"; x.beginPath(); x.arc(20, 21, 5.5, 0, 6.283); x.fill(); return c; })();
    var XU = (function () { var c = document.createElement("canvas"); c.width = c.height = 48; var x = c.getContext("2d");
      var g = x.createRadialGradient(18, 16, 2, 24, 24, 24); g.addColorStop(0, "#fff4c0"); g.addColorStop(.5, "#f5c542"); g.addColorStop(1, "#b97d10");
      x.fillStyle = g; x.beginPath(); x.arc(24, 24, 22, 0, 6.283); x.fill(); x.strokeStyle = "#a86b00"; x.lineWidth = 2; x.stroke();
      x.globalCompositeOperation = "destination-out"; x.fillRect(19, 19, 10, 10); return c; })();
    var W = 0, H = 0, R = 1, ps = [], run = true, last = 0;
    function make(y) {
      var r = Math.random(), k = Math.random(), qua = k < .1; /* khoảng 1/10 là lì xì hoặc đồng xu vàng */
      return { x: Math.random() * W, y: y == null ? Math.random() * H : y, s: qua ? 11 + r * 5 : 6 + r * 6, v: 26 + r * 30, w: Math.random() * 6.28, rot: Math.random() * 6.28,
        vr: (Math.random() - .5) * (qua ? 1.2 : 2.4), fl: Math.random() * 6.28, img: qua ? (k < .055 ? LX : XU) : Math.random() < .78 ? MAI : DAO, a: qua ? .85 : .5 + Math.random() * .3 };
    }
    function size() {
      R = Math.min(window.devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
      cv.width = Math.round(W * R); cv.height = Math.round(H * R);
      var n = Math.min(26, Math.max(10, Math.round(W * H / 36000)));
      while (ps.length < n) ps.push(make()); ps.length = n;
    }
    function frame(t) {
      if (!run) return;
      requestAnimationFrame(frame);
      var dt = last ? Math.min((t - last) / 1000, .05) : .016; last = t;
      ctx.setTransform(R, 0, 0, R, 0, 0); ctx.clearRect(0, 0, W, H);
      if (root.style.overflow === "hidden") return;
      for (var i = 0; i < ps.length; i++) {
        var p = ps[i];
        p.y += p.v * dt; p.w += dt * 1.1; p.x += Math.sin(p.w) * 22 * dt; p.rot += p.vr * dt; p.fl += dt * 2.2;
        if (p.y > H + 20) { ps[i] = make(-20); continue; }
        var sx = Math.cos(p.fl), h = p.s * (p.img === XU ? 1 : 1.4);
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
})();
