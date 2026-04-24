class MainScene extends Phaser.Scene {
  constructor() {
    super({ key: 'MainScene' });
    this.score = 0;
    this.targetWord = 'balloon';
    this.currentMode = 'menu';
    this.words = [
      { id: 'present', emoji: '🎁' },
      { id: 'cake', emoji: '🎂' },
      { id: 'balloon', emoji: '🎈' },
      { id: 'party', emoji: '🎉' },
      { id: 'candle', emoji: '🕯️' }
    ];
    this.menuItems = [
      '🎈 Tap the Gift',
      '🎂 Blow the Candles',
      '🎁 Open the Gift',
      '🎉 Match the Birthday',
      '🎵 Sing Happy Birthday',
      '🍰 Build a Birthday Cake',
      '📖 Birthday Party Story'
    ];
  }

  preload() {
    // Ưu tiên dùng asset thật nếu bạn drop file vào đúng tên.
    this.load.image('background', 'assets/images/background.png');
    this.load.image('balloon_red', 'assets/images/balloon_red.png');
    this.load.image('balloon_blue', 'assets/images/balloon_blue.png');
    this.load.image('icon_present', 'assets/images/icon_present.png');
    this.load.image('icon_cake', 'assets/images/icon_cake.png');

    this.load.audio('pop', 'assets/audio/pop.mp3');
    this.load.audio('correct', 'assets/audio/correct.mp3');

    this.assetFlags = {
      background: false,
      balloon: false,
      presentIcon: false,
      cakeIcon: false,
      pop: false,
      correct: false
    };

    this.load.on('filecomplete-image-background', () => { this.assetFlags.background = true; });
    this.load.on('filecomplete-image-balloon_red', () => { this.assetFlags.balloon = true; });
    this.load.on('filecomplete-image-balloon_blue', () => { this.assetFlags.balloon = true; });
    this.load.on('filecomplete-image-icon_present', () => { this.assetFlags.presentIcon = true; });
    this.load.on('filecomplete-image-icon_cake', () => { this.assetFlags.cakeIcon = true; });
    this.load.on('filecomplete-audio-pop', () => { this.assetFlags.pop = true; });
    this.load.on('filecomplete-audio-correct', () => { this.assetFlags.correct = true; });
  }

  create() {
    this.drawBackground();
    this.createTopUi();
    this.createMenu();
    this.createTapGameLayer();
    this.createBlowGameLayer();
    this.showMenu();
  }

  drawBackground() {
    const { width, height } = this.scale;

    if (this.assetFlags.background && this.textures.exists('background')) {
      this.add.image(width / 2, height / 2, 'background')
        .setDisplaySize(width, height)
        .setDepth(0);
      return;
    }

    const g = this.add.graphics();
    g.fillGradientStyle(0xfff4e6, 0xffe4f0, 0xffd3ec, 0xfff6d3, 1);
    g.fillRect(0, 0, width, height);

    for (let i = 0; i < 20; i++) {
      const x = Phaser.Math.Between(0, width);
      const y = Phaser.Math.Between(0, height);
      const r = Phaser.Math.Between(4, 14);
      g.fillStyle(Phaser.Display.Color.RandomRGB(180, 255).color, 0.25);
      g.fillCircle(x, y, r);
    }
  }

  createTopUi() {
    this.scoreText = this.add.text(40, 34, '⭐ Score: 0', {
      fontFamily: 'Arial',
      fontSize: '56px',
      color: '#ffffff',
      stroke: '#7c2d12',
      strokeThickness: 12,
      fontStyle: 'bold'
    }).setDepth(20);

    this.titleText = this.add.text(this.scale.width / 2, 120, 'Birthday English Party', {
      fontFamily: 'Arial',
      fontSize: '58px',
      color: '#7c2d12',
      fontStyle: 'bold'
    }).setOrigin(0.5, 0).setDepth(20);
  }

  createMenu() {
    this.menuLayer = this.add.container(0, 0).setDepth(30);

    const card = this.add.rectangle(
      this.scale.width / 2,
      this.scale.height / 2 + 80,
      this.scale.width - 80,
      this.scale.height - 320,
      0xffffff,
      0.92
    ).setStrokeStyle(8, 0xfb7185, 0.8).setOrigin(0.5);
    this.menuLayer.add(card);

    const head = this.add.text(this.scale.width / 2, 260, 'Chọn trò chơi', {
      fontFamily: 'Arial', fontSize: '64px', color: '#9d174d', fontStyle: 'bold'
    }).setOrigin(0.5);
    this.menuLayer.add(head);

    this.menuItems.forEach((label, idx) => {
      const y = 380 + idx * 170;
      const btn = this.add.rectangle(this.scale.width / 2, y, this.scale.width - 180, 128, 0xfff1f2, 1)
        .setStrokeStyle(4, 0xf472b6)
        .setInteractive({ useHandCursor: true });
      const txt = this.add.text(this.scale.width / 2, y, label, {
        fontFamily: 'Arial', fontSize: '44px', color: '#4c0519', fontStyle: 'bold'
      }).setOrigin(0.5);

      btn.on('pointerdown', () => {
        if (idx === 0) this.startTapTheGift();
        else if (idx === 1) this.startBlowCandles();
        else this.showComingSoon(label);
      });
      this.menuLayer.add([btn, txt]);
    });
  }

  createSharedBackButton(layer) {
    const backBtn = this.add.rectangle(170, 120, 240, 90, 0xffffff, 0.95)
      .setStrokeStyle(4, 0x9ca3af)
      .setInteractive({ useHandCursor: true });
    const backLabel = this.add.text(170, 120, '← Menu', {
      fontFamily: 'Arial', fontSize: '38px', color: '#1f2937', fontStyle: 'bold'
    }).setOrigin(0.5);
    backBtn.on('pointerdown', () => this.showMenu());
    layer.add([backBtn, backLabel]);
  }

  createTapGameLayer() {
    this.gameLayer = this.add.container(0, 0).setDepth(10).setVisible(false);

    this.promptText = this.add.text(this.scale.width / 2, 220, '🎧 Find: BALLOON', {
      fontFamily: 'Arial',
      fontSize: '62px',
      color: '#9a3412',
      fontStyle: 'bold',
      backgroundColor: '#ffffffaa',
      padding: { x: 24, y: 12 }
    }).setOrigin(0.5);

    this.listenBtn = this.add.rectangle(this.scale.width / 2, 320, 360, 110, 0x22c55e, 1)
      .setStrokeStyle(4, 0x14532d)
      .setInteractive({ useHandCursor: true });
    this.listenLabel = this.add.text(this.scale.width / 2, 320, '🔊 Listen', {
      fontFamily: 'Arial', fontSize: '44px', color: '#fff', fontStyle: 'bold'
    }).setOrigin(0.5);

    this.listenBtn.on('pointerdown', () => this.speak(this.targetWord));

    this.createSharedBackButton(this.gameLayer);

    this.balloonGroup = this.add.group();
    this.gameLayer.add([this.promptText, this.listenBtn, this.listenLabel]);
  }

  createBlowGameLayer() {
    this.blowLayer = this.add.container(0, 0).setDepth(10).setVisible(false);

    this.blowTitle = this.add.text(this.scale.width / 2, 220, '🎂 Blow the Candles', {
      fontFamily: 'Arial',
      fontSize: '62px',
      color: '#9a3412',
      fontStyle: 'bold',
      backgroundColor: '#ffffffaa',
      padding: { x: 24, y: 12 }
    }).setOrigin(0.5);

    this.blowHint = this.add.text(this.scale.width / 2, 320, 'Nói: "blow" hoặc "happy birthday"', {
      fontFamily: 'Arial',
      fontSize: '42px',
      color: '#7c2d12',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    this.cakeText = this.add.text(this.scale.width / 2, this.scale.height / 2 + 60, '🎂🕯️🕯️🕯️', {
      fontFamily: 'Arial',
      fontSize: '180px'
    }).setOrigin(0.5);

    this.micBtn = this.add.rectangle(this.scale.width / 2, this.scale.height - 260, 500, 120, 0x2563eb, 1)
      .setStrokeStyle(4, 0x1e3a8a)
      .setInteractive({ useHandCursor: true });
    this.micLabel = this.add.text(this.scale.width / 2, this.scale.height - 260, '🎤 Start Mic', {
      fontFamily: 'Arial', fontSize: '48px', color: '#fff', fontStyle: 'bold'
    }).setOrigin(0.5);
    this.micBtn.on('pointerdown', () => this.startSpeechRecognition());

    this.createSharedBackButton(this.blowLayer);
    this.blowLayer.add([this.blowTitle, this.blowHint, this.cakeText, this.micBtn, this.micLabel]);
  }

  showMenu() {
    this.currentMode = 'menu';
    this.menuLayer.setVisible(true);
    this.gameLayer.setVisible(false);
    this.blowLayer.setVisible(false);
    this.cleanupRound();
    this.stopSpeechRecognition();
  }

  startTapTheGift() {
    this.currentMode = 'tap';
    this.menuLayer.setVisible(false);
    this.blowLayer.setVisible(false);
    this.gameLayer.setVisible(true);
    this.stopSpeechRecognition();
    this.startNewRound();
  }

  startBlowCandles() {
    this.currentMode = 'blow';
    this.menuLayer.setVisible(false);
    this.gameLayer.setVisible(false);
    this.blowLayer.setVisible(true);
    this.cleanupRound();
    this.cakeText.setText('🎂🕯️🕯️🕯️');
    this.speak('Say blow or happy birthday');
  }

  startNewRound() {
    this.cleanupRound();

    const targetData = Phaser.Utils.Array.GetRandom(this.words);
    this.targetWord = targetData.id;
    this.promptText.setText(`🎧 Find: ${this.targetWord.toUpperCase()}`);
    this.speak(this.targetWord);

    this.roundTimer = this.time.addEvent({
      delay: 900,
      repeat: 5,
      callback: this.spawnBalloon,
      callbackScope: this
    });

    this.autoNext = this.time.delayedCall(6200, () => {
      if (this.gameLayer.visible && this.currentMode === 'tap') this.startNewRound();
    });
  }

  spawnBalloon() {
    const wordData = Phaser.Utils.Array.GetRandom(this.words);
    const x = Phaser.Math.Between(120, this.scale.width - 120);
    const y = this.scale.height + 120;

    const container = this.add.container(x, y);

    if (this.assetFlags.balloon && this.textures.exists('balloon_red') && this.textures.exists('balloon_blue')) {
      const key = Phaser.Math.Between(0, 1) ? 'balloon_red' : 'balloon_blue';
      const balloonBg = this.add.image(0, 0, key).setScale(0.5);
      let iconKey = null;
      if (wordData.id === 'present' && this.assetFlags.presentIcon && this.textures.exists('icon_present')) iconKey = 'icon_present';
      if (wordData.id === 'cake' && this.assetFlags.cakeIcon && this.textures.exists('icon_cake')) iconKey = 'icon_cake';

      if (iconKey) {
        const icon = this.add.image(0, -20, iconKey).setScale(0.4);
        container.add([balloonBg, icon]);
      } else {
        const emojiText = this.add.text(0, -8, wordData.emoji, { fontFamily: 'Arial', fontSize: '88px' }).setOrigin(0.5);
        container.add([balloonBg, emojiText]);
      }
      container.setSize(Math.max(balloonBg.width * 0.5, 170), Math.max(balloonBg.height * 0.5, 170));
      container.setInteractive(new Phaser.Geom.Circle(0, 0, 85), Phaser.Geom.Circle.Contains);
    } else {
      const color = Phaser.Display.Color.RandomRGB(120, 255).color;
      const circle = this.add.circle(0, 0, 84, color, 0.95).setStrokeStyle(6, 0xffffff, 0.8);
      const txt = this.add.text(0, -8, wordData.emoji, { fontFamily: 'Arial', fontSize: '78px' }).setOrigin(0.5);
      container.add([circle, txt]);
      container.setSize(180, 180);
      container.setInteractive(new Phaser.Geom.Circle(0, 0, 90), Phaser.Geom.Circle.Contains);
    }

    container.wordId = wordData.id;
    container.on('pointerdown', () => this.handleBalloonPop(container));

    this.tweens.add({
      targets: container,
      y: -160,
      duration: Phaser.Math.Between(4500, 6500),
      ease: 'Sine.easeInOut',
      onComplete: () => container.destroy()
    });

    this.balloonGroup.add(container);
  }

  handleBalloonPop(balloon) {
    if (!balloon.active) return;

    if (this.assetFlags.pop) this.sound.play('pop');
    this.popFx(balloon.x, balloon.y);

    if (balloon.wordId === this.targetWord) {
      this.score += 10;
      this.scoreText.setText(`⭐ Score: ${this.score}`);
      if (this.assetFlags.correct) this.sound.play('correct');
      this.speak(`${this.targetWord}. Great job!`);
      this.celebrate();
      this.cleanupRound();
      this.time.delayedCall(1400, () => {
        if (this.currentMode === 'tap') this.startNewRound();
      });
    } else {
      this.score = Math.max(0, this.score - 2);
      this.scoreText.setText(`⭐ Score: ${this.score}`);
      this.showHint('Oops! Try again 💛');
      balloon.destroy();
    }
  }

  startSpeechRecognition() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      this.showHint('Thiết bị này chưa hỗ trợ mic speech API');
      return;
    }

    this.stopSpeechRecognition();

    this.recognition = new SR();
    this.recognition.lang = 'en-US';
    this.recognition.continuous = false;
    this.recognition.interimResults = false;

    this.micLabel.setText('🎙️ Listening...');

    this.recognition.onresult = (e) => {
      const heard = String(e.results?.[0]?.[0]?.transcript || '').toLowerCase();
      const good = heard.includes('blow') || heard.includes('happy birthday');

      if (good) {
        this.cakeText.setText('🎂');
        this.score += 8;
        this.scoreText.setText(`⭐ Score: ${this.score}`);
        this.speak('Great job! Candles off!');
        this.celebrate();
        this.time.delayedCall(1200, () => {
          if (this.currentMode === 'blow') this.cakeText.setText('🎂🕯️🕯️🕯️');
        });
      } else {
        this.showHint(`Mình nghe: "${heard}"`);
      }
    };

    this.recognition.onend = () => {
      this.micLabel.setText('🎤 Start Mic');
    };

    this.recognition.onerror = () => {
      this.micLabel.setText('🎤 Start Mic');
      this.showHint('Mic bị lỗi, thử lại nhé');
    };

    this.recognition.start();
  }

  stopSpeechRecognition() {
    if (this.recognition) {
      try { this.recognition.stop(); } catch {}
      this.recognition = null;
    }
    if (this.micLabel) this.micLabel.setText('🎤 Start Mic');
  }

  showComingSoon(label) {
    this.showHint(`${label} - coming next step 🚀`);
  }

  showHint(text) {
    if (this.hintText) this.hintText.destroy();
    this.hintText = this.add.text(this.scale.width / 2, this.scale.height - 180, text, {
      fontFamily: 'Arial',
      fontSize: 42,
      color: '#7c2d12',
      backgroundColor: '#ffffffcc',
      padding: { x: 20, y: 10 },
      fontStyle: 'bold'
    }).setOrigin(0.5).setDepth(50);

    this.time.delayedCall(1400, () => this.hintText && this.hintText.destroy());
  }

  popFx(x, y) {
    const burst = this.add.circle(x, y, 20, 0xffffff, 1).setDepth(40);
    this.tweens.add({
      targets: burst,
      radius: 120,
      alpha: 0,
      duration: 200,
      onComplete: () => burst.destroy()
    });
  }

  celebrate() {
    for (let i = 0; i < 24; i++) {
      const c = this.add.rectangle(
        Phaser.Math.Between(100, this.scale.width - 100),
        Phaser.Math.Between(160, this.scale.height - 200),
        18,
        30,
        Phaser.Display.Color.RandomRGB(120, 255).color,
        0.9
      ).setDepth(35);
      this.tweens.add({
        targets: c,
        y: c.y + Phaser.Math.Between(180, 420),
        angle: Phaser.Math.Between(-180, 180),
        alpha: 0,
        duration: Phaser.Math.Between(600, 1300),
        onComplete: () => c.destroy()
      });
    }
  }

  cleanupRound() {
    if (this.roundTimer) this.roundTimer.remove(false);
    if (this.autoNext) this.autoNext.remove(false);
    this.balloonGroup?.children?.iterate((b) => b && b.destroy());
    this.balloonGroup?.clear(true, true);
  }

  speak(text) {
    const synth = window.speechSynthesis;
    if (!synth) return;
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    utter.rate = 0.95;
    utter.pitch = 1.08;
    synth.cancel();
    synth.speak(utter);
  }
}
