// Thử lệnh của app trên bản sao dữ liệu: chép data/ ra một thư mục tạm, chạy node src/app.js với lệnh đó,
// in kết quả rồi in dòng "mã thoát N". Dữ liệu thật trong data/ không đổi.
// Hôm nay mặc định là 2026-12-18 (ngày của dữ liệu mẫu); đặt biến môi trường HOM_NAY để đổi.
//
//   node scripts/thu.js <lệnh> [tham số]
//   node scripts/thu.js <lệnh 1> + <lệnh 2>      nhiều lệnh nối bằng dấu + chạy lần lượt trên cùng một bản sao
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const goc = path.join(__dirname, '..');
const thamSo = process.argv.slice(2);
if (!thamSo.length) {
  console.log('Cách dùng: node scripts/thu.js <lệnh> [tham số] [+ <lệnh> [tham số]]...');
  process.exit(1);
}
const dsLenh = [[]];
for (const t of thamSo) {
  if (t === '+') dsLenh.push([]);
  else dsLenh[dsLenh.length - 1].push(t);
}

const banSao = fs.mkdtempSync(path.join(os.tmpdir(), 'mini-project-'));
fs.cpSync(path.join(goc, 'data'), banSao, { recursive: true });
const env = { ...process.env, APP_DATA: banSao, HOM_NAY: process.env.HOM_NAY || '2026-12-18' };
let maCuoi = 0;
try {
  for (const lenh of dsLenh.filter(l => l.length)) {
    if (dsLenh.length > 1) console.log('$ node src/app.js ' + lenh.join(' '));
    const r = spawnSync(process.execPath, [path.join(goc, 'src', 'app.js'), ...lenh], { encoding: 'utf8', env });
    process.stdout.write((r.stdout || '') + (r.stderr || ''));
    console.log('mã thoát ' + r.status);
    maCuoi = r.status;
  }
} finally {
  fs.rmSync(banSao, { recursive: true, force: true });
}
process.exitCode = maCuoi;
