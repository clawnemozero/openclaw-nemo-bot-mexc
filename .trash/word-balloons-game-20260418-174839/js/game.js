const config = {
  type: Phaser.AUTO,
  parent: 'game-container',
  width: 1080,
  height: 1920,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  },
  backgroundColor: '#fff4ea',
  scene: [MainScene],
  physics: {
    default: 'arcade',
    arcade: { debug: false }
  },
  disableContextMenu: true
};

new Phaser.Game(config);
