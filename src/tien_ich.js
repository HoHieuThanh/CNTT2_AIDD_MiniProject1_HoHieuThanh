// Các hàm tiện ích dùng chung cho chuẩn hóa mã, chuyển đổi giờ và kiểm tra khung giờ hợp lệ.
const { homNay, laNgay, soNgay, inNgay, thu } = require('./ngay');

const GIO_MO_CUA = 8 * 60;
const GIO_DONG_CUA = 18 * 60;

/** Cắt khoảng trắng hai đầu và viết hoa mã phòng / mã đặt. */
function chuanHoaMa(s) {
  return String(s || '').trim().toUpperCase();
}

/** Đổi chuỗi HH:MM (phút 00 hoặc 30) sang tổng số phút trong ngày; sai định dạng trả null. */
function thanhPhut(gioStr) {
  const s = String(gioStr || '').trim();
  if (!/^\d{2}:\d{2}$/.test(s)) return null;
  const [gio, phut] = s.split(':').map(Number);
  if (gio < 0 || gio > 23 || (phut !== 0 && phut !== 30)) return null;
  return gio * 60 + phut;
}

/** Đổi tổng số phút trong ngày thành chuỗi HH:MM. */
function dinhDangGio(tongPhut) {
  const gio = Math.floor(tongPhut / 60);
  const phut = tongPhut % 60;
  return `${String(gio).padStart(2, '0')}:${String(phut).padStart(2, '0')}`;
}

/** Kiểm tra chuỗi có phải số nguyên không âm viết bằng chữ số thuần hay không. */
function docSoNguyen(s) {
  const chu = String(s ?? '').trim();
  if (!/^\d+$/.test(chu)) return null;
  return Number(chu);
}

/** Kiểm tra lần lượt ngày, giờ, số phút, số người, ngày đã qua, thứ và giờ mở cửa. */
function kiemTraKhungGio({ ngay, gio, phutStr, soNguoiStr, nhanNgayQua = 'Không đặt được ngày đã qua' }) {
  if (!laNgay(ngay)) return { loi: `Ngày không hợp lệ: ${ngay}` };

  const batDauPhut = thanhPhut(gio);
  if (batDauPhut === null) {
    return { loi: `Giờ không hợp lệ: ${gio} (cần HH:MM, phút 00 hoặc 30)` };
  }

  const soPhut = docSoNguyen(phutStr);
  if (soPhut === null || soPhut < 30 || soPhut > 240 || soPhut % 30 !== 0) {
    return { loi: `Số phút không hợp lệ: ${phutStr} (bội của 30, từ 30 đến 240)` };
  }

  const soNguoi = docSoNguyen(soNguoiStr);
  if (soNguoi === null || soNguoi < 1) {
    return { loi: `Số người không hợp lệ: ${soNguoiStr}` };
  }

  if (soNgay(homNay(), ngay) < 0) {
    return { loi: `${nhanNgayQua}: ${inNgay(ngay)}` };
  }

  const tenThu = thu(ngay);
  if (tenThu === 'T7' || tenThu === 'CN') {
    return { loi: 'Phòng chỉ mở thứ Hai đến thứ Sáu' };
  }

  const ketThucPhut = batDauPhut + soPhut;
  if (batDauPhut < GIO_MO_CUA || ketThucPhut > GIO_DONG_CUA) {
    return { loi: 'Ngoài giờ mở cửa 08:00-18:00' };
  }

  return { batDauPhut, soPhut, ketThucPhut, soNguoi };
}

/** Hai khoảng [bd1, bd1+phut1) và [bd2, bd2+phut2) có chồng giờ nhau không (sát biên không tính trùng). */
function coTrungGio(bd1, phut1, bd2, phut2) {
  return bd1 < bd2 + phut2 && bd2 < bd1 + phut1;
}

module.exports = {
  chuanHoaMa,
  thanhPhut,
  dinhDangGio,
  kiemTraKhungGio,
  coTrungGio,
};
