# Deadcell-COPY

Dead Cells'ten esinlenen, tek odada geçen bir 2D aksiyon platformer. Kişisel öğrenme projesi.

## Teknoloji
- [Phaser 3](https://phaser.io) (oyun motoru)
- [Vite](https://vite.dev) (geliştirme sunucusu)
- Tiled (harita), hazır asset'ler (bkz. `CREDITS.md`)

## Çalıştırma
1. [Node.js](https://nodejs.org) LTS sürümünü kur.
2. Proje klasöründe:
   ```
   npm install
   npm run dev
   ```
3. Terminalde çıkan adresi (genelde http://localhost:5173) tarayıcıda aç.

## Klasör yapısı
```
index.html            oyunun yüklendiği sayfa
src/main.js           Phaser ayarları
src/scenes/           sahneler (RoomScene = tek oda)
public/assets/        sprite, tile ve sesler (eklenecek)
```

## Yol haritası
- [x] Proje iskeleti
- [ ] Karakter hareketi (koşma, zıplama, dash)
- [ ] Tiled ile oda haritası
- [ ] Saldırı ve 2–3 düşman tipi
- [ ] Ölüm/yeniden başlatma, hücre toplama, HUD
- [ ] Ses ve cila
