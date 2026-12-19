# Amiral Battı

Telefon için yapılmış, bilgisayara karşı oynanan Amiral Battı oyunu. iOS ve Android'e uygulama olarak yüklenebilir (Capacitor).

**Tarayıcıda oyna:** https://iremkaya.github.io/amiral-batti/

## Özellikler
- 5 gemi: Uçak gemisi (5), Zırhlı (4), Kruvazör (3), Denizaltı (3), Muhrip (2)
- Dokunarak yerleştirme: gemiyi seç, kareye dokun; yerleşmiş gemiye tekrar dokununca döner. *Rastgele* ile tek dokunuşta dizilir.
- 3 rakip seviyesi: **Kolay** (rastgele atar), **Orta** (isabet edince gemiyi kovalar), **Zor** (olasılık haritasıyla en muhtemel kareye atar)
- İsabet edince tekrar atış hakkı
- Patlama, su sıçraması ve batma animasyonları, sentezlenmiş ses efektleri (internet gerekmez), Android'de titreşim
- İstatistikler cihazda saklanır: oynanan, kazanılan, en az atışla zafer

## Dosyalar
- `index.html`: oyunun tamamı (tek dosya, kütüphane yok)
- `capacitor.config.json`: uygulama kimliği ve adı (`com.amiralbatti.oyun`)
- `assets/`: uygulama ikonu ve açılış ekranı (1024 ve 2732 px)
- `scripts/build.mjs`: `index.html`'i `www/` klasörüne kopyalar

## Telefona uygulama olarak çıkarmak
```bash
npm install
npm run build          # www/ klasörünü hazırlar
npx cap add android    # android/ projesini oluşturur (bir kez)
npx cap add ios        # ios/ projesini oluşturur (bir kez, Mac gerekir)
npm run assets         # ikon ve açılış ekranını iki platforma da üretir
npm run sync           # her değişiklikten sonra
npx cap open android   # Android Studio'da aç → Build > Generate Signed Bundle
npx cap open ios       # Xcode'da aç → Product > Archive
```

Mağaza notları:
- Uygulama tamamen çevrimdışı çalışır, veri toplamaz. Gizlilik formlarında "veri toplanmıyor" seçilebilir.
- Başlık yazı tipi (Baloo 2) Google Fonts'tan gelir; internet yoksa sistem yazı tipi kullanılır.
