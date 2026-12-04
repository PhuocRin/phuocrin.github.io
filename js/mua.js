/* Giao diện theo mùa của phuocrin.com: chỗ DUY NHẤT giữ lịch và công tắc của các giao diện.
   Mỗi trang chỉ gắn file này trong <head>. File xem hôm nay (giờ Việt Nam) đang ở mùa nào rồi chỉ tải CSS và JS
   của giao diện đó; ngày thường không tải gì thêm, nên web không chậm đi.
   Lịch hiện tại (đến hết ngày ghi ở cột "đến", giờ VN):
     Noel 20/11 → 27/12 (mỗi năm) → Tết Dương lịch 28/12/2026 → 3/1/2027 → Tết Nguyên Đán 4/1 → 15/2/2027 (mùng 10) → giao diện thường.
   TẮT GẤP: đổi TAT thành true (tắt hết), hoặc đổi số 0 cuối dòng của một giao diện thành 1 (chỉ tắt giao diện đó).
   Xem thử: ?giaodien=noel | duong | am | thuong; giả như đang ở một ngày: ?ngay=2027-02-06. Link cũ ?noel=1 / ?noel=0 vẫn chạy.
   Sửa CSS/JS của giao diện nào thì tăng số v của giao diện đó (và v của file này trong 7 trang nếu sửa file này). */
(function () {
  var TAT = false;
  var MUA = [
    /* tên,   từ,           đến,          file,      v,  tắt riêng (1 = tắt) */
    ["noel",  "11-20",      "12-27",      "noel",    5,  0], /* tháng-ngày: lặp lại mỗi năm */
    ["duong", "2026-12-28", "2027-01-03", "nam-moi", 5,  0],
    ["am",    "2027-01-04", "2027-02-15", "tet",     15, 0]
  ];
  var P = location.search, G = (/[?&]giaodien=([a-z]+)/.exec(P) || [])[1], q = /[?&]noel=([01])/.exec(P);
  var THAT = new Date(Date.now() + 252e5).toISOString().slice(0, 10); /* hôm nay theo giờ VN (UTC+7) */
  var NGAY = (/[?&]ngay=(\d{4}-\d\d-\d\d)/.exec(P) || [])[1] || THAT;
  if (!G && q) G = q[1] === "1" ? "noel" : "thuong";
  var chon = null;
  for (var i = 0; i < MUA.length; i++) {
    var m = MUA[i], d = m[1].length === 5 ? NGAY.slice(5) : NGAY;
    if (G ? G === m[0] : !TAT && !m[5] && d >= m[1] && d <= m[2]) { chon = m; break; }
  }
  if (!chon) return;
  window.RinMua = { ten: chon[0], ngay: NGAY, that: THAT };
  /* document.write để CSS và JS của giao diện chặn vẽ trang như thẻ viết sẵn: trang hiện ra là đã đúng màu, không nháy màu cũ. */
  document.write('<link rel="stylesheet" href="/css/' + chon[3] + '.css?v=' + chon[4] + '"><script src="/js/' + chon[3] + '.js?v=' + chon[4] + '"><\/script>');
})();
