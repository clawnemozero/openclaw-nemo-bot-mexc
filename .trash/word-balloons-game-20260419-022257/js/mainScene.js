class MainScene extends Phaser.Scene {
  constructor() {
    super({ key: 'MainScene' });
    this.score = 0;
    this.targetWord = 'present'; // Từ cần tìm hiện tại
    this.words = [
      { id: 'present', image: 'icon_present', audioAsk: 'ask_present', audioSay: 'say_present' },
      { id: 'cake', image: 'icon_cake', audioAsk: 'ask_cake', audioSay: 'say_cake' }
      // Thêm từ mới ở đây
    ];
  }

  // 1. Load Assets
  preload() {
    // Load Hình nền
    this.load.image('background', 'assets/images/background.png');

    // Load Bóng và Icon (nhớ thay đổi đường dẫn asset thật)
    this.load.image('balloon_red', 'assets/images/balloon_red.png');
    this.load.image('balloon_blue', 'assets/images/balloon_blue.png');
    this.load.image('icon_present', 'assets/images/icon_present.png');
    this.load.image('icon_cake', 'assets/images/icon_cake.png');

    // Load Âm thanh
    this.load.audio('pop', 'assets/audio/pop.mp3');
    this.load.audio('correct', 'assets/audio/correct.mp3');
    this.load.audio('ask_present', 'assets/audio/ask_present.mp3');
    this.load.audio('say_present', 'assets/audio/say_present.mp3');
    // Thêm audio cho 'cake'...
  }

  // 2. Khởi tạo màn chơi
  create() {
    // Thêm hình nền, tự co giãn theo màn hình
    let bg = this.add.image(0, 0, 'background').setOrigin(0, 0);
    bg.setDisplaySize(this.sys.game.config.width, this.sys.game.config.height);

    // Hiển thị điểm số (UI to, rõ)
    this.scoreText = this.add.text(20, 20, 'Score: 0', {
      fontSize: '48px',
      fill: '#fff',
      fontFamily: 'Arial, sans-serif',
      stroke: '#000',
      strokeThickness: 6
    }).setDepth(10); // Luôn nằm trên bóng

    // Nhóm chứa các quả bóng để quản lý dễ dàng
    this.balloons = this.add.group();

    // Bắt đầu vòng chơi đầu tiên sau 1 giây
    this.time.delayedCall(1000, this.startNewRound, [], this);
  }

  // 3. Logic chính theo thời gian (Run every frame)
  update() {
    // Xóa bóng nếu nó bay quá màn hình
    this.balloons.children.iterate((balloon) => {
      if (balloon && balloon.y < -100) {
        balloon.destroy();
        // Tùy chọn: Trừ điểm nếu bỏ lỡ bóng đúng
      }
    });
  }

  // --- CÁC HÀM CUSTOM LOGIC ---

  startNewRound() {
    // Chọn ngẫu nhiên một từ làm mục tiêu
    let currentData = Phaser.Math.RND.pick(this.words);
    this.targetWord = currentData.id;

    // Phát giọng đọc hỏi: "Where is the Present?"
    this.sound.play(currentData.audioAsk);

    // Tạo bóng liên tục trong 5 giây
    this.balloonTimer = this.time.addEvent({
      delay: 1000, // Mỗi 1 giây tạo 1 quả
      callback: this.createBalloon,
      callbackScope: this,
      repeat: 4 // Tổng cộng 5 quả
    });
  }

  createBalloon() {
    // Lấy kích thước màn hình thật
    const { width, height } = this.sys.game.config;

    // Chọn vị trí X ngẫu nhiên, Y ở dưới đáy
    let x = Phaser.Math.Between(50, width - 50);
    let y = height + 100;

    // Chọn màu bóng và icon ngẫu nhiên
    let color = Phaser.Math.RND.pick(['balloon_red', 'balloon_blue']);
    let wordData = Phaser.Math.RND.pick(this.words);

    // Tạo Container (nhóm bóng + icon thành 1 vật thể)
    let balloonContainer = this.add.container(x, y);

    // 1. Quả bóng nền
    let balloonBg = this.add.image(0, 0, color).setOrigin(0.5);
    // Tăng kích thước bóng cho trẻ dễ chạm
    balloonBg.setScale(0.8);

    // 2. Icon từ vựng (nằm trên bóng)
    let icon = this.add.image(0, -20, wordData.image).setOrigin(0.5);
    icon.setScale(0.5); // Điều chỉnh tỷ lệ icon

    balloonContainer.add([balloonBg, icon]);

    // Gán dữ liệu từ vựng vào container để check khi click
    balloonContainer.wordId = wordData.id;

    // Bật tương tác chạm/click
    balloonContainer.setSize(balloonBg.width * 0.8, balloonBg.height * 0.8);
    balloonContainer.setInteractive(new Phaser.Geom.Circle(0, 0, balloonBg.width / 2 * 0.8), Phaser.Geom.Circle.Contains);

    // Hiệu ứng di chuyển lên trên (Physics đơn giản)
    let speed = Phaser.Math.Between(100, 200);
    this.tweens.add({
      targets: balloonContainer,
      y: -150, // Bay quá đỉnh màn hình
      duration: height / speed * 1000, // Thời gian bay phụ thuộc tốc độ
      ease: 'Power1',
      onComplete: () => {
        if (balloonContainer.active) balloonContainer.destroy();
      }
    });

    // Xử lý sự kiện CHẠM (Pop!)
    balloonContainer.on('pointerdown', () => {
      this.handleBalloonPop(balloonContainer);
    });

    this.balloons.add(balloonContainer);
  }

  handleBalloonPop(balloon) {
    // Chỉ xử lý nếu bóng chưa bị nổ
    if (!balloon.active) return;

    // 1. Phát tiếng nổ "Bùm!"
    this.sound.play('pop');

    // 2. Kiểm tra xem có đúng từ cần tìm không
    if (balloon.wordId === this.targetWord) {
      // ĐÚNG!
      this.score += 10;
      this.scoreText.setText('Score: ' + this.score);
      this.sound.play('correct');

      // Tìm dữ liệu âm thanh tương ứng
      let correctData = this.words.find(w => w.id === this.targetWord);

      // Dừng tạo bóng của vòng này
      if (this.balloonTimer) this.balloonTimer.remove();

      // Hiện hiệu ứng "Chính xác!" và phát âm thanh lặp lại từ
      this.sound.play(correctData.say_present);

      // Xóa hết bóng còn lại và sang vòng mới sau 2 giây
      this.time.delayedCall(2000, () => {
        this.balloons.clear(true, true);
        this.startNewRound();
      }, [], this);

    } else {
      // SAI! (Bé bóp nhầm bóng)
      this.score = Math.max(0, this.score - 2);
      this.scoreText.setText('Score: ' + this.score);

      // Có thể thêm âm thanh nhẹ nhàng khuyến khích: "Oops! Try again!"
    }

    // 3. Hiệu ứng biến mất (Scale nhỏ lại rồi destroy)
    this.tweens.add({
      targets: balloon,
      scale: 0,
      duration: 100,
      onComplete: () => {
        balloon.destroy();
      }
    });
  }
}
