# Pixel Agents / İçsel Lonca — izole deney

Bu dal üretim sürümü değildir; main ve release/approved.json değişmez.
Kaynak: https://github.com/pixel-agents-hq/pixel-agents/tree/4dd14d612fd37d89ffbbc977959f572395c4eec8
MIT, Copyright 2026 Pablo De Lucca. Lisans metni LICENSE.pixel-agents dosyasındadır.
Aktarılan kaynaklar:
- webview-ui/src/office/layout/tileMap.ts (blob 5b80cc0397cffc146a9f50e0a217cea403befc66)
- webview-ui/src/office/engine/gameLoop.ts (blob 998ad08b7ed2ed55e8788cd52aa179333d45601c)
- types.ts ve constants.ts yalnızca test için gereken minimal uyumluluk katmanıdır.

Derleme: `tsc --target es2022 --module commonjs --strict --outDir dist src/office/layout/tileMap.ts src/office/engine/gameLoop.ts`
Test: `node --test test.cjs`
Node 22.16.0, TypeScript 5.8.3 ile yerel izole kopyada 8/8 test başarılı (6 normal davranış + 2 bilinen kusur tespiti).
Kusurlar: geçersiz başlangıç ve düzensiz satır, uyarlayıcıda reddedilmeli. Ayrı Chromium Canvas deneyinde orijinal 0.5.4 çizim kodu ve test uyarlayıcısı ile iki karakter 27 ve 23 adımlık engelden arındırılmış rotalarla hedefe ulaştı; 110 kare; JS hatası ve dış istek yok. HTTP localhost bu ortamda engellendiğinden sayfa içeriği yerel belleğe yüklenerek test edildi.
Tam Pixel Agents kurulumu, Firefox canlı testi, gerçek sohbet geçişi ve sprite karelerinin yön uyumluluğu henüz doğrulanmadı.
Herhangi bir üçüncü taraf görsel veya sunucu kodu alınmadı. npm install, Claude Code, API anahtarı ve özel kullanıcı verisi kullanılmadı.
