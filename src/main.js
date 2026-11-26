// Skeleton viewer Three.js — nhẹ, low-poly, không model nặng.
// Vẽ sàn, 6 bàn (hộp), phòng họp kính, phòng sinh hoạt, tường trading,
// kim cương xoay trung tâm, avatar đơn giản theo chiều cao thật.
// Xem docs/layout.md để biết toạ độ; xem src/layout.js để sửa layout.
import * as THREE from "three";
import { MEMBERS } from "./members.js";
import { LAYOUT } from "./layout.js";
import { renderChat } from "./chat.js";

const canvas = document.getElementById("scene");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0f172a);
const camera = new THREE.PerspectiveCamera(55, 2, 0.1, 100);
camera.position.set(0, 8, 12);
camera.lookAt(0, 0, 0);
scene.add(new THREE.AmbientLight(0xffffff, 0.8));
const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(20, 14),
  new THREE.MeshStandardMaterial({ color: 0x334155 }));
floor.rotation.x = -Math.PI / 2;
scene.add(floor);
// 6 bàn + avatar low-poly (hình trụ + hình cầu) theo chiều cao thật
const deskMat = new THREE.MeshStandardMaterial({ color: 0x8b5a2b });
for (const d of LAYOUT.desks) {
  const desk = new THREE.Mesh(new THREE.BoxGeometry(2, 0.8, 1), deskMat);
  desk.position.set(d.x, 0.4, d.z); scene.add(desk);
  const m = MEMBERS.find(x => x.id === d.member);
  const h = m?.height || 1.7;
  const avatar = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.25, h - 0.6, 4, 8),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8 }));
  avatar.position.set(d.x, 0.8 + (h - 0.6) / 2, d.z); scene.add(avatar);
}
// Kim cương xoay trung tâm (low-poly)
const diamond = new THREE.Mesh(
  new THREE.OctahedronGeometry(0.8),
  new THREE.MeshStandardMaterial({ color: 0x7dd3fc, metalness: 0.6, roughness: 0.2 }));
diamond.position.set(0, 2, 0); scene.add(diamond);
function animate() {
  requestAnimationFrame(animate);
  diamond.rotation.y += 0.005;
  renderer.render(scene, camera);
}
animate();
// Panel thành viên + chat mẫu
document.getElementById("members").innerHTML = MEMBERS.map(m =>
  `<div><strong>${m.name}</strong> — ${m.org} · ${m.specialty}<br><em>${m.style}</em></div>`).join("");
fetch("data/chat.json").then(r => r.json()).then(d => renderChat(d.messages)).catch(() => {});
fetch("data/meetings.json").then(r => r.json()).then(d => {
  document.getElementById("meetings").innerHTML = d.meetings.map(m =>
    `<div><strong>${m.happened_at} — ${m.title}</strong><br>${m.summary}</div>`).join("");
}).catch(() => {});
document.querySelectorAll("#views button").forEach(b => b.addEventListener("click", () => {
  const v = b.dataset.view;
  if (v === "meeting") camera.position.set(0, 4, -8);
  else if (v === "trading") camera.position.set(0, 4, 8);
  else camera.position.set(0, 8, 12);
  camera.lookAt(0, 0, 0);
}));
