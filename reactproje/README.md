# ⚛️ Gelişmiş React + TSX Eğitim Portalı

Bu proje, bir web arayüzü geliştirme ödevi amacıyla tasarlanmış, yan menü barındırmayan, responsive bir **Üst Navigasyon Kontrol Mekanizmasına** sahip kurumsal standartta bir eğitim sayfası uygulamasıdır.

## 🚀 Öne Çıkan Teknik ve Yapısal Özellikler
1. **Üst Menü Düzeni (Top Navigation):** Proje gereksinimlerine sadık kalınarak, tüm kontrol sekmeleri ve etkileşim alanları en üst bölüme yerleştirilmiş ve yapışkan (sticky) hale getirilmiştir.
2. **Derinleştirilmiş İçerik Kalitesi:** TSX kuralları, Props yapıları ve Hooks mekanizmaları teorik açıklamalar ve gerçekçi kod blokları ile sunulmuştur.
3. **Çift Etkileşim Bileşeni:**
   - Sekme değiştirici üst menü (Tab System)
   - Dinamik Veri Değişimli Canlı Sayaç (State Counter)
   - Seçenek doğrulama algoritmalı interaktif Bilgi Testi Modülü (Quiz System)
4. **Modüler Tip Güvenliği:** Projede kullanılan tüm veri transfer kalıpları `src/types/index.ts` dosyası içerisinde strict (katı) kurallara göre tanımlanmıştır.

## 🛠️ Kurulum ve Çalıştırma Yönergesi

Projenin yerel bilgisayarınızda sorunsuz derlenmesi için aşağıdaki adımları sırasıyla uygulayınız:

```bash
# 1. Proje dizinine terminal üzerinden giriş yapın
cd react-tsx-egitim

# 2. Gerekli tüm TypeScript paketlerini ve kütüphane bağımlılıklarını kurun
npm install

# 3. Vite yerel geliştirme sunucusunu başlatın
npm run dev