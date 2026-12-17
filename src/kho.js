// Đọc, ghi tệp JSON của thư mục dữ liệu. Mặc định là data/; biến môi trường APP_DATA đổi sang thư mục khác
// (scripts/thu.js và bộ test hợp đồng dùng bản sao trong thư mục tạm, nên dữ liệu thật trong data/ không đổi).
const fs = require('fs');
const path = require('path');

function thuMucDuLieu() {
  return process.env.APP_DATA || path.join(__dirname, '..', 'data');
}

// docDuLieu('ten_tep') -> nội dung tệp data/ten_tep.json (mảng)
function docDuLieu(ten) {
  return JSON.parse(fs.readFileSync(path.join(thuMucDuLieu(), ten + '.json'), 'utf8'));
}

// ghiDuLieu('ten_tep', mang): ghi đè cả tệp, thụt lề 2 dấu cách, có dòng trống cuối tệp.
function ghiDuLieu(ten, duLieu) {
  fs.writeFileSync(path.join(thuMucDuLieu(), ten + '.json'), JSON.stringify(duLieu, null, 2) + '\n');
}

module.exports = { docDuLieu, ghiDuLieu };
