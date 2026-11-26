# DiamondX VR Office

Source ảo hoá văn phòng DiamondX — quỹ mô phỏng, 6 thành viên,
trong một toà cao ốc giả tưởng. Đây là **bản skeleton web tĩnh nhẹ**,
không copy code của artifact web đã dựng trước đó.

> Mở bằng cách chạy một static server (xem bên dưới), không cần build.

## Chạy thử

```bash
cd DiamondX-VR-Office
python3 -m http.server 8000
# mở http://localhost:8000
```

## Cấu trúc

```
index.html          # khung trang + canvas 3D
styles.css          # giao diện
src/main.js         # khởi tạo Three.js, camera, điều khiển
src/members.js      # dữ liệu 6 thành viên (hồ sơ, vai trò, phong cách)
src/layout.js       # layout văn phòng: 6 bàn, phòng họp, phòng sinh hoạt
src/chat.js         # khung chat: hội thoại được lưu lại
src/dialogue.js     # bong bóng thoại trên đầu nhân vật (thời gian thực)
docs/               # hồ sơ, layout, biên bản, chat — định dạng dữ liệu
data/meetings.json  # biên bản mẫu (09:00, 12:00, 15:30 ngày 26/11)
data/chat.json      # chat mẫu buổi sáng 26/11 (7 dòng đầu tiên)
```

## Quy tắc 3D: giống thật nhưng nhẹ

- Low-poly, ít đa giác, texture tối giản, không model nặng.
- Avatar theo chiều cao thật của từng người, tóc/trang phục theo
  phong cách riêng đã chốt (xem `docs/profiles/`).
- Bong bóng thoại hiện trên đầu nhân vật đang nói; câu thoại đồng
  thời được lưu vào khung chat (`src/chat.js` + `data/chat.json`).

## Repo

Repo thứ hai của DiamondX (tên repo chưa chốt — thư mục này đặt tên
tạm `DiamondX-VR-Office`, đổi tên thư mục là xong khi user chốt tên).
Repo 1 (tool quant): `diamondx10/DiamondX10Trading`.
