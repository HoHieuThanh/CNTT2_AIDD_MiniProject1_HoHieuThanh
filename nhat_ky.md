# Nhật ký Mini project 1

Đề đã chọn (`thu-vien`, `chi-tieu` hoặc `dat-phong`): `dat-phong`
Phiên bản Claude Code (`claude --version`): Thay bằng Antigravity
Superpowers (tên và phiên bản plugin đã cài ở buổi 8): Không dùng
Hết lượt dùng (nếu có, ghi từ lượt nào, phần nào tự làm): Không

## 1. Nhật ký làm việc với agent (AI-2)

Mỗi lượt gửi cho agent một dòng, đánh số 1, 2, 3... theo thứ tự gửi. Cột Bước ghi `Brainstorm`, `Plan` hoặc `Task k` (ví dụ `Task 3`). Cột "Agent đáp" tóm tắt câu agent hỏi (giữ dấu ?), điều agent đề xuất, hoặc việc agent đã làm (tệp nào, lệnh nào, kết quả agent báo). Cột "Quyết định chốt" ghi điều đã chốt sau lượt đó (để trống nếu chưa chốt gì).

| Lượt | Bước | Mình gửi gì (tóm tắt) | Agent đáp: hỏi gì, đề xuất gì, làm gì | Quyết định chốt |
|---|---|---|---|---|
| 1 | Brainstorm | Mở brainstorm cho đề `dat-phong` với hợp đồng và tệp quy ước | Đọc `docs/hop_dong.md`, hỏi tham số người dùng cần nhập cho lệnh tìm phòng trống là gì? | Lệnh mới cần ngày, giờ bắt đầu, thời lượng, và tùy chọn số người |
| 2 | Brainstorm | Nói rõ tham số gồm ngày, giờ bắt đầu, số phút và tùy chọn số người | Đề xuất lệnh `trong` chỉ liệt kê phòng trống, hỏi có tự động đặt luôn không? | Lệnh `trong` chỉ tra cứu phòng trống đủ chỗ, đặt vẫn dùng `dat` |
| 3 | Brainstorm | Chốt chỉ xem phòng trống đủ chỗ, không đặt luôn | Hỏi khi người dùng nhập giờ ngoài giờ mở cửa hoặc thứ Bảy thì xử lý thế nào? | Kiểm lỗi giống hệt lệnh `dat` (thứ Bảy/CN, ngoài 08:00-18:00) |
| 4 | Brainstorm | Yêu cầu báo lỗi giống hệt lúc đặt phòng | Hỏi khi không còn phòng nào trống thì có cần gợi ý khung giờ khác không, và có tính phòng tầng 5 chưa? | Không còn phòng thì báo không còn, không gợi ý giờ khác; tầng 5 ngoài phạm vi |
| 5 | Brainstorm | Chốt không gợi ý giờ khác, chưa tính tầng 5, yêu cầu viết spec | Tổng hợp yêu cầu và viết tài liệu thiết kế vào `docs/superpowers/specs/2026-12-17-dat-phong-design.md` | Chốt thiết kế lệnh `trong` và 19 tiêu chí chấp nhận trong spec |
| 6 | Plan | Yêu cầu đọc spec đã duyệt và `docs/hop_dong.md` để lập plan | Đọc lại spec và hợp đồng, lập plan 5 task nhỏ lưu tại `docs/superpowers/plans/2026-12-17-dat-phong.md` | Chốt plan 5 task với thứ tự phụ thuộc và lệnh kiểm từng tiêu chí |
| 7 | Task 1 | Yêu cầu làm Task 1 trong plan `docs/superpowers/plans/2026-12-17-dat-phong.md` | Tạo `src/tien_ich.js`, chạy 2 lệnh kiểm `Run:` của Task 1 (`R302 570 09:30 false` và `null true`) | Hoàn thành module tiện ích dùng chung, không sửa `data/` |
| 8 | Task 2 | Yêu cầu làm Task 2 trong plan `docs/superpowers/plans/2026-12-17-dat-phong.md` | Cài đặt `lenhPhong` và `lenhLich` trong `src/app.js`, chạy 5 lệnh `Run:` và `npm test` | Lệnh `phong` và `lich` khớp hợp đồng, 6/20 ca `npm test` qua |
| 9 | Task 3 | Yêu cầu làm Task 3 trong plan `docs/superpowers/plans/2026-12-17-dat-phong.md` | Cài đặt `sinhMaDat` và `lenhDat` trong `src/app.js`, chạy 8 lệnh `Run:` và `npm test` | Lệnh `dat` qua đủ 11 bước kiểm lỗi, 17/20 ca `npm test` qua |
| 10 | Task 4 | Yêu cầu làm Task 4 trong plan `docs/superpowers/plans/2026-12-17-dat-phong.md` | Cài đặt `lenhHuy` trong `src/app.js`, chạy 3 lệnh `huy` và `npm test` | Lệnh `huy` khớp hợp đồng, toàn bộ 20/20 ca `npm test` qua |
| 11 | Task 5 | Yêu cầu làm Task 5 trong plan `docs/superpowers/plans/2026-12-17-dat-phong.md` | Cài đặt `lenhTrong` trong `src/app.js`, thêm ví dụ vào `AGENT.md`, chạy 10 lệnh `trong` và `npm test` | Lệnh `trong` khớp spec, toàn bộ 20/20 ca `npm test` qua |

## 2. Duyệt spec và plan (AI-0)

Mỗi chỗ đã đọc kỹ khi duyệt là một dòng: chỗ giữ nguyên vì đúng, chỗ tự sửa hoặc thêm. Cột Tài liệu ghi `Spec` hoặc `Plan`. Quyết định ghi `Giữ`, `Sửa` hoặc `Loại bỏ`. Lý do dẫn hợp đồng, dữ liệu hoặc lệnh đã chạy.

| STT | Tài liệu | Chỗ | Quyết định | Lý do |
|---|---|---|---|---|
| 1 | Spec | User story và thiết kế lệnh mới `trong` | Giữ | Khớp yêu cầu chị Thảo trong `starter/yeu_cau/dat-phong.md`: chỉ tra cứu phòng trống đủ chỗ, không đặt hộ và không gợi ý giờ khác. |
| 2 | Spec | Tiêu chí chấp nhận của `dat` và `huy` | Sửa | Bổ sung ca biên theo `docs/hop_dong.md`: thứ tự kiểm lỗi (ngày đã qua trước quá số chỗ), người đặt nhiều chữ (`Nguyễn Văn An`), và báo `Không có lịch đặt d099` đúng chữ gõ. |
| 3 | Spec | Tiêu chí chấp nhận của lệnh `trong` | Sửa | Bổ sung ca biên sát giờ kết thúc `10:30`, kết thúc đúng `18:00`, tra cứu ngày hôm nay `2026-12-18` và lỗi giờ `09:15`. |
| 4 | Spec | Mục `Ngoài phạm vi` | Giữ | Ghi đủ 3 giới hạn: chưa tính phòng tầng 5, không gợi ý giờ khác, và lệnh `trong` không tự động đặt phòng. |
| 5 | Plan | Đường dẫn `**Spec:**` và thứ tự phụ thuộc 5 task | Giữ | Trỏ đúng `docs/superpowers/specs/2026-12-17-dat-phong-design.md`, Task 1 tạo `src/tien_ich.js` làm nền cho Task 2–5, không bước nào sửa `data/` hay tự commit. |
| 6 | Plan | Lệnh kiểm `Run:` và `Expected:` của 5 task | Sửa | Bổ sung đầy đủ từng cặp `Run:`/`Expected:` khớp toàn bộ 26 tiêu chí trong spec (thêm kiểm chứng `dat` người đặt nhiều chữ, thứ tự lỗi, `huy d099`, và 10 ca `trong`) cùng `npm test` ở Task 4 và Task 5. |

## 3. Kiểm từng task (AI-0)

Mỗi task của plan một dòng, ghi sau khi đã tự chạy lệnh kiểm và đọc diff, trước khi commit task đó. Cột Commit ghi 7 ký tự đầu mã commit `Task k` (`git log --oneline`). Cột Ai làm ghi `Agent` hoặc `Tự làm` (khi hết lượt). Cột Lệnh kiểm ghi lệnh đã chạy trong dấu `` ` ``. Quyết định ghi `Giữ` (nhận bản agent), `Sửa` (sửa tay hoặc gửi một lượt `Còn lỗi:`) hoặc `Loại bỏ` (bỏ phần agent làm thừa hoặc sai). Ghi chú nói đã sửa gì, bỏ gì, vì sao.

| Task | Commit | Ai làm | Lệnh kiểm đã chạy | Kết quả | Quyết định | Ghi chú |
|---|---|---|---|---|---|---|
| Task 1 | `b18f7fc` | Agent | `node -e "const u = require('./src/tien_ich'); console.log(u.chuanHoaMa(' r302 '), u.thanhPhut('09:30'), u.dinhDangGio(570), u.coTrungGio(540,60,600,30))"` | In `R302 570 09:30 false`, ca thứ hai in `null true`, `npm test` 2/20 ca qua | Giữ | Đã đọc `src/tien_ich.js`: đúng hợp đồng, chưa sửa `src/app.js` hay `data/`. |
| Task 2 | `7e9910a` | Agent | `node scripts/thu.js phong`, `node scripts/thu.js lich 2026-12-21`, `node scripts/thu.js lich`, `node scripts/thu.js lich 2026-12-19`, `node scripts/thu.js lich 2026-02-30`, `npm test` | Cả 5 lệnh `Run:` khớp `Expected:`, `npm test` tăng lên 6/20 ca qua | Giữ | Đã đọc `git diff`: sắp xếp lịch đúng giờ sớm trước rồi theo mã phòng, `data/` nguyên vẹn. |
| Task 3 | `efe2b6e` | Agent | `node scripts/thu.js dat r302 2026-12-21 10:30 60 5 Hà + lich 2026-12-21`, 7 lệnh `dat` còn lại, `npm test` | Cả 8 lệnh `Run:` khớp `Expected:`, `npm test` đạt 17/20 ca qua | Giữ | Đã đọc `git diff`: kiểm tra đủ 11 bước lỗi theo hợp đồng, giữ nguyên `data/`. |
| Task 4 | `205db8c` | Agent | `node scripts/thu.js huy d005`, `node scripts/thu.js huy d099`, `node scripts/thu.js huy D001`, `npm test` | Cả 3 lệnh `huy` khớp `Expected:`, `npm test` 20/20 ca qua | Giữ | Đã đọc `git diff`: giữ đúng mã gõ khi báo không có lịch, không hủy được lịch đã qua. |
| Task 5 | `e5d437c` | Agent | `node scripts/thu.js trong 2026-12-21 09:30 60`, 9 lệnh `trong` còn lại, `npm test` | Cả 10 lệnh `trong` khớp `Expected:`, `npm test` 20/20 ca qua | Giữ | Đã đọc `git diff`: lọc đúng sức chứa và giờ trống sát biên `10:30`, `18:00`; giữ nguyên `data/`. |

## 4. Yêu cầu đã gửi

### Lượt 1
Mình muốn brainstorm trước khi làm, chưa viết code. Repo đã có hợp đồng 4 lệnh trong docs/hop_dong.md (giữ nguyên, không đổi) và file quy ước AGENT.md. Yêu cầu của chị Thảo: "Ba phòng họp tầng 3 đang đặt qua nhóm chat, tuần nào cũng có hai nhóm vào cùng một phòng. Em làm chương trình đặt, hủy, xem lịch phòng giúp chị, theo đúng quy định tầng 3. Thêm nữa, nhiều bạn nhắn hỏi chị kiểu "chiều mai còn phòng nào không", chị phải mở lịch từng phòng ra dò." Hỏi mình từng câu một về phần chưa rõ; mình trả lời ngắn.

### Lượt 2
Người ta hỏi thường nói rõ ngày, giờ bắt đầu và họp bao lâu, có khi nói cả bao nhiêu người.

### Lượt 3
Chỉ cần biết phòng nào còn trống đủ chỗ, chưa cần đặt luôn; đặt thì dùng lệnh đặt.

### Lượt 4
Hỏi giờ ngoài giờ mở cửa hay thứ Bảy thì báo như lúc đặt phòng.

### Lượt 5
Không còn phòng nào thì nói là không còn, đừng gợi ý giờ khác, rối lắm. Sắp tới có thể thêm phòng ở tầng 5 nhưng chưa chắc, lần này chưa tính. Viết tài liệu thiết kế ngay, mỗi tiêu chí chấp nhận ghi lệnh, kết quả in ra đúng từng chữ, mã thoát.

### Lượt 6
Mình đã duyệt spec và sửa trực tiếp trong file (đã commit). Đọc lại file spec và docs/hop_dong.md rồi lập plan theo đúng spec đó, lưu ở docs/superpowers/plans/. Chưa viết code, không commit.

### Lượt 7
Làm Task 1 trong plan docs/superpowers/plans/2026-12-17-dat-phong.md. Chỉ làm đúng task này, chạy các lệnh kiểm (Run) của task và báo kết quả. Không sửa data/, không commit.

### Lượt 8
Làm Task 2 trong plan docs/superpowers/plans/2026-12-17-dat-phong.md. Chỉ làm đúng task này, chạy các lệnh kiểm (Run) của task và báo kết quả. Không sửa data/, không commit.

### Lượt 9
Làm Task 3 trong plan docs/superpowers/plans/2026-12-17-dat-phong.md. Chỉ làm đúng task này, chạy các lệnh kiểm (Run) của task và báo kết quả. Không sửa data/, không commit.

### Lượt 10
Làm Task 4 trong plan docs/superpowers/plans/2026-12-17-dat-phong.md. Chỉ làm đúng task này, chạy các lệnh kiểm (Run) của task và báo kết quả. Không sửa data/, không commit.

### Lượt 11
Làm Task 5 trong plan docs/superpowers/plans/2026-12-17-dat-phong.md. Chỉ làm đúng task này, chạy các lệnh kiểm (Run) của task và báo kết quả. Không sửa data/, không commit.
