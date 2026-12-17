// Bộ test hợp đồng của đề "Đặt lịch phòng họp" (người soạn viết, KHÔNG sửa tệp này: bộ chấm dùng bản gốc).
// Mỗi ca chạy node src/app.js trên một bản sao mới của data/ (dữ liệu thật không đổi), hôm nay là 2026-12-18.
// Ca có nhiều lệnh thì chạy lần lượt trên cùng bản sao, chỉ so kết quả của lệnh cuối.
// Chạy: npm test   hoặc   node --test test/hop_dong.test.js
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const GOC = path.join(__dirname, '..');
const APP = path.join(GOC, 'src', 'app.js');

function dong(chu) {
  const d = String(chu || '').replace(/\r\n/g, '\n').split('\n').map(x => x.trimEnd());
  while (d.length && d[d.length - 1] === '') d.pop();
  return d;
}
function chayChuoi(dsLenh, homNay) {
  const banSao = fs.mkdtempSync(path.join(os.tmpdir(), 'hop-dong-'));
  fs.cpSync(path.join(GOC, 'data'), banSao, { recursive: true });
  const env = { ...process.env, APP_DATA: banSao, HOM_NAY: homNay || '2026-12-18' };
  try {
    let r;
    for (const lenh of dsLenh) r = spawnSync(process.execPath, [APP, ...lenh], { encoding: 'utf8', env, timeout: 20000 });
    return { ma: r.status, ra: dong(r.stdout), loi: dong(r.stderr) };
  } finally {
    fs.rmSync(banSao, { recursive: true, force: true });
  }
}
// ra: các dòng in ra đúng từng chữ, mã thoát 0. loi: một dòng báo lỗi (console.error), không in gì ra, mã thoát 1.
// cachDung: dòng báo lỗi đầu tiên là "Cách dùng:", mã thoát 1.
function kiem(ca) {
  const r = chayChuoi(ca.lenh, ca.homNay);
  if (ca.ra) {
    assert.deepStrictEqual(r.ra, ca.ra);
    assert.strictEqual(r.ma, 0);
  } else {
    assert.deepStrictEqual(r.ra, [], 'lỗi phải in bằng console.error, không in ra màn hình');
    if (ca.cachDung) assert.strictEqual(r.loi[0], 'Cách dùng:');
    else assert.deepStrictEqual(r.loi, [ca.loi]);
    assert.strictEqual(r.ma, 1);
  }
}

const LICH_21 = [
  'D004 | R301 Sen | 09:00-10:00 | Khánh | 4 người',
  'D005 | R302 Mai | 09:30-10:30 | Vy | 5 người',
  'D008 | R301 Sen | 10:00-10:30 | Long | 2 người',
  'D006 | R302 Mai | 13:00-13:30 | Thảo | 2 người',
];
const CA = [
  { ten: 'phong: danh sách phòng', lenh: [['phong']], ra: ['R301 | Sen | 4 chỗ', 'R302 | Mai | 8 chỗ', 'R303 | Đào | 12 chỗ'] },
  { ten: 'lich: lịch đặt của ngày, sớm trước', lenh: [['lich', '2026-12-21']], ra: LICH_21 },
  { ten: 'lich: ngày không có lịch đặt', lenh: [['lich', '2026-12-19']], ra: ['Ngày 19/12/2026 không có lịch đặt'] },
  { ten: 'lich: ngày không hợp lệ', lenh: [['lich', '2026-02-30']], loi: 'Ngày không hợp lệ: 2026-02-30' },
  { ten: 'dat: đặt phòng, sát giờ kết thúc của lịch khác vẫn được', lenh: [['dat', 'R302', '2026-12-21', '10:30', '60', '5', 'Hà']],
    ra: ['Đã đặt D010: R302 Mai, 21/12/2026 10:30-11:30, 5 người'] },
  { ten: 'dat: lịch đặt được ghi lại', lenh: [['dat', 'R302', '2026-12-21', '10:30', '60', '5', 'Hà'], ['lich', '2026-12-21']],
    ra: [...LICH_21.slice(0, 3), 'D010 | R302 Mai | 10:30-11:30 | Hà | 5 người', LICH_21[3]] },
  { ten: 'dat: trùng lịch', lenh: [['dat', 'R301', '2026-12-21', '09:30', '60', '3', 'Hà']], loi: 'Trùng lịch D004 (09:00-10:00) của Khánh' },
  { ten: 'dat: quá số chỗ', lenh: [['dat', 'R301', '2026-12-22', '09:00', '60', '6', 'Hà']], loi: 'Phòng R301 Sen chỉ có 4 chỗ' },
  { ten: 'dat: ngày đã qua', lenh: [['dat', 'R301', '2026-12-17', '15:00', '60', '2', 'Hà']], loi: 'Không đặt được ngày đã qua: 17/12/2026' },
  { ten: 'dat: thứ Bảy', lenh: [['dat', 'R301', '2026-12-19', '09:00', '60', '2', 'Hà']], loi: 'Phòng chỉ mở thứ Hai đến thứ Sáu' },
  { ten: 'dat: kết thúc sau 18:00', lenh: [['dat', 'R303', '2026-12-22', '17:30', '60', '4', 'Hà']], loi: 'Ngoài giờ mở cửa 08:00-18:00' },
  { ten: 'dat: giờ không đúng phút 00 hoặc 30', lenh: [['dat', 'R301', '2026-12-22', '09:15', '60', '2', 'Hà']], loi: 'Giờ không hợp lệ: 09:15 (cần HH:MM, phút 00 hoặc 30)' },
  { ten: 'dat: số phút không hợp lệ', lenh: [['dat', 'R301', '2026-12-22', '09:00', '45', '2', 'Hà']], loi: 'Số phút không hợp lệ: 45 (bội của 30, từ 30 đến 240)' },
  { ten: 'dat: không có phòng', lenh: [['dat', 'R399', '2026-12-22', '09:00', '60', '2', 'Hà']], loi: 'Không có phòng R399' },
  { ten: 'dat: thiếu tham số', lenh: [['dat', 'R301', '2026-12-22', '09:00']], loi: 'Cách dùng: node src/app.js dat <mã phòng> <ngày> <giờ> <số phút> <số người> <người đặt>' },
  { ten: 'huy: hủy lịch đặt', lenh: [['huy', 'D005']], ra: ['Đã hủy D005'] },
  { ten: 'huy: lịch đã qua', lenh: [['huy', 'D001']], loi: 'Không hủy được lịch đã qua: D001' },
  { ten: 'huy: không có lịch đặt', lenh: [['huy', 'D099']], loi: 'Không có lịch đặt D099' },
  { ten: 'không gõ lệnh: in cách dùng', lenh: [[]], cachDung: true },
  { ten: 'lệnh lạ: in cách dùng', lenh: [['xoa-het']], cachDung: true },
];

for (const ca of CA) test(ca.ten, () => kiem(ca));
