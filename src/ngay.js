// Ngày lưu dạng YYYY-MM-DD. Mọi phép tính ngày làm theo giờ UTC để không lệch theo múi giờ của máy.
const THU = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];

function hai(n) {
  return String(n).padStart(2, '0');
}

// Hôm nay: lấy biến môi trường HOM_NAY nếu có (scripts/thu.js và test đặt sẵn), không thì lấy ngày của máy.
function homNay() {
  if (process.env.HOM_NAY) return process.env.HOM_NAY;
  const d = new Date();
  return `${d.getFullYear()}-${hai(d.getMonth() + 1)}-${hai(d.getDate())}`;
}

// laNgay('2026-12-18') -> true; laNgay('2026-02-30') -> false; laNgay('18/12/2026') -> false
function laNgay(s) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(s))) return false;
  const d = new Date(s + 'T00:00:00Z');
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
}

// congNgay('2026-12-18', 14) -> '2027-01-01'
function congNgay(s, n) {
  const d = new Date(s + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

// soNgay('2026-12-10', '2026-12-18') -> 8 (số ngày từ ngày thứ nhất tới ngày thứ hai)
function soNgay(tu, den) {
  return Math.round((new Date(den + 'T00:00:00Z') - new Date(tu + 'T00:00:00Z')) / 86400000);
}

// inNgay('2026-12-18') -> '18/12/2026'
function inNgay(s) {
  const [nam, thang, ngay] = s.split('-');
  return `${ngay}/${thang}/${nam}`;
}

// thu('2026-12-18') -> 'T6'
function thu(s) {
  return THU[new Date(s + 'T00:00:00Z').getUTCDay()];
}

module.exports = { homNay, laNgay, congNgay, soNgay, inNgay, thu };
