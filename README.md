# 📝 NoteMobile - Hızlı Not ve Link Kaydetme Uygulaması

NoteMobile, anlık notlarınızı ve sosyal medya linklerinizi tek bir yerde toplamanızı sağlayan, hem Android hem iOS için geliştirilmiş modern bir mobil uygulamadır.

## ✨ Özellikler

### 🎯 Temel Özellikler
- **Hızlı Not Alma**: Anlık olarak metin notları oluşturun
- **Link Kaydetme**: Instagram, YouTube, Twitter ve diğer platformlardan linkleri kaydedin
- **Otomatik Link Algılama**: Yapıştırdığınız linkler otomatik olarak algılanır
- **Link Önizleme**: Kaydedilen linkler için görsel önizlemeler
- **Kategori Sistemi**: Notlarınızı kategorilere ayırarak organize edin
- **Etiketleme**: Notlarınızı etiketlerle işaretleyin
- **Sabitleme**: Önemli notları en üstte tutun
- **Arama**: Tüm notlarınızda hızlıca arama yapın
- **Paylaşım**: Notlarınızı diğer uygulamalarla paylaşın

### 📱 Platform Desteği
- **Instagram**: Instagram gönderilerini ve hikayelerini kaydedin
- **YouTube**: YouTube videolarını kaydedin
- **Twitter/X**: Tweet'leri kaydedin
- **TikTok**: TikTok videolarını kaydedin
- **Genel Web**: Herhangi bir web sitesinden link kaydedin

## 🚀 Kurulum

### Gereksinimler
- Node.js 18 veya üzeri
- React Native CLI
- Android Studio (Android için)
- Xcode (iOS için, sadece macOS)

### Adımlar

1. **Bağımlılıkları yükleyin:**
```bash
npm install
```

2. **iOS için (sadece macOS):**
```bash
cd ios
bundle install
bundle exec pod install
cd ..
```

3. **Android için uygulamayı çalıştırın:**
```bash
npm run android
# veya
npx react-native run-android
```

4. **iOS için uygulamayı çalıştırın:**
```bash
npm run ios
# veya
npx react-native run-ios
```

## 📖 Kullanım

### Not Ekleme
1. Ana ekranda sağ alttaki **+** butonuna tıklayın
2. Başlık ve içerik girin
3. İsterseniz kategori ve etiket ekleyin
4. **Kaydet** butonuna tıklayın

### Link Kaydetme
1. **+** butonuna tıklayın
2. İçerik alanına linki yapıştırın
3. Link otomatik olarak algılanır ve önizleme yüklenir
4. İsterseniz başlık ve açıklama ekleyin
5. **Kaydet** butonuna tıklayın

### Diğer Uygulamalardan Paylaşma
1. Instagram, YouTube vb. uygulamalarda paylaş butonuna tıklayın
2. Paylaşım menüsünden **NoteMobile** uygulamasını seçin
3. Not otomatik olarak oluşturulur

### Not Yönetimi
- **Sabitleme**: Nota uzun basın ve "Sabitle" seçin
- **Silme**: Nota uzun basın ve "Sil" seçin
- **Görüntüleme**: Nota tıklayarak detayları görün
- **Arama**: Arama sekmesinden notlarınızda arayın

## 🏗️ Proje Yapısı

```
NoteMobile/
├── src/
│   ├── components/       # Yeniden kullanılabilir bileşenler
│   │   └── NoteCard.tsx # Not kartı bileşeni
│   ├── navigation/       # Navigasyon yapısı
│   │   └── AppNavigator.tsx
│   ├── screens/          # Uygulama ekranları
│   │   ├── HomeScreen.tsx
│   │   ├── AddNoteScreen.tsx
│   │   ├── NoteDetailScreen.tsx
│   │   ├── SearchScreen.tsx
│   │   └── CategoriesScreen.tsx
│   ├── types/            # TypeScript tipleri
│   │   └── index.ts
│   └── utils/            # Yardımcı fonksiyonlar
│       ├── storage.ts   # AsyncStorage işlemleri
│       └── helpers.ts   # Link ve tarih yardımcıları
├── android/              # Android native kod
├── ios/                  # iOS native kod
└── App.tsx              # Ana uygulama dosyası
```

## 🛠️ Teknolojiler

- **React Native 0.82** - Mobil uygulama framework'ü
- **TypeScript** - Tip güvenli JavaScript
- **React Navigation** - Navigasyon yönetimi
- **AsyncStorage** - Yerel veri saklama
- **React Native Share** - Paylaşım özellikleri
- **React Native Vector Icons** - İkonlar

## 📦 Kullanılan Kütüphaneler

```json
{
  "@react-navigation/native": "^6.x",
  "@react-navigation/bottom-tabs": "^6.x",
  "@react-navigation/stack": "^6.x",
  "@react-native-async-storage/async-storage": "^2.x",
  "react-native-screens": "^4.x",
  "react-native-safe-area-context": "^4.x",
  "react-native-vector-icons": "^10.x",
  "react-native-share": "^12.x"
}
```

## 🎨 Özelleştirme

### Renkler
Ana renk paleti `src/screens` ve `src/components` dosyalarındaki StyleSheet bölümlerinde tanımlanmıştır. Kendi markanıza uygun renkleri kullanabilirsiniz.

### Kategoriler
Yeni kategori ikonları için `src/screens/CategoriesScreen.tsx` dosyasındaki `getCategoryIcon` fonksiyonunu düzenleyin.

### Link Platformları
Yeni platform desteği eklemek için `src/utils/helpers.ts` dosyasındaki `getPlatformName` fonksiyonunu güncelleyin.

## 🔒 Veri Güvenliği

- Tüm veriler cihazda yerel olarak saklanır
- Hiçbir veri sunucuya gönderilmez
- AsyncStorage kullanılarak güvenli depolama

## 🐛 Sorun Giderme

### iOS Pods Hatası
Xcode tam kurulu değilse pod install başarısız olabilir. Xcode'u App Store'dan indirip kurduktan sonra:
```bash
sudo xcode-select --switch /Applications/Xcode.app/Contents/Developer
cd ios && pod install
```

### Android Build Hatası
Gradle önbelleğini temizleyin:
```bash
cd android
./gradlew clean
cd ..
npx react-native run-android
```

### Metro Bundler Hatası
Önbelleği temizleyin:
```bash
npx react-native start --reset-cache
```

## 📱 Kullanım Örnekleri

### YouTube Videosu Kaydetme
1. YouTube uygulamasında bir video açın
2. Paylaş butonuna tıklayın
3. NoteMobile'ı seçin
4. Video linki otomatik olarak kaydedilir

### Kategorilerle Organize Etme
- **İş**: İşle ilgili linkler ve notlar
- **Kişisel**: Kişisel konular
- **İzlenecek**: İzlenecek videolar
- **Okunacak**: Okunacak makaleler

## 🤝 Katkıda Bulunma

Bu proje açık kaynak değildir, ancak önerilerinizi github issues üzerinden paylaşabilirsiniz.

## 📄 Lisans

Bu proje özel kullanım içindir.

## 👨‍💻 Geliştirici

NoteMobile, modern React Native teknolojileri kullanılarak geliştirilmiştir.

## 🆘 Destek

Sorularınız için GitHub Issues kullanabilirsiniz.

---

**Not**: Bu uygulama şu anda geliştirme aşamasındadır. Üretim kullanımı için ek testler ve optimizasyonlar gerekebilir.
