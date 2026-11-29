# CLAUDE.md

Bu dosya, bu repoda çalışan Claude'a projenin bağlamını anlatır.

## Proje
Dead Cells'ten esinlenen, **tek bir odada geçen** 2D aksiyon platformer. Kişisel öğrenme projesi. Kâr amacı yok ve yayınlanmayacak. Hedef, kaliteli bir iş çıkarmak.

- **Kullanıcı:** Matematik bölümü 2. sınıf öğrencisi. Kodlamayı sıfırdan öğreniyor (HTML/CSS/JS), bu onun ilk oyun projesi.
- **Dil:** Kullanıcıyla Türkçe konuş. Koddaki yorumlar da Türkçe olsun.
- **Platform:** Sadece tarayıcı (Windows, VS Code). App Store ya da mobil hedef yok.
- **Görseller:** Hazır asset kullanılacak (itch.io, OpenGameArt; CC0 ya da CC-BY). Her asset `CREDITS.md` dosyasına işlenir. Dead Cells'in kendi sprite, müzik ve adı kullanılmaz.

## Çalışma şekli (önemli)
- **Öğretme modu:** Kullanıcı öğrenmek istiyor. Hazır kod bloğunu teslim etme. Adımı açıkla, ipucu ver (hangi Phaser fonksiyonu, neden), kodu kullanıcı yazsın. Takılırsa kodunu birlikte incele, hatayı göster, nedenini açıkla. Kurulum ve yapılandırma gibi öğretici olmayan işleri doğrudan yapabilirsin.
- **Her oturumun başında:** Önceki konuların kısa bir tekrarını yap (1–2 soru), ilerlemeyi ölç ve aşağıdaki "Oturum notları" bölümünü güncelle.
- Adımları küçük tut. Her adımın sonunda tarayıcıda görülebilen, çalışan bir sonuç olsun.
- Commit mesajları kısa olsun ve değişikliğin ne yaptığını anlatsın.

## Teknoloji
- Phaser 3 (`phaser` ^3.90), Arcade Physics (yerçekimi y: 1200)
- Vite (`npm run dev` → http://localhost:5173)
- Oyun ekranı 960×540, `pixelArt: true`
- Harita için ileride Tiled (JSON) kullanılacak

## Klasör yapısı
```
index.html              oyunun yüklendiği sayfa (#game div)
src/main.js             Phaser oyun ayarları
src/scenes/RoomScene.js tek oda sahnesi (preload / create / update)
public/assets/          sprite, tile ve sesler (henüz boş)
CREDITS.md              asset lisansları
```

## Yol haritası
- [x] Proje iskeleti (Phaser + Vite), `npm install` / `npm run dev` çalışıyor
- [ ] **Karakter hareketi** ← şu an buradayız
  - [ ] Zemin (statik dikdörtgen) ve düşüp zemine konan oyuncu kutusu
  - [ ] Ok tuşlarıyla sağ/sol hareket
  - [ ] Zıplama (sadece yerdeyken: `body.blocked.down`)
  - [ ] Dash/roll
- [ ] Tiled ile oda haritası ve asset entegrasyonu
- [ ] Saldırı ve 2–3 düşman tipi (yürüyen, uçan, ateş eden)
- [ ] Can, ölüm ve yeniden başlatma, hücre toplama, HUD
- [ ] Ses ve cila (ekran sarsıntısı, animasyonlar)

## Sıradaki görev (kullanıcıya verildi)
`RoomScene.create()` içinde:
1. Zemin: `this.add.rectangle(480, 520, 960, 40, 0x444444)` → `this.physics.add.existing(zemin, true)` (statik)
2. Oyuncu: 32×48 boyutunda bir dikdörtgen, `this.oyuncu` olarak kaydedilir, fiziğe dinamik olarak eklenir (`true` olmadan)
3. `this.physics.add.collider(this.oyuncu, zemin)`

Beklenen sonuç: Kutu düşer ve zeminde durur. Sonraki adım `this.input.keyboard.createCursorKeys()` ve `update()` içinde `setVelocityX/Y`.

## Oturum notları
- **2026-11-29:** Planlama yapıldı. Repo kuruldu, iskelet hazırlandı, Node.js kuruldu, oyun tarayıcıda açıldı. Git kullanıcı adı ve e-postası ayarlandı. İlk commit'ler yapıldı; commit mesajının ne olduğu öğrenildi (komut değil, açıklama yazılır).
