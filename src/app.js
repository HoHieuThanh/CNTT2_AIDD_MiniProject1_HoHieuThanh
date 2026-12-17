// Đặt lịch phòng họp tầng 3. Chạy: node src/app.js <lệnh> [tham số]
// Hợp đồng các lệnh (kết quả in ra, câu lỗi, mã thoát): docs/hop_dong.md.
const { docDuLieu } = require('./kho');
const { homNay, laNgay, inNgay } = require('./ngay');
const { chuanHoaMa, thanhPhut, dinhDangGio } = require('./tien_ich');

const CACH_DUNG = [
  'Cách dùng:',
  '  node src/app.js phong                                                        danh sách phòng',
  '  node src/app.js lich [YYYY-MM-DD]                                            lịch đặt của một ngày',
  '  node src/app.js dat <mã phòng> <ngày> <giờ> <số phút> <số người> <người đặt>  đặt phòng',
  '  node src/app.js huy <mã đặt>                                                 hủy một lịch đặt',
];

/** Liệt kê danh sách phòng theo thứ tự trong phong.json. */
function lenhPhong() {
  const dsPhong = docDuLieu('phong');
  return {
    ma: 0,
    dong: dsPhong.map(p => `${p.ma} | ${p.ten} | ${p.cho} chỗ`),
  };
}

/** Xem lịch đặt của một ngày (mặc định hôm nay), sắp xếp giờ sớm trước rồi theo mã phòng. */
function lenhLich(thamSo) {
  if (thamSo.length > 1) {
    return { ma: 1, loi: ['Cách dùng: node src/app.js lich [YYYY-MM-DD]'] };
  }
  const ngay = thamSo.length === 1 ? String(thamSo[0]).trim() : homNay();
  if (!laNgay(ngay)) {
    return { ma: 1, loi: [`Ngày không hợp lệ: ${ngay}`] };
  }

  const dsPhong = docDuLieu('phong');
  const phongTheoMa = new Map(dsPhong.map(p => [chuanHoaMa(p.ma), p]));
  const dsLich = docDuLieu('lich_dat')
    .filter(l => l.ngay === ngay)
    .sort((a, b) => a.bat_dau.localeCompare(b.bat_dau) || a.phong.localeCompare(b.phong));

  if (!dsLich.length) {
    return { ma: 0, dong: [`Ngày ${inNgay(ngay)} không có lịch đặt`] };
  }

  const dong = dsLich.map(l => {
    const phong = phongTheoMa.get(chuanHoaMa(l.phong));
    const tenPhong = phong ? `${phong.ma} ${phong.ten}` : l.phong;
    const ketThuc = dinhDangGio(thanhPhut(l.bat_dau) + l.so_phut);
    return `${l.ma} | ${tenPhong} | ${l.bat_dau}-${ketThuc} | ${l.nguoi_dat} | ${l.so_nguoi} người`;
  });
  return { ma: 0, dong };
}

// Chạy một lệnh. thamSo: mảng chữ sau "node src/app.js", ví dụ ['lich', '2026-12-21'].
// Trả { ma: mã thoát, dong: các dòng in ra màn hình (console.log), loi: các dòng báo lỗi (console.error) }.
function chay(thamSo) {
  if (!Array.isArray(thamSo) || thamSo.length === 0) {
    return { ma: 1, loi: CACH_DUNG };
  }
  const [lenh, ...con] = thamSo;
  if (lenh === 'phong') return lenhPhong();
  if (lenh === 'lich') return lenhLich(con);
  return { ma: 1, loi: CACH_DUNG };
}

if (require.main === module) {
  const kq = chay(process.argv.slice(2));
  if (kq.dong) console.log(kq.dong.join('\n'));
  if (kq.loi) console.error(kq.loi.join('\n'));
  process.exitCode = kq.ma;
}

module.exports = { chay, CACH_DUNG, lenhPhong, lenhLich };
