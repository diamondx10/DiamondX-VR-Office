// Bong bóng thoại thời gian thực trên đầu nhân vật.
// Mỗi khi showDialogue() được gọi, câu thoại hiện trên đầu nhân vật
// trong vài giây VÀ được lưu vào khung chat qua addChat() — hai nơi
// luôn đồng bộ, không có câu nào chỉ hiện mà không được lưu.
import { addChat } from "./chat.js";
export function showDialogue(messages, memberId, text, seconds = 5) {
  // TODO: gắn sprite/bong bóng vào avatar 3D của memberId trong main.js.
  // Bản skeleton: hiển thị qua khung chat + log, để main.js nối tiếp.
  addChat(messages, memberId, text);
  console.log(`[dialogue] ${memberId}: ${text} (${seconds}s)`);
}
