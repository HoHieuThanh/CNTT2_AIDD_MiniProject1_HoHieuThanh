// Đặt lịch phòng họp tầng 3. Chạy: node src/app.js <lệnh> [tham số]
// Hợp đồng các lệnh (kết quả in ra, câu lỗi, mã thoát): docs/hop_dong.md.
const CACH_DUNG = [
  'Cách dùng:',
  '  node src/app.js phong                                                        danh sách phòng',
  '  node src/app.js lich [YYYY-MM-DD]                                            lịch đặt của một ngày',
  '  node src/app.js dat <mã phòng> <ngày> <giờ> <số phút> <số người> <người đặt>  đặt phòng',
  '  node src/app.js huy <mã đặt>                                                 hủy một lịch đặt',
];

// Chạy một lệnh. thamSo: mảng chữ sau "node src/app.js", ví dụ ['lich', '2026-12-21'].
// Trả { ma: mã thoát, dong: các dòng in ra màn hình (console.log), loi: các dòng báo lỗi (console.error) }.
// Chưa làm lệnh nào: lệnh nào cũng trả cách dùng, mã thoát 1.
function chay(thamSo) {
  return { ma: 1, loi: CACH_DUNG };
}

if (require.main === module) {
  const kq = chay(process.argv.slice(2));
  if (kq.dong) console.log(kq.dong.join('\n'));
  if (kq.loi) console.error(kq.loi.join('\n'));
  process.exitCode = kq.ma;
}

module.exports = { chay, CACH_DUNG };
