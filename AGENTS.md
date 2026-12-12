# İçsel Lonca — geliştirme kuralları

## Kapsam
- Ana ürün Firefox WebExtension'dır. ChatGPT'nin kendi sohbetleri ve proje geçmişi korunur. Ayrı masaüstü prototipine geçme, yeni API kullanma veya ücretli hizmet ekleme ancak ürün sahibinin açık onayıyla mümkündür.
- Güncel öncelik: lonca görünümünde gerçek ChatGPT sohbeti, doğru üyeye geçiş ve sohbet sürekliliği. Görsel yenilikler bu akış kararlı olmadan kapsam dışıdır.
- Kullanıcıya Türkçe, kısa ve anlaşılır rapor ver.

## Uygulama
- Mevcut kaynak, son yayımlanan imzalı paket ve son canlı doğrulanmış sürümü birbirinden ayır. Yeni değişiklikleri doğrulanmış kaynak üzerinde yap; sürüm düşürme veya çalışan özellikleri kaldırma.
- Yalnızca plan sunmak yerine yetki kapsamındaki kodu uygula, test et, hatayı gider ve somut sonuç ver. Geri alınabilir teknik kararlar için tekrar onay isteme. Gerçek bir engel varsa açıkça belirt.
- Kaynak kodu eksikse önce yetkili yerel kopyayı veya doğrulanmış imzalı paketi bul; tahmin ederek yeniden yazma.
- Günlük Firefox profiline dokunmadan ayrı test profili kullan. Kurulu uzantıyı kaldırma; mevcut ayarlar ve kayıtlar için doğrulanmış yedek/geri dönüş yolu olmadan veri geçişi yapma.
- Hesap oturumları, özel sohbet bağlantıları, kayıtlar, kimlik bilgileri, API anahtarları ve kişisel veriler kamuya açık depoya ya da test loglarına girmez. Canlı kullanıcı profiline gereksiz erişim isteme. Güvenlik ve imza kontrollerini atlama.

## Teslim koşulları
- Sürüm ve eklenti kimliğini, izinleri, JavaScript sözdizimini ve web-ext lint --self-hosted sonucunu kontrol et.
- Firefox test profilinde kurulum, yeniden başlatma (kalıcı imzalı paket için), salon açma, iki üyeye geçiş, doğru görüşmenin yeniden açılması, normal görünüme dönüş ve kayıtların korunmasını dene.
- Görsel simülasyon ile gerçek Firefox/ChatGPT testini ayrı raporla; gerçekleştirilemeyen testi başarılı sayma.
- Yeni izinler, maliyet, kişisel veriye erişim veya yıkıcı işlemler için açık onay al. Yetkili yayımlama öncesinde test kapılarını geç; imzalı paket ve güncelleme adresinin erişilebilirliğini doğrulamadan kurulum bağlantısı verme.
- Geliştirme raporunda dört başlık kullan: tamamlanan işler, doğrulanan işlevler, mevcut engeller, bir sonraki zorunlu adım. Hazırlanan, yayımlanan ve canlı doğrulanan sürümleri ayrı belirt.
