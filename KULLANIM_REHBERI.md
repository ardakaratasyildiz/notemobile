# NoteMobile - Kurulum ve Çalıştırma Rehberi

## 🚀 Hızlı Başlangıç

### Android'de Çalıştırma

1. **Android emülatör veya cihaz hazırlayın:**
   - Android Studio'yu açın
   - AVD Manager'dan bir emülatör başlatın
   - VEYA fiziksel Android cihazınızı USB ile bağlayın

2. **Uygulamayı çalıştırın:**
```bash
npm run android
```

### iOS'ta Çalıştırma (Sadece macOS)

> ⚠️ **Önemli:** iOS için Xcode'un tam sürümü gereklidir.

1. **Xcode Kurulumu:**
   - App Store'dan Xcode'u indirin ve kurun
   - Komut satırı araçlarını ayarlayın:
   ```bash
   sudo xcode-select --switch /Applications/Xcode.app/Contents/Developer
   ```

2. **CocoaPods bağımlılıklarını yükleyin:**
```bash
cd ios
bundle install
bundle exec pod install
cd ..
```

3. **Uygulamayı çalıştırın:**
```bash
npm run ios
```

## 📱 Uygulama Özellikleri

### 1. Not Ekleme
- Ana ekranda **+** butonuna bas
- Başlık ve içerik gir
- Kategori ve etiket ekle (opsiyonel)
- **Kaydet** butonuna bas

### 2. Link Kaydetme
Herhangi bir sosyal medya linkini kaydet:
- **+** butonuna bas
- Linki yapıştır (otomatik algılanır)
- Önizleme otomatik yüklenir
- Notunu ekle ve kaydet

Desteklenen platformlar:
- 📺 YouTube
- 📷 Instagram
- 🐦 Twitter/X
- 🎵 TikTok
- 💼 LinkedIn
- 🎮 ve daha fazlası...

### 3. Diğer Uygulamalardan Paylaşma
1. Instagram/YouTube/Twitter'da bir gönderi aç
2. **Paylaş** butonuna tıkla
3. **NoteMobile** uygulamasını seç
4. Link otomatik olarak kaydedilir

### 4. Notları Yönetme

**Sabitleme:**
- Nota uzun bas
- "Sabitle" seçeneğini seç
- Sabitlenmiş notlar listenin en üstünde görünür

**Silme:**
- Nota uzun bas
- "Sil" seçeneğini seç
- Onaylayın

**Arama:**
- Alt menüden "Ara" sekmesine git
- Arama kutusuna yaz
- Başlık, içerik ve etiketlerde arama yapar

### 5. Kategoriler
- "Kategoriler" sekmesinden tüm kategorileri gör
- Notları kategorilere göre organize et
- Popüler kategoriler:
  - 💼 İş
  - 👤 Kişisel
  - 💡 Fikirler
  - 📚 Okuma
  - 🎬 İzlenecek

## 🛠️ Geliştirme

### Metro Bundler'ı Başlatma
```bash
npm start
```

### Önbelleği Temizleme
```bash
npm start -- --reset-cache
```

### Android Build Temizleme
```bash
cd android
./gradlew clean
cd ..
```

## ⚙️ Sorun Giderme

### Problem: Metro Bundler çalışmıyor
**Çözüm:**
```bash
npx react-native start --reset-cache
```

### Problem: Android build hatası
**Çözüm:**
```bash
cd android
./gradlew clean
cd ..
npx react-native run-android
```

### Problem: iOS pods yüklenemiyor
**Çözüm:**
```bash
cd ios
rm -rf Pods Podfile.lock
bundle exec pod install
cd ..
```

### Problem: Xcode bulunamıyor
**Çözüm:**
```bash
sudo xcode-select --switch /Applications/Xcode.app/Contents/Developer
sudo xcodebuild -license accept
```

## 📦 Veri Saklama

- Tüm veriler cihazda yerel olarak saklanır
- AsyncStorage kullanılır
- Hiçbir veri sunucuya gönderilmez
- Uygulama silindiğinde tüm veriler kaybolur

## 🎨 Özelleştirme İpuçları

### Renkleri Değiştirme
`src/components/NoteCard.tsx` ve `src/screens/` klasöründeki dosyalarda:
```typescript
const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',  // Buradan değiştir
    // ...
  },
});
```

### Yeni Kategori İkonu Ekleme
`src/screens/CategoriesScreen.tsx` dosyasında:
```typescript
const getCategoryIcon = (category: string): string => {
  // Yeni kategori ekle
  if (lower.includes('müzik')) return '🎵';
  // ...
};
```

## 📝 Kullanım Örnekleri

### Örnek 1: YouTube Videosu Kaydetme
1. YouTube'da ilginç bir video bul
2. Paylaş → NoteMobile
3. "İzlenecekler" kategorisi ekle
4. Etiket: #video, #eğitim

### Örnek 2: Instagram Gönderisi Kaydetme
1. Instagram'da bir gönderi aç
2. Paylaş → NoteMobile
3. Kendi notunu ekle
4. Kategori: İlham Verici

### Örnek 3: Hızlı Fikir Notu
1. + butonuna bas
2. Fikrni yaz
3. Kategori: Fikirler
4. Etiket: #önemli, #proje

## 🔥 İpuçları

1. **Sabitleme Özelliğini Kullan**: Önemli notları sabitle
2. **Etiketlerle Organize Et**: Notlarını kolayca bul
3. **Kategorileri Akıllıca Kullan**: Birkaç ana kategori yeterli
4. **Düzenli Temizlik Yap**: Eski notları sil
5. **Arama Özelliğinden Faydalın**: Her şeyi hızlıca bul

## 🆘 Yardım

Herhangi bir sorunla karşılaşırsan:
1. Bu rehberi kontrol et
2. README.md dosyasına bak
3. GitHub Issues'da sor

---

**Keyifli kullanımlar! 📝✨**
