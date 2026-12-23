# Bodur Ticaret PHP Sürümü

Bu klasör, Bodur Ticaret sitesinin PHP tabanlı sürümüdür. Tasarım, logo, WhatsApp hattı, ürün görselleri ve responsive yapı korunmuştur.

## Mac'te yerel çalıştırma

Terminal'de bu klasöre girin:

```bash
cd php-version
php -S localhost:8000
```

Ardından tarayıcıda `http://localhost:8000` adresini açın.

## GitHub Actions ile otomatik dağıtım

`main` dalına push yapıldığında veya GitHub Actions içinden `Deploy to hosting`
iş akışı elle çalıştırıldığında proje dosyaları FTP ile sunucuya yüklenir.
FTP hesabınızın başlangıç dizini doğrudan sitenin `public` web kök dizinine
bağlı olmalıdır; iş akışı bu dizine (`./`) yükleme yapar.

GitHub deposunda **Settings > Secrets and variables > Actions** bölümünden
aşağıdaki repository secrets değerlerini ekleyin:

- `FTP_SERVER` — FTP sunucu adresi (ör. hosting sağlayıcınızın verdiği adres)
- `FTP_USERNAME` — FTP kullanıcı adı
- `FTP_PASSWORD` — FTP parolası

`bodurticaret.com` FTP sunucu adresinizse `FTP_SERVER` secret'ına bu değeri
girin. Gizli değerleri dosyalara veya GitHub'a commit etmeyin. Hosting
sağlayıcınız FTPS destekliyorsa FTP yerine FTPS kullanılması önerilir.

İş akışının durumunu GitHub deposundaki **Actions** sekmesinden kontrol
edebilirsiniz.

## Manuel hosting yüklemesi

`php-version` klasörünün içindeki tüm dosyaları PHP destekli hosting'in `public_html` veya benzeri web kök klasörüne yükleyin. Ana dosya `index.php`'dir.

## İletişim formu

Form verileri PHP `POST` ile işlenir. Sunucuda `mail()` yapılandırılmışsa `onder_efe38@hotmail.com` adresine e-posta gönderilir. Hosting sağlayıcınız `mail()` fonksiyonunu kapatmışsa SMTP veya hosting'in e-posta API'si ayrıca yapılandırılmalıdır.

## Eklenen dükkan fotoğrafları

- `assets/img/dukkan/dukkan-dis-1.jpg` — Hero alanı ve mağaza kartı
- `assets/img/dukkan/dukkan-ic-13.jpg` — Hakkımızda bölümü
- `assets/img/dukkan/dukkan-ic-4.jpg`, `dukkan-ic-22.jpg` — Dükkan galerisi
- `assets/img/dukkan/depo-1.jpg` — Depo ve stok galerisi
- `assets/img/dukkan/dukkan-dis-2.jpg` — Dış ürün alanı galerisi

Çimento ve çivi ürün görselleri şimdilik değiştirilmedi. Bu ürünlerin yeni fotoğrafları geldiğinde ilgili ürün kartlarına ayrıca yerleştirilecektir.
