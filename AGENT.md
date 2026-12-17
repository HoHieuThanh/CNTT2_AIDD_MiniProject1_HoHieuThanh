# Quy ước làm việc: dat-phong (Đặt lịch phòng họp tầng 3)

## Lệnh
- `npm test`: chạy bộ test hợp đồng trong `test/hop_dong.test.js` (Node test runner, dùng bản sao `data/`).
- `node scripts/thu.js phong`: chạy thử lệnh `phong` trên bản sao dữ liệu (`HOM_NAY=2026-12-18`), không đổi `data/`.
- `node scripts/thu.js lich 2026-12-21`: chạy thử xem lịch đặt ngày 21/12/2026 trên bản sao dữ liệu.
- `node scripts/thu.js trong 2026-12-21 09:30 60`: chạy thử lệnh `trong` tìm phòng còn trống đủ chỗ.
- `node src/app.js <lệnh> [tham số]`: điểm vào chính của ứng dụng CLI.

## Cấu trúc thư mục
- `src/app.js`: xử lý tham số dòng lệnh, xuất hàm `chay(thamSo)` trả `{ ma, dong, loi }` và `CACH_DUNG`.
- `src/kho.js`: đọc/ghi JSON qua `docDuLieu(ten)` và `ghiDuLieu(ten, duLieu)` (hỗ trợ biến môi trường `APP_DATA`).
- `src/ngay.js`: tiện ích xử lý ngày UTC (`homNay`, `laNgay`, `congNgay`, `soNgay`, `inNgay`, `thu`, hỗ trợ `HOM_NAY`).
- `data/phong.json`, `data/lich_dat.json`: dữ liệu thật danh sách phòng (Sen, Mai, Đào) và lịch đặt mẫu.
- `docs/hop_dong.md`: hợp đồng cố định mô tả định dạng lệnh, kết quả in ra, thứ tự kiểm lỗi và mã thoát.
- `scripts/thu.js`: script chạy thử nhiều lệnh nối bằng `+` trên bản sao tạm của `data/`.
- `test/hop_dong.test.js`: bộ 20 ca kiểm thử hợp đồng gốc.

## Quy ước code
- Dùng Node.js thuần, cú pháp CommonJS (`require` / `module.exports`), không phụ thuộc thư viện ngoài.
- Mọi thao tác đọc/ghi JSON bắt buộc gọi `docDuLieu` và `ghiDuLieu` từ `src/kho.js`, không đọc/ghi trực tiếp `data/`.
- Lấy ngày hiện tại qua `homNay()` và tính toán ngày theo hàm trong `src/ngay.js` để tránh lệch múi giờ.
- Câu in ra thành công (`console.log`, mã thoát 0) và câu báo lỗi (`console.error`, mã thoát 1) phải khớp từng chữ và đúng thứ tự kiểm lỗi trong `docs/hop_dong.md`.
- Lệnh không hợp lệ hoặc thiếu lệnh in khối `Cách dùng:` ra `console.error` với mã thoát 1; khi lỗi không được thay đổi dữ liệu.
- Mã phòng, mã đặt nhận vào không phân biệt hoa thường và bỏ khoảng trắng hai đầu; khi in thành công dùng mã chuẩn trong dữ liệu.

## Không được làm
- Không sửa tay các tệp trong `data/`.
- Không sửa `docs/hop_dong.md`, `test/hop_dong.test.js`, `scripts/thu.js`, hoặc `package.json`.
- Không chạy `npm install` hay cài đặt thêm gói npm nào.
- Không tự ý chạy `git commit` khi chưa kiểm tra kết quả lệnh và diff; mỗi thay đổi chỉ phục vụ đúng task hiện tại.
