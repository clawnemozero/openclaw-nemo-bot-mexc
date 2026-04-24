const { getPool, json, verifyToken } = require('./_shared');

exports.handler = async (event) => {
  if (!verifyToken(event)) return json(401, { ok: false, error: 'Unauthorized' });
  const db = getPool();
  await db.query('DELETE FROM games');
  const seed = [
    ['math-level1', 'Math Level 1', '🔢', 'Game cộng trừ trong phạm vi 10', 'Một game toán vui cho bé với nhiều màn chơi, sticker thưởng, phản hồi đúng/sai và giao diện thân thiện với mobile.', 'https://stately-unicorn-a72cd7.netlify.app/?v=1.2.0', './assets/math-level1-demo.svg', 'Đã phát hành', '#4f8cff', true],
    ['sudoku', 'Sudoku', '🧩', 'Rèn tư duy logic 9x9', 'Sudoku đầy đủ với gợi ý, đồng hồ đếm giờ, đánh dấu lỗi, lưu trạng thái và giao diện tối ưu cho điện thoại.', 'https://github.com/clawnemozero/openclaw-nemo-sudoku', './assets/sudoku-demo.svg', 'Bản chơi hoàn chỉnh', '#7c5cff', false],
    ['lazy-dinosaur', 'Lazy Dinosaur Runner', '🦖', 'Chạy vô tận né chướng ngại vật', 'Game khủng long style Chrome Dino với canvas, chướng ngại vật, điểm số, điều khiển chạm và giao diện tối giản.', 'https://github.com/clawnemozero/openclaw-nemo-lazy-dinosaur', './assets/dino-demo.svg', 'Canvas runner', '#52c27d', false]
  ];
  for (const row of seed) {
    await db.query(
      'INSERT INTO games (id, title, emoji, short_desc, description, link, image, status, accent, featured) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)',
      row
    );
  }
  return json(200, { ok: true });
};
