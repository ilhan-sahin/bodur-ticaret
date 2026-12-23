# Bodur Ticaret Yapı Malzemeleri - Kurumsal Web Sitesi

Bu proje, **"Bodur Ticaret Yapı Malzemeleri"** için modern, estetik, responsive ve WCAG 2.1 web erişilebilirlik standartlarına tam uyumlu tek sayfalık (single-page) kurumsal bir web sitesidir.

---

## 📁 Proje Klasör Yapısı
Talimatlarda istenen semantik ve modüler yapı eksiksiz olarak oluşturulmuştur:

```
├── index.html                   # Semantik HTML5 ana şablon ve erişilebilir etiketler
├── assets/
│   ├── css/
│   │   └── style.css            # Kurumsal Mavi & Beyaz tasarım, responsive ve a11y stilleri
│   ├── js/
│   │   ├── main.js              # Preloader, mobil menü, scroll ve form yönetimi
│   │   └── three-animation.js   # 60fps optimize, fareye duyarlı 3D inşaat sahnesi (Three.js)
│   └── img/                     # Ürün ve yetkili görsel şablonları (Demir, Çimento, Tuğla vb.)
```

---

## 🖼️ Kendi Görsellerinizi Nasıl Eklersiniz? (Geliştirici Rehberi)

1. **Yetkili / Dükkan Fotoğrafı Değiştirme:**
   - Kendi fotoğrafınızı `assets/img/onder-sahin.jpg` adıyla `assets/img/` klasörüne atmanız yeterlidir.
   - İlgili yer `index.html` içinde `<!-- GELİŞTİRİCİ NOTU / GÖRSEL DEĞİŞTİRME: Önder Şahin... -->` şeklinde açıkça belirtilmiştir.

2. **9 Temel Ürün Görselini Değiştirme:**
   - `assets/img/` klasörü içerisine kendi ürün fotoğraflarınızı şu dosya adlarıyla yükleyebilirsiniz:
     - `demir.jpg` (İnşaat Demiri)
     - `cimento.jpg` (Çimento Torbası)
     - `kirec.jpg` (Sönmüş Kireç)
     - `tugla.jpg` (Tuğla Çeşitleri)
     - `alci.jpg` (Sıva ve Saten Alçı)
     - `civi.jpg` (Çivi ve Bağ Teli)
     - `komur.jpg` (Kalorifer Kömürü)
     - `cinko.jpg` (Çinko ve Sac)
     - `nalburiye.jpg` (Nalburiye ve Hırdavat)

3. **Hero Arka Plan Fotoğrafı Alternatifi:**
   - İstenirse Three.js 3D sahnesi yerine dükkan veya şantiye görseli kullanılabilir.
   - `assets/css/style.css` dosyasında en üstte yer alan `.hero-custom-bg` yorum satırını kaldırarak aktif edebilirsiniz.

---

## 🚀 Öne Çıkan Özellikler

- **Renk Paleti:** Beyaz zeminler, kurumsal lacivert ve canlı kobalt mavisi vurgular.
- **Three.js Animasyonu:** Fare hareketlerine duyarlı 3D inşaat yapı bloğu ve yörünge elemanları (60fps optimize).
- **Preloader:** İnşaat temalı zarif açılış yükleyicisi.
- **Erişilebilirlik (WCAG 2.1):** Atlama bağlantısı (`skip-link`), ARIA etiketleri, kontrastlı butonlar ve klavye navigasyon desteği.
- **İletişim & Harita:** Tıklanabilir doğrudan arama (`tel:05337107642`), e-posta bağlantısı ve talimatta belirtilen Google Haritalar iframe entegrasyonu.
