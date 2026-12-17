// Đặt lịch phòng họp tầng 3. Chạy: node src/app.js <lệnh> [tham số]
// Hợp đồng các lệnh (kết quả in ra, câu lỗi, mã thoát): docs/hop_dong.md.
const { docDuLieu, ghiDuLieu } = require('./kho');
const { homNay, laNgay, inNgay, soNgay } = require('./ngay');
const { chuanHoaMa, thanhPhut, dinhDangGio, kiemTraKhungGio, coTrungGio } = require('./tien_ich');

const CACH_DUNG = [
  'Cách dùng:',
  '  node src/app.js phong                                                        danh sách phòng',
  '  node src/app.js lich [YYYY-MM-DD]                                            lịch đặt của một ngày',
  '  node src/app.js dat <mã phòng> <ngày> <giờ> <số phút> <số người> <người đặt>  đặt phòng',
  '  node src/app.js huy <mã đặt>                                                 hủy một lịch đặt',
  '  node src/app.js trong <ngày> <giờ> <số phút> [số người]                      tìm phòng còn trống',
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

/** Sinh mã đặt mới bằng số lớn nhất đang có cộng 1, đủ 3 chữ số (D009 -> D010). */
function sinhMaDat(dsLich) {
  const lonNhat = dsLich.reduce((max, l) => {
    const so = Number(String(l.ma || '').replace(/\D/g, '')) || 0;
    return Math.max(max, so);
  }, 0);
  return 'D' + String(lonNhat + 1).padStart(3, '0');
}

/** Đặt phòng họp theo đúng 11 bước kiểm lỗi của hợp đồng. */
function lenhDat(thamSo) {
  const nguoiDat = thamSo.slice(5).map(s => String(s).trim()).filter(Boolean).join(' ');
  if (thamSo.length < 6 || !nguoiDat) {
    return {
      ma: 1,
      loi: ['Cách dùng: node src/app.js dat <mã phòng> <ngày> <giờ> <số phút> <số người> <người đặt>'],
    };
  }

  const maPhongNhap = String(thamSo[0]).trim();
  const dsPhong = docDuLieu('phong');
  const phong = dsPhong.find(p => chuanHoaMa(p.ma) === chuanHoaMa(maPhongNhap));
  if (!phong) {
    return { ma: 1, loi: [`Không có phòng ${maPhongNhap}`] };
  }

  const ngay = String(thamSo[1]).trim();
  const gio = String(thamSo[2]).trim();
  const phutStr = String(thamSo[3]).trim();
  const soNguoiStr = String(thamSo[4]).trim();
  const kt = kiemTraKhungGio({ ngay, gio, phutStr, soNguoiStr, nhanNgayQua: 'Không đặt được ngày đã qua' });
  if (kt.loi) {
    return { ma: 1, loi: [kt.loi] };
  }

  if (kt.soNguoi > phong.cho) {
    return { ma: 1, loi: [`Phòng ${phong.ma} ${phong.ten} chỉ có ${phong.cho} chỗ`] };
  }

  const dsLich = docDuLieu('lich_dat');
  const trung = dsLich
    .filter(l => chuanHoaMa(l.phong) === phong.ma && l.ngay === ngay)
    .filter(l => coTrungGio(kt.batDauPhut, kt.soPhut, thanhPhut(l.bat_dau), l.so_phut))
    .sort((a, b) => a.bat_dau.localeCompare(b.bat_dau));

  if (trung.length > 0) {
    const dau = trung[0];
    const ktDau = dinhDangGio(thanhPhut(dau.bat_dau) + dau.so_phut);
    return { ma: 1, loi: [`Trùng lịch ${dau.ma} (${dau.bat_dau}-${ktDau}) của ${dau.nguoi_dat}`] };
  }

  const maMoi = sinhMaDat(dsLich);
  const gioBatDau = dinhDangGio(kt.batDauPhut);
  const gioKetThuc = dinhDangGio(kt.ketThucPhut);
  const banGhi = {
    ma: maMoi,
    phong: phong.ma,
    ngay,
    bat_dau: gioBatDau,
    so_phut: kt.soPhut,
    so_nguoi: kt.soNguoi,
    nguoi_dat: nguoiDat,
  };
  ghiDuLieu('lich_dat', [...dsLich, banGhi]);

  return {
    ma: 0,
    dong: [`Đã đặt ${maMoi}: ${phong.ma} ${phong.ten}, ${inNgay(ngay)} ${gioBatDau}-${gioKetThuc}, ${kt.soNguoi} người`],
  };
}

/** Hủy một lịch đặt theo mã đặt (không cho hủy lịch của ngày đã qua). */
function lenhHuy(thamSo) {
  if (thamSo.length !== 1 || !String(thamSo[0]).trim()) {
    return { ma: 1, loi: ['Cách dùng: node src/app.js huy <mã đặt>'] };
  }

  const maNhap = String(thamSo[0]).trim();
  const dsLich = docDuLieu('lich_dat');
  const viTri = dsLich.findIndex(l => chuanHoaMa(l.ma) === chuanHoaMa(maNhap));
  if (viTri < 0) {
    return { ma: 1, loi: [`Không có lịch đặt ${maNhap}`] };
  }

  const lich = dsLich[viTri];
  if (soNgay(homNay(), lich.ngay) < 0) {
    return { ma: 1, loi: [`Không hủy được lịch đã qua: ${lich.ma}`] };
  }

  ghiDuLieu('lich_dat', dsLich.filter((_, i) => i !== viTri));
  return { ma: 0, dong: [`Đã hủy ${lich.ma}`] };
}

/** Tra cứu các phòng còn trống và đủ chỗ theo ngày, giờ bắt đầu, số phút và số người tùy chọn. */
function lenhTrong(thamSo) {
  if (thamSo.length < 3 || thamSo.length > 4) {
    return { ma: 1, loi: ['Cách dùng: node src/app.js trong <ngày> <giờ> <số phút> [số người]'] };
  }

  const ngay = String(thamSo[0]).trim();
  const gio = String(thamSo[1]).trim();
  const phutStr = String(thamSo[2]).trim();
  const soNguoiStr = thamSo.length === 4 ? String(thamSo[3]).trim() : '1';
  const kt = kiemTraKhungGio({ ngay, gio, phutStr, soNguoiStr, nhanNgayQua: 'Không kiểm tra được ngày đã qua' });
  if (kt.loi) {
    return { ma: 1, loi: [kt.loi] };
  }

  const dsPhong = docDuLieu('phong');
  const dsLichNgay = docDuLieu('lich_dat').filter(l => l.ngay === ngay);
  const phongTrong = dsPhong.filter(p => {
    if (p.cho < kt.soNguoi) return false;
    return !dsLichNgay.some(
      l => chuanHoaMa(l.phong) === chuanHoaMa(p.ma) && coTrungGio(kt.batDauPhut, kt.soPhut, thanhPhut(l.bat_dau), l.so_phut),
    );
  });

  if (!phongTrong.length) {
    return { ma: 0, dong: ['Không còn phòng trống phù hợp'] };
  }
  return {
    ma: 0,
    dong: phongTrong.map(p => `${p.ma} | ${p.ten} | ${p.cho} chỗ`),
  };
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
  if (lenh === 'dat') return lenhDat(con);
  if (lenh === 'huy') return lenhHuy(con);
  if (lenh === 'trong') return lenhTrong(con);
  return { ma: 1, loi: CACH_DUNG };
}

if (require.main === module) {
  const kq = chay(process.argv.slice(2));
  if (kq.dong) console.log(kq.dong.join('\n'));
  if (kq.loi) console.error(kq.loi.join('\n'));
  process.exitCode = kq.ma;
}

module.exports = { chay, CACH_DUNG, lenhPhong, lenhLich, sinhMaDat, lenhDat, lenhHuy, lenhTrong };
