# Capacitor APK Build Rehberi

Bu rehber, Football Predictor uygulamasını Android APK'ya dönüştürmek için adım adım talimatlar içerir.

## Gereksinimler

### 1. Node.js ve npm
\`\`\`bash
node --version  # v18 veya üzeri
npm --version   # v9 veya üzeri
\`\`\`

### 2. Android Studio
- [Android Studio](https://developer.android.com/studio) indirin ve kurun
- Android SDK yükleyin (API Level 33 veya üzeri)
- Android SDK Build-Tools yükleyin

### 3. Java Development Kit (JDK)
- JDK 17 veya üzeri gerekli
- Android Studio ile birlikte gelir

## Kurulum Adımları

### Adım 1: Bağımlılıkları Yükleyin

\`\`\`bash
# Proje klasörüne gidin
cd BuProjeManuel

# Node modüllerini yükleyin
npm install
\`\`\`

### Adım 2: Capacitor'ı Başlatın

\`\`\`bash
# Capacitor'ı başlat (sadece ilk kez)
npx cap init "Football Predictor" "com.footballpredictor.app"

# Android platformunu ekle
npx cap add android
\`\`\`

### Adım 3: Projeyi Build Edin

\`\`\`bash
# Next.js projesini build edin
npm run build

# Build'i Capacitor'a kopyalayın
npx cap sync
\`\`\`

### Adım 4: Android Studio'da Açın

\`\`\`bash
# Android Studio'yu açın
npx cap open android
\`\`\`

### Adım 5: APK Oluşturun

Android Studio'da:

1. **Build** menüsüne gidin
2. **Build Bundle(s) / APK(s)** seçin
3. **Build APK(s)** tıklayın
4. Build tamamlandığında **"locate"** linkine tıklayın
5. APK dosyası: `android/app/build/outputs/apk/debug/app-debug.apk`

## Release APK (Play Store için)

### 1. Keystore Oluşturun

\`\`\`bash
keytool -genkey -v -keystore football-predictor.keystore -alias football-predictor -keyalg RSA -keysize 2048 -validity 10000
\`\`\`

### 2. Keystore Bilgilerini Ekleyin

`android/app/build.gradle` dosyasına ekleyin:

\`\`\`gradle
android {
    ...
    signingConfigs {
        release {
            storeFile file("../../football-predictor.keystore")
            storePassword "your-password"
            keyAlias "football-predictor"
            keyPassword "your-password"
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.release
            minifyEnabled false
            proguardFiles getDefaultProguardFile('proguard-android.txt'), 'proguard-rules.pro'
        }
    }
}
\`\`\`

### 3. Release APK Build Edin

Android Studio'da:
1. **Build** → **Generate Signed Bundle / APK**
2. **APK** seçin
3. Keystore bilgilerinizi girin
4. **release** build variant seçin
5. **Finish**

APK konumu: `android/app/build/outputs/apk/release/app-release.apk`

## Hızlı Komutlar

\`\`\`bash
# Tam build ve sync
npm run cap:build

# Sadece sync (kod değişikliklerinden sonra)
npm run cap:sync

# Android Studio'yu aç
npm run cap:open
\`\`\`

## Sorun Giderme

### Gradle Build Hatası
\`\`\`bash
cd android
./gradlew clean
cd ..
npx cap sync
\`\`\`

### SDK Bulunamadı
Android Studio'da:
- **Tools** → **SDK Manager**
- Android 13.0 (API 33) yükleyin
- Android SDK Build-Tools 33.0.0 yükleyin

### Port Çakışması
\`\`\`bash
# Next.js dev server'ı kapatın
# Sadece build edilmiş versiyonu kullanın
\`\`\`

## Test Etme

### Emulator'da Test
1. Android Studio'da AVD Manager açın
2. Bir emulator oluşturun (Pixel 5, API 33)
3. Emulator'ı başlatın
4. Android Studio'da **Run** butonuna tıklayın

### Gerçek Cihazda Test
1. Telefonda **Geliştirici Seçenekleri** açın
2. **USB Debugging** aktif edin
3. USB ile bilgisayara bağlayın
4. Android Studio'da cihazı seçin
5. **Run** butonuna tıklayın

## APK Boyutunu Küçültme

### 1. ProGuard Aktif Edin
`android/app/build.gradle`:
\`\`\`gradle
buildTypes {
    release {
        minifyEnabled true
        shrinkResources true
    }
}
\`\`\`

### 2. Gereksiz Dilleri Kaldırın
\`\`\`gradle
android {
    defaultConfig {
        resConfigs "tr", "en"
    }
}
\`\`\`

## Play Store'a Yükleme

1. [Google Play Console](https://play.google.com/console) hesabı oluşturun ($25 tek seferlik)
2. Yeni uygulama oluşturun
3. Release APK'yı yükleyin
4. Store listing bilgilerini doldurun
5. İncelemeye gönderin

## Güncelleme Yayınlama

\`\`\`bash
# 1. Kod değişikliklerini yapın
# 2. Version numarasını artırın (android/app/build.gradle)
# 3. Build edin
npm run build
npx cap sync

# 4. Android Studio'da yeni APK oluşturun
# 5. Play Console'a yükleyin
\`\`\`

## Önemli Notlar

- Her release için version code artırın
- Keystore dosyasını güvenli yerde saklayın (kaybederseniz güncelleme yapamazsınız)
- İlk onay 1-7 gün sürebilir
- Güncellemeler genelde 1-3 saat içinde onaylanır

## Destek

Sorun yaşarsanız:
- [Capacitor Docs](https://capacitorjs.com/docs)
- [Android Developer Docs](https://developer.android.com)
