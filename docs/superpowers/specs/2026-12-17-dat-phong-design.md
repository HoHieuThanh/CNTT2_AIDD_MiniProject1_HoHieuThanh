# Thiết kế ứng dụng đặt lịch phòng họp tầng 3 (`dat-phong`)

Người duyệt: Sinh viên · Trạng thái: đã duyệt

## User story

Là chị Thảo (lễ tân tầng 3), mình muốn quản lý danh sách phòng, xem lịch, đặt, hủy và tra cứu nhanh phòng họp còn trống theo khung giờ và số người, để tránh trùng lịch đặt qua nhóm chat và trả lời ngay khi có người hỏi.

## Tổng quan thiết kế

- Bốn lệnh hợp đồng (`phong`, `lich`, `dat`, `huy`) giữ nguyên quy định, định dạng đầu ra, thứ tự kiểm lỗi và mã thoát theo `docs/hop_dong.md`.
- Lệnh mới (phần mở): `trong <ngày> <giờ> <số phút> [số người]` dùng để tra cứu nhanh các phòng họp tầng 3 còn trống và đủ chỗ trong khung giờ yêu cầu, không thay đổi dữ liệu.
- Kiến trúc `src/app.js`: tách thành các hàm thuần theo từng lệnh và các hàm dùng chung (chuẩn hóa mã, chuyển đổi giờ `HH:MM` sang phút, kiểm tra thứ tự ngày/giờ/phút hợp lệ, kiểm tra trùng khoảng giờ), đọc/ghi qua `docDuLieu` và `ghiDuLieu` của `src/kho.js`, lấy ngày hiện tại qua `homNay()` của `src/ngay.js`.

## Chi tiết lệnh mới `trong`

- Cú pháp: `node src/app.js trong <ngày> <giờ> <số phút> [số người]`
- Tham số `[số người]` là tùy chọn; nếu không truyền mặc định kiểm tra từ `1` người trở lên.
- Thành công (`mã thoát 0`):
  - Lọc các phòng trong `phong.json` (giữ đúng thứ tự trong tệp) thỏa mãn: `cho >= soNguoi` và không có lịch nào trong `lich_dat.json` cùng ngày bị chồng giờ với khoảng `[batDau, batDau + soPhut)`. Hai lịch sát nhau tại biên (ví dụ kết thúc `10:00` và bắt đầu `10:00`) không tính trùng.
  - Nếu có ít nhất 1 phòng: in từng phòng theo định dạng `<mã> | <tên> | <số chỗ> chỗ`.
  - Nếu không có phòng nào: in một dòng `Không còn phòng trống phù hợp` (không gợi ý giờ hay ngày khác).
- Thứ tự kiểm lỗi (`console.error`, `mã thoát 1`, dữ liệu không đổi):
  1. Thiếu tham số (< 3) hoặc dư (> 4): `Cách dùng: node src/app.js trong <ngày> <giờ> <số phút> [số người]`
  2. Ngày sai dạng hoặc không có thật: `Ngày không hợp lệ: <ngày>`
  3. Giờ sai dạng hoặc phút khác `00`, `30`: `Giờ không hợp lệ: <giờ> (cần HH:MM, phút 00 hoặc 30)`
  4. Số phút sai (không phải bội của 30 từ 30 đến 240): `Số phút không hợp lệ: <số phút> (bội của 30, từ 30 đến 240)`
  5. Số người (khi có truyền) không phải số nguyên >= 1: `Số người không hợp lệ: <số người>`
  6. Ngày trước hôm nay: `Không kiểm tra được ngày đã qua: <dd/mm/yyyy>`
  7. Thứ Bảy hoặc Chủ nhật: `Phòng chỉ mở thứ Hai đến thứ Sáu`
  8. Bắt đầu trước `08:00` hoặc kết thúc sau `18:00`: `Ngoài giờ mở cửa 08:00-18:00`

## Các cách đã cân nhắc

- **Tham số số người bắt buộc hay tùy chọn**: Chọn `[số người]` là tùy chọn (mặc định `1`) vì chị Thảo cho biết người hỏi thường nói ngày, giờ, thời lượng và "có khi nói cả bao nhiêu người".
- **Khi không còn phòng trống**: Chọn chỉ in `Không còn phòng trống phù hợp` với mã thoát 0 thay vì gợi ý khung giờ khác hoặc báo mã lỗi 1, đúng với yêu cầu "đừng gợi ý giờ khác, rối lắm" và nhất quán với lệnh `lich` khi ngày không có lịch.
- **Định dạng dòng phòng trống**: Dùng chung `<mã> | <tên> | <số chỗ> chỗ` như lệnh `phong` để giao diện CLI đồng nhất, dễ đọc.

## Tiêu chí chấp nhận

1. Lệnh `node scripts/thu.js phong` in ra `R301 | Sen | 4 chỗ`, `R302 | Mai | 8 chỗ`, `R303 | Đào | 12 chỗ`, mã thoát 0.
2. Lệnh `node scripts/thu.js lich 2026-12-21` in ra `D004 | R301 Sen | 09:00-10:00 | Khánh | 4 người`, `D005 | R302 Mai | 09:30-10:30 | Vy | 5 người`, `D008 | R301 Sen | 10:00-10:30 | Long | 2 người`, `D006 | R302 Mai | 13:00-13:30 | Thảo | 2 người`, mã thoát 0.
3. Lệnh `node scripts/thu.js lich` lấy hôm nay 18/12/2026, in ra `D002 | R302 Mai | 08:30-10:00 | Thảo | 6 người` và `D003 | R303 Đào | 14:00-16:00 | Quân | 10 người`, mã thoát 0.
4. Lệnh `node scripts/thu.js lich 2026-12-19` in ra `Ngày 19/12/2026 không có lịch đặt`, mã thoát 0.
5. Lệnh `node scripts/thu.js lich 2026-02-30` báo lỗi `Ngày không hợp lệ: 2026-02-30`, mã thoát 1.
6. Lệnh `node scripts/thu.js dat r302 2026-12-21 10:30 60 5 Hà + lich 2026-12-21` in ra `Đã đặt D010: R302 Mai, 21/12/2026 10:30-11:30, 5 người` và `D010 | R302 Mai | 10:30-11:30 | Hà | 5 người`, mã thoát 0.
7. Lệnh `node scripts/thu.js dat R302 2026-12-22 14:00 60 3 Nguyễn Văn An + lich 2026-12-22` nhận người đặt nhiều chữ, in ra `Đã đặt D010: R302 Mai, 22/12/2026 14:00-15:00, 3 người` và `D010 | R302 Mai | 14:00-15:00 | Nguyễn Văn An | 3 người`, mã thoát 0.
8. Lệnh `node scripts/thu.js dat R301 2026-12-21 09:30 60 3 Hà` báo lỗi `Trùng lịch D004 (09:00-10:00) của Khánh`, mã thoát 1.
9. Lệnh `node scripts/thu.js dat R301 2026-12-22 09:00 60 6 Hà` báo lỗi `Phòng R301 Sen chỉ có 4 chỗ`, mã thoát 1.
10. Lệnh `node scripts/thu.js dat R301 2026-12-17 09:00 60 10 Hà` kiểm ngày đã qua trước quá số chỗ, báo lỗi `Không đặt được ngày đã qua: 17/12/2026`, mã thoát 1.
11. Lệnh `node scripts/thu.js dat R301 2026-12-19 09:00 60 2 Hà` báo lỗi `Phòng chỉ mở thứ Hai đến thứ Sáu`, mã thoát 1.
12. Lệnh `node scripts/thu.js dat R303 2026-12-22 17:30 60 4 Hà` báo lỗi `Ngoài giờ mở cửa 08:00-18:00`, mã thoát 1.
13. Lệnh `node scripts/thu.js dat R399 2026-12-30 09:00 60 2 Hà` báo lỗi `Không có phòng R399`, mã thoát 1.
14. Lệnh `node scripts/thu.js huy d005` in ra `Đã hủy D005`, mã thoát 0.
15. Lệnh `node scripts/thu.js huy d099` in lại đúng mã người dùng gõ và báo lỗi `Không có lịch đặt d099`, mã thoát 1.
16. Lệnh `node scripts/thu.js huy D001` báo lỗi `Không hủy được lịch đã qua: D001`, mã thoát 1.
17. Lệnh `node scripts/thu.js trong 2026-12-21 09:30 60` in ra `R303 | Đào | 12 chỗ`, mã thoát 0.
18. Lệnh `node scripts/thu.js trong 2026-12-18 14:00 60` kiểm tra ngày hôm nay, in ra `R301 | Sen | 4 chỗ` và `R302 | Mai | 8 chỗ`, mã thoát 0.
19. Lệnh `node scripts/thu.js trong 2026-12-21 10:30 60` sát giờ kết thúc lịch trước, in ra `R301 | Sen | 4 chỗ`, `R302 | Mai | 8 chỗ`, `R303 | Đào | 12 chỗ`, mã thoát 0.
20. Lệnh `node scripts/thu.js trong 2026-12-21 17:00 60` kết thúc đúng 18:00 vẫn hợp lệ, in ra `R301 | Sen | 4 chỗ`, `R302 | Mai | 8 chỗ`, `R303 | Đào | 12 chỗ`, mã thoát 0.
21. Lệnh `node scripts/thu.js trong 2026-12-21 14:00 60 6` in ra `R302 | Mai | 8 chỗ` và `R303 | Đào | 12 chỗ`, mã thoát 0.
22. Lệnh `node scripts/thu.js trong 2026-12-21 14:00 60 15` in ra `Không còn phòng trống phù hợp`, mã thoát 0.
23. Lệnh `node scripts/thu.js trong 2026-12-21 09:15 60` báo lỗi `Giờ không hợp lệ: 09:15 (cần HH:MM, phút 00 hoặc 30)`, mã thoát 1.
24. Lệnh `node scripts/thu.js trong 2026-12-19 09:00 60` báo lỗi `Phòng chỉ mở thứ Hai đến thứ Sáu`, mã thoát 1.
25. Lệnh `node scripts/thu.js trong 2026-12-21 17:30 60` báo lỗi `Ngoài giờ mở cửa 08:00-18:00`, mã thoát 1.
26. Lệnh `node scripts/thu.js trong 2026-12-17 09:00 60` báo lỗi `Không kiểm tra được ngày đã qua: 17/12/2026`, mã thoát 1.

## Ngoài phạm vi

- Chưa hỗ trợ quản lý hoặc tìm phòng ở tầng 5 hay các tầng khác ngoài danh sách trong `data/phong.json`.
- Lệnh `trong` chỉ trả lời danh sách phòng trống hoặc thông báo hết phòng, không tự động gợi ý khung giờ hoặc ngày thay thế.
- Lệnh `trong` chỉ phục vụ tra cứu, không tự động tạo lịch đặt mới thay cho lệnh `dat`.
