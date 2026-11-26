// Khung chat: mọi hội thoại trong cảnh 3D đều được lưu lại ở đây.
// Dữ liệu mẫu trong data/chat.json; khi chạy thật, dialogue.js gọi addChat()
// mỗi khi một nhân vật nói, để khung chat và bong bóng thoại đồng bộ.
import { MEMBERS } from "./members.js";
export function renderChat(messages) {
  const el = document.getElementById("chat-log");
  if (!el) return;
  el.innerHTML = messages.map(m =>
    `<div class="bubble"><strong>${m.author}:</strong> ${m.body}</div>`).join("");
}
export function addChat(messages, author, body) {
  messages.push({ author, body, at: new Date().toISOString() });
  renderChat(messages);
  return messages;
}
export { MEMBERS };
