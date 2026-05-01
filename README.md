# LoveWrapped ✨

Spotify Wrapped tarzında tasarlanmış, çiftlerin birlikte geçirdiği yılı kutlamak için hazırlanan estetik ve interaktif bir web uygulaması.

![LoveWrapped Preview](img/example.jpg)

## 🚀 Özellikler

- **Spotify Wrapped Deneyimi:** Scroll-snap özelliği ile akıcı, sayfa sayfa kaydırılan modern bir yapı.
- **Dinamik Arka Planlar:** Her bölüm için özenle seçilmiş, hareketli gradyan geçişleri.
- **İnteraktif Efektler:**
  - Sayfa geçişlerinde tetiklenen konfeti yağmuru (Canvas Confetti).
  - Arka planda sürekli uçuşan estetik kalp animasyonları.
  - Müzik çalma/durdurma kontrolü.
- **Otomatik İstatistikler:** Belirlediğiniz tarihlere göre kaç gündür birlikte olduğunuzu, nişanlı kaldığınızı veya düğüne ne kadar kaldığını otomatik hesaplar.
- **Mobil Uyumluluk:** iOS çentik (safe-area) desteği ve tüm mobil cihazlarla tam uyumlu responsive tasarım.

## 🛠️ Kurulum ve Özelleştirme

Projeyi kendi anılarınızla doldurmak oldukça basittir:

1.  **Görselleri Değiştirin:** `img/` klasörü içerisine fotoğraflarınızı ekleyin ve `index.html` içindeki `background-image: url('img/...')` kısımlarını kendi dosya adlarınızla güncelleyin.
2.  **Metinleri Düzenleyin:** `<h1>` ve `<p>` etiketleri arasındaki örnek metinleri kendi anılarınıza göre değiştirin.
3.  **Tarihleri Ayarlayın:** `index.html` dosyasının en altındaki JavaScript bölümünde bulunan şu tarihleri kendinize göre düzenleyin:
    ```javascript
    const loveStart = new Date(2023, 0, 1);    // Tanışma/Birliktelik tarihi
    const engagedStart = new Date(2024, 5, 15); // Nişan tarihi
    const weddingDate = new Date(2025, 8, 20);  // Düğün tarihi
    ```
4.  **Müziği Değiştirin:** `img/sarki.mp3` dosyasını kendi favori şarkınızla değiştirin.

## 📦 Kullanılan Teknolojiler

- **HTML5 & Semantic Elements**
- **CSS3:** Flexbox, CSS Grid, Animations, Glassmorphism, Safe-area insets.
- **JavaScript (Vanilla):** Scroll event handling, Date calculations, DOM manipulation.
- **Canvas Confetti:** Kutlamalar için hafif ve güçlü bir efekt kütüphanesi.

## 📝 Notlar

- Uygulama en iyi deneyim için mobil cihazlarda görüntülenmek üzere optimize edilmiştir.
- Tarayıcı politikaları gereği müzik otomatik başlamaz; kullanıcının "Özeti Başlat" butonuna basması veya oynat tuşuna tıklaması gerekir.

---
Hazırlayan: [Kaeru](https://github.com/kaeruishere)
