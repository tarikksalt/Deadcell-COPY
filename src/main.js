import Phaser from 'phaser';
import RoomScene from './scenes/RoomScene.js';

// Oyunun genel ayarları
const config = {
  type: Phaser.AUTO,       // WebGL varsa onu, yoksa Canvas kullanır
  parent: 'game',          // index.html içindeki <div id="game">
  width: 960,
  height: 540,
  pixelArt: true,          // pixel art sprite'lar bulanıklaşmasın
  backgroundColor: '#1d1f2b',
  physics: {
    default: 'arcade',     // platformer için yeterli, basit fizik
    arcade: {
      gravity: { y: 1200 },
      debug: false,
    },
  },
  scene: [RoomScene],
};

new Phaser.Game(config);
