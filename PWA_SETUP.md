# PWA Kurulum Rehberi

## Projeniz Artık PWA!

FutbolOracle artık Progressive Web App olarak çalışıyor. Kullanıcılar uygulamayı Android telefonlarına yükleyebilir.

## Özellikler

### Yüklendi
- ✅ Manifest dosyası (`/public/manifest.json`)
- ✅ Service Worker (`/public/sw.js`)
- ✅ PWA meta tags (layout.tsx)
- ✅ Uygulama ikonları (8 farklı boyut)
- ✅ Yükleme prompt bileşeni
- ✅ Offline cache desteği

## Android'de Nasıl Yüklenir

### Kullanıcılar İçin:

1. **Chrome ile Aç**
   - Android telefonunuzda Chrome tarayıcısını açın
   - Uygulamanın URL'sine gidin

2. **Yükleme Prompt'u**
   - Ekranın altında "Uygulamayı Yükle" kartı görünecek
   - "Yükle" butonuna tıklayın

3. **Manuel Yükleme**
   - Chrome menüsünü açın (3 nokta)
   - "Ana ekrana ekle" seçeneğini seçin
   - Uygulama adını onaylayın

4. **Kullanım**
   - Ana ekranda uygulama ikonu görünecek
   - Tam ekran modda açılır
   - Tarayıcı çubuğu olmadan çalışır
   - Offline çalışma desteği

## Özellikler

### Offline Çalışma
Service Worker sayesinde:
- Ana sayfa offline çalışır
- Tahmin sayfası cache'lenir
- Daha önce görüntülenen sayfalar offline erişilebilir

### Performans
- Hızlı yükleme
- Cache stratejisi ile optimize edilmiş
- Düşük veri kullanımı

### Native Deneyim
- Tam ekran mod
- Splash screen
- Ana ekran ikonu
- Bildirim desteği (gelecekte eklenebilir)

## Geliştirici Notları

### Test Etme

\`\`\`bash
# Production build oluştur
npm run build
npm start

# Veya Vercel'e deploy et
vercel deploy
\`\`\`

### PWA Kontrolü

1. Chrome DevTools açın (F12)
2. "Application" sekmesine gidin
3. "Manifest" bölümünü kontrol edin
4. "Service Workers" bölümünü kontrol edin
5. Lighthouse ile PWA skorunu test edin

### Cache Güncelleme

Service Worker'ı güncellemek için:
- `public/sw.js` dosyasında `CACHE_NAME` değerini değiştirin
- Örnek: `'futboloracle-v1'` → `'futboloracle-v2'`

## Play Store'a Yükleme (İsteğe Bağlı)

PWA'yı Google Play Store'a yüklemek için:

1. **Trusted Web Activity (TWA) Kullanın**
   - Android Studio ile TWA projesi oluşturun
   - PWA URL'inizi yapılandırın
   - APK/AAB oluşturun

2. **Bubblewrap Kullanın**
   \`\`\`bash
   npm install -g @bubblewrap/cli
   bubblewrap init --manifest https://yourapp.com/manifest.json
   bubblewrap build
   \`\`\`

3. **Play Store'a Gönder**
   - Google Play Console'a gidin
   - Yeni uygulama oluşturun
   - APK/AAB yükleyin

## Sorun Giderme

### Service Worker Çalışmıyor
- HTTPS gereklidir (localhost hariç)
- Browser cache'i temizleyin
- DevTools'da "Update on reload" seçeneğini aktif edin

### Yükleme Prompt'u Görünmüyor
- HTTPS kullanıldığından emin olun
- Manifest dosyasının erişilebilir olduğunu kontrol edin
- Kullanıcı daha önce "Daha Sonra" seçmiş olabilir

### İkonlar Görünmüyor
- `/public/icons/` klasöründe tüm ikonların olduğunu kontrol edin
- Manifest.json'da icon path'lerini kontrol edin

## Sonraki Adımlar

### Gelişmiş Özellikler Eklenebilir:
- 🔔 Push bildirimleri
- 📱 Kamera erişimi (QR kod okuma)
- 📍 Konum servisleri
- 🔄 Background sync
- 💾 IndexedDB ile offline veri saklama

## Kaynaklar

- [PWA Documentation](https://web.dev/progressive-web-apps/)
- [Service Worker API](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)
- [Web App Manifest](https://developer.mozilla.org/en-US/docs/Web/Manifest)
