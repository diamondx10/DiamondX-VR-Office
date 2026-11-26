# Biên bản họp + khung chat — định dạng dữ liệu

## Biên bản (`data/meetings.json`)

```json
{"id": 3, "title": "...", "happened_at": "2026-11-26T12:00",
 "room": "meeting", "participants": ["Yuling Pan", "..."],
 "summary": "..."}
```
`room`: `meeting` (phòng họp lớn) | `lounge` (phòng sinh hoạt) | `floor` (sàn làm việc).

## Chat (`data/chat.json`)

```json
{"messages": [{"author": "Yuling Pan", "body": "...", "at": "2026-11-26T09:00"}]}
```
Mọi câu thoại trong cảnh 3D (bong bóng trên đầu nhân vật) đều phải
được lưu vào khung chat này — xem `src/dialogue.js` và `src/chat.js`.
