/* Thanh menu dùng chung (đi kèm css/menu.css). Gắn ngay sau </nav>, chạy đồng bộ để đặt vị trí cuộn trước khi trang hiện lên.
   - mép mờ ở phía còn mục (class fl / fr)
   - vào thẳng một trang con: mục đang mở nằm sẵn giữa thanh, không chạy
   - chuyển trang trong web: thanh giữ vị trí cũ, rồi lướt nhẹ tới mục của trang mới
   - lần đầu trong phiên: thanh lướt nhẹ sang phải rồi về, cho biết vuốt được
   - trang chủ gọi RinMenu.center(a) khi mục sáng lên nằm khuất */
(function(){
  var sc = document.querySelector(".nav .nsc"); if (!sc) return;
  var RM = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  var KEY = "rinNavX", PEEK = "rinNavPeek";
  var touching = false, userAt = 0;
  function max(){ return sc.scrollWidth - sc.clientWidth; }
  function edges(){ var m = max(); sc.classList.toggle("fl", sc.scrollLeft > 2); sc.classList.toggle("fr", m > 2 && sc.scrollLeft < m - 2); }
  function target(el){ return Math.max(0, Math.min(max(), Math.round(el.offsetLeft - (sc.clientWidth - el.offsetWidth) / 2))); }
  function inView(el){ var l = el.offsetLeft, r = l + el.offsetWidth; return l >= sc.scrollLeft + 20 && r <= sc.scrollLeft + sc.clientWidth - 28; }
  var anim = null; /* đích của lần lướt đang chạy */
  function go(left, smooth){
    if (Math.abs(left - sc.scrollLeft) < 2){ if (anim !== null){ anim = null; sc.scrollLeft = left; } return; }
    if (smooth && !RM){ try { anim = left; sc.scrollTo({left: left, behavior: "smooth"}); return; } catch(e){} }
    anim = null; sc.scrollLeft = left;
  }
  /* đưa mục vào giữa; không giành thanh khi người xem đang vuốt nó */
  function center(el, smooth, force){
    if (!el || el.offsetParent === null || max() < 2) return;
    if (touching || Date.now() - userAt < 1500) return;
    /* mục đã nằm trong thanh: thôi, nhưng nếu thanh đang lướt về mục khác (vừa sáng nhầm) thì dừng lại ở mục này */
    if (!force && inView(el)){ if (anim !== null && Math.abs(anim - sc.scrollLeft) > 2) go(target(el), smooth); return; }
    go(target(el), smooth);
  }

  /* chạm để bấm thì vẫn tự đưa mục vào giữa; chỉ khi người xem vuốt thanh (userAt) mới tạm không giành */
  var touched = false, swiped = false;
  sc.addEventListener("pointerdown", function(){ touching = true; touched = true; swiped = false; }, {passive:true});
  window.addEventListener("pointerup", function(){ if (touching){ touching = false; if (swiped) userAt = Date.now(); } }, {passive:true});
  window.addEventListener("pointercancel", function(){ if (touching){ touching = false; userAt = Date.now(); } }, {passive:true});
  sc.addEventListener("wheel", function(){ touched = true; userAt = Date.now(); }, {passive:true});
  sc.addEventListener("scroll", function(){
    if (touching){ swiped = true; userAt = Date.now(); anim = null; }
    if (anim !== null && Math.abs(anim - sc.scrollLeft) < 2) anim = null;
    edges();
  }, {passive:true});

  var cur = sc.querySelector('[aria-current="page"]');
  var saved = null;
  try { saved = sessionStorage.getItem(KEY); sessionStorage.removeItem(KEY); } catch(e){}
  saved = saved === null ? null : (+saved || 0);
  if (saved !== null) sc.scrollLeft = saved;
  else if (cur) sc.scrollLeft = target(cur);
  edges();

  /* lưu vị trí khi rời trang để trang sau nối tiếp */
  function save(){ try { sessionStorage.setItem(KEY, String(Math.round(sc.scrollLeft))); } catch(e){} }
  window.addEventListener("pagehide", save);
  document.querySelector(".nav").addEventListener("click", function(e){
    var a = e.target.closest ? e.target.closest("a") : null;
    if (a && (a.getAttribute("href") || "").charAt(0) !== "#") save();
  }, true);

  /* trang hiện xong (sau hiệu ứng chuyển trang nếu có) thì lướt tới mục của trang này */
  var revealed = false;
  function onReveal(){
    if (revealed) return; revealed = true;
    if (cur && saved !== null) setTimeout(function(){ center(cur, true, true); }, 30);
    peek();
  }
  if ("onpagereveal" in window){
    window.addEventListener("pagereveal", function(e){
      if (e.viewTransition && e.viewTransition.finished) e.viewTransition.finished.then(onReveal, onReveal); else onReveal();
    });
  } else {
    document.addEventListener("DOMContentLoaded", function(){ requestAnimationFrame(function(){ setTimeout(onReveal, 60); }); });
  }
  /* phòng khi pagereveal không tới (trang lấy từ bộ nhớ đệm back/forward) */
  window.addEventListener("pageshow", function(e){ if (e.persisted){ revealed = false; saved = null; edges(); onReveal(); } });

  /* lướt gợi ý: mỗi phiên một lần, chỉ khi còn mục khuất và người xem chưa đụng vào thanh */
  function peek(){
    if (RM || saved !== null || touched || max() < 24) return;
    try { if (sessionStorage.getItem(PEEK)) return; sessionStorage.setItem(PEEK, "1"); } catch(e){ return; }
    var from = sc.scrollLeft, to = Math.min(max(), from + 84);
    if (to - from < 30) to = Math.max(0, from - 84);
    setTimeout(function(){
      if (touched) return;
      go(to, true);
      setTimeout(function(){ if (!touched) go(from, true); }, 700);
    }, 1200);
  }

  /* font Be Vietnam Pro tải xong làm rộng các mục: đặt lại cho đúng nếu người xem chưa đụng tới */
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function(){
    if (!touched && cur && saved === null) sc.scrollLeft = target(cur);
    edges();
  });
  window.addEventListener("resize", function(){ edges(); if (cur) center(cur, false); });

  window.RinMenu = { center: function(el){ center(el, true, false); }, edges: edges };
})();
