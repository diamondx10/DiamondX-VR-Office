// Layout văn phòng giả tưởng: 6 bàn, phòng họp kính lớn, phòng sinh hoạt
// chung, tường trading 4 màn hình Forex / XAUUSD / Crypto / Chứng khoán.
// Toạ độ đơn vị mét, gốc ở trung tâm sàn.
export const LAYOUT = {
  building: "Toà cao ốc giả tưởng — tầng cao, view thành phố",
  desks: [
    { member: "yuling", x: -6, z: -2, task: "Forex — duyệt chiến lược vĩ mô" },
    { member: "kathy", x: -2, z: -2, task: "Chứng khoán Mỹ AI/chip/EDA — rà danh mục" },
    { member: "yumi", x: 2, z: -2, task: "XAUUSD — cập nhật vàng, desk châu Á" },
    { member: "rich", x: 6, z: -2, task: "Crypto — nghiên cứu thị trường châu Âu" },
    { member: "lj", x: -4, z: 3, task: "Quant platform — viết model AI" },
    { member: "kel", x: 4, z: 3, task: "Quant platform — data pipeline, hạ tầng" },
  ],
  meetingRoom: { name: "Phòng họp lớn", glass: true, seats: 6 },
  lounge: { name: "Phòng sinh hoạt chung", seats: 6 },
  tradingWall: ["Forex", "XAUUSD", "Crypto", "Chứng khoán"],
  centrepiece: "Kim cương xoay ở trung tâm",
};
