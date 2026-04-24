// Cấu hình Responsive cho Mobile
const isMobile = navigator.userAgent.indexOf('Mobile') !== -1;

const config = {
  type: Phaser.AUTO, // Tự chọn WebGL hoặc Canvas
  parent: 'game-container', // ID của div chứa game

  // Độ phân giải logic (không phải độ phân giải thật)
  // Tỷ lệ 9:16 (Portrait) phổ biến cho mobile
  width: 1080,
  height: 1920,

  // CẤU HÌNH RESPONSIVE QUAN TRỌNG
  scale: {
    mode: Phaser.Scale.FIT, // Co giãn để vừa khít màn hình, giữ nguyên tỷ lệ
    autoCenter: Phaser.Scale.CENTER_BOTH // Luôn nằm giữa
  },

  backgroundColor: '#fff',

  // Logic màn chơi
  scene: [MainScene],

  // Vật lý đơn giản (không bắt buộc nhưng giúp quản lý va chạm nếu cần)
  physics: {
    default: 'arcade',
    arcade: {
      debug: false // Bật 'true' để xem khung va chạm
    }
  },

  // Ngăn chặn menu chuột phải trên game
  disableContextMenu: true
};

// Khởi tạo game
const game = new Phaser.Game(config);
