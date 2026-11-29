import Phaser from 'phaser';

// Tek odamızın sahnesi. Oyunun neredeyse tamamı burada geçecek.
export default class RoomScene extends Phaser.Scene {
  constructor() {
    super('RoomScene');
  }

  // Asset (sprite, tile, ses) yükleme yeri. Şimdilik boş.
  preload() {}

  // Sahne açılınca bir kez çalışır: nesneleri burada oluşturuyoruz.
  create() {
    this.add
      .text(480, 270, 'Deadcell COPY\nKurulum tamam!', {
        fontFamily: 'monospace',
        fontSize: '32px',
        color: '#ffffff',
        align: 'center',
      })
      .setOrigin(0.5);
  }

  // Her karede (saniyede ~60 kez) çalışır: hareket ve kontrol buraya gelecek.
  update() {}
}
