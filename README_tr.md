# CodeSnip | Yeni Nesil Kod ve Prompt Yöneticisi

<p align="center">
  <img src="https://img.shields.io/badge/Sürüm-26Q4-00ADB5?style=for-the-badge" alt="Sürüm 26Q4">
  <img src="https://img.shields.io/static/v1?label=Geli%C5%9Ftirme&message=Electron&color=47848F&style=for-the-badge" alt="Electron ile geliştirildi">
  <img src="https://img.shields.io/static/v1?label=Lisans&message=MIT&color=green&style=for-the-badge" alt="MIT Lisansı">
</p>

<p align="center">
  <a href="README_tr.md">
    <img src="https://img.shields.io/badge/Dil-Türkçe-red?style=for-the-badge" alt="Türkçe">
  </a>
  <a href="README.md">
    <img src="https://img.shields.io/badge/Language-English-blue?style=for-the-badge" alt="English">
  </a>
</p>

<p align="center">
  Kod parçacıklarını, terminal komutlarını ve yapay zekâ promptlarını yönetmek için geliştirilmiş modern, hızlı ve çevrimdışı öncelikli bir masaüstü uygulaması.
</p>

<p align="center">
  <img width="1920" alt="CodeSnip uygulama önizlemesi" src="https://github.com/user-attachments/assets/1e01968b-ef57-46bb-a8e7-743f0b2e65e5">
</p>

<p align="center">
  <a href="CONTRIBUTING_TR.md">Katkıda bulunma</a> ·
  <a href="SECURITY_TR.md">Güvenlik</a> ·
  <a href="ROADMAP_TR.md">Yol haritası</a>
</p>

---

## Genel Bakış

**CodeSnip**, geliştiricilerin ve yapay zekâ meraklılarının kod parçacıklarını, terminal komutlarını ve promptlarını düzenlemesine ve yeniden kullanmasına yardımcı olmak için geliştirilmiş Electron tabanlı bir masaüstü uygulamasıdır.

Kategoriler oluşturun, koleksiyonunuzda arama yapın, kodları anında kopyalayın ve Base64 kodlamasıyla parçacıklarınızı paylaşın. CodeSnip, uygulama verilerini yerel olarak saklayarak kişisel koleksiyonunuzun cihazınızda kalmasını sağlar.

## Özellikler

- **Kod Parçacığı Yönetimi:** Yeniden kullanılabilir kod parçacıklarınızı düzenleyin ve yönetin.
- **Spotlight Araması:** Sezgisel arayüzü sayesinde içeriklerinizi hızlıca bulun.
- **Hızlı İşlemler:** Desteklenen kısayollar aracılığıyla doğrudan yeni parçacıklar ekleyin ve mevcut olanlara erişin.
- **Kod Parçacığı Paylaşımı:** Base64 kodlaması kullanarak parçacık verilerinizi paylaşın.
- **Çok Dilli Arayüz:** Türkçe, İngilizce ve İspanyolca dil desteği.
- **Kategori Yönetimi:** Kod parçacıklarınızı kategorilere ayırarak düzenli tutun.
- **Yerel Depolama:** Koleksiyonunuzu kendi cihazınızda saklayın.
- **Çevrimdışı Öncelikli Tasarım:** Temel işlevler internet bağlantısı olmadan çalışacak şekilde tasarlanmıştır.
- **Liquid Glass Arayüzü:** Sadelik ve kullanılabilirliğe odaklanan modern bir masaüstü arayüzü.
- **Duyarlı Koleksiyonlar:** Kod parçacıkları gruplar hâlinde çizilir, Prism yalnızca yeni kodları renklendirir ve arama girişleri kısa süreli bekletilir.
- **Çoklu Platform Derlemeleri:** Windows kurulum sihirbazı ve taşınabilir EXE, macOS universal DMG/ZIP/PKG ve Linux AppImage, DEB, RPM ve tar.gz paketleri.

> [!NOTE]
> CodeSnip, yerel veri depolama ve çevrimdışı kullanım için tasarlanmıştır. Varsa harici kaynaklara bağlı özellikler internet bağlantısı gerektirebilir.

## Kurulum

### Hazır paketi çalıştırma

İşletim sisteminize uygun paketi [GitHub Releases](https://github.com/CodeSnip-DevTeam/CodeSnip/releases) sayfasından indirin. Hazır paketler Node.js veya npm gerektirmez.

- **Windows:** İsteğe bağlı kısayollar ve kurulum konumu seçimi sunan `CodeSnip-Setup-26.4.0.exe` veya kurulum gerektirmeyen taşınabilir `.exe`.
- **macOS:** Apple Silicon ve Intel için universal `.dmg`, `.zip` veya `.pkg`. Derlemeler varsayılan olarak imzalanıp notarize edilmez; macOS bir güvenlik uyarısı gösterebilir.
- **Linux x64:** Taşınabilir AppImage, kurulabilir `.deb` veya `.rpm`, ya da genel amaçlı `.tar.gz`.
- **Slackware ve Gentoo:** Genel amaçlı `.tar.gz` paketini kullanın; CodeSnip'i başlatmadan önce dağıtımınızın paket yöneticisiyle Electron çalışma zamanı kütüphanelerini (GTK 3, NSS, X11/XCB, ALSA ve grafik sürücüsü kütüphaneleri) kurun.

### Kaynak koddan derleme

#### Gereksinimler

- [Node.js](https://nodejs.org/) v22.12 veya üzeri
- npm
- Git

### 1. Depoyu klonlayın

```bash
git clone https://github.com/CodeSnip-DevTeam/CodeSnip.git
```

### 2. Proje dizinine girin

```bash
cd CodeSnip
```

### 3. Bağımlılıkları yükleyin

```bash
npm install
```

### 4. Mevcut işletim sisteminiz için derleyin

```bash
npm run dist:win       # Windows kurulum sihirbazı ve taşınabilir EXE
npm run dist:win:setup # Yalnızca Windows kurulum sihirbazı
npm run dist:mac    # macOS universal DMG, ZIP ve PKG
npm run dist:linux  # Linux AppImage, DEB, RPM ve tar.gz
```

Windows, macOS veya Linux üzerinde o sisteme uygun komutu çalıştırın. Windows derlemesi kurulum sihirbazı ve taşınabilir EXE; macOS universal DMG, ZIP ve PKG; Linux ise taşınabilir AppImage, kurulabilir DEB/RPM ve genel amaçlı tar.gz oluşturur. Derleme çıktıları `dist/` klasörüne yazılır.

## Ekran Görüntüleri

<p align="center">
  <img width="1920" alt="CodeSnip ekran görüntüsü 1" src="https://github.com/user-attachments/assets/e31ec191-3f60-4b64-9a4b-7a8306fd653d">
  <br><br>
  <img width="1920" alt="CodeSnip ekran görüntüsü 2" src="https://github.com/user-attachments/assets/83036436-5c32-43c4-aa88-24eea23bbb24">
</p>

## Klavye Kısayolları

| Kısayol | Açıklama |
|---|---|
| `Ctrl + Shift + S` | CodeSnip'i ön plana getirir ve Spotlight aramasını açar. Uygulama arka plandayken de çalışır. |
| `Ctrl + Space` | Uygulama etkinken Spotlight aramasını açar veya kapatır. |
| `Esc` | Açık olan Spotlight arama panelini kapatır. |
| `Space` | Seçili arama sonucu için Quick Look önizlemesini açar. |
| `Yukarı / Aşağı Ok` | Spotlight arama sonuçları arasında gezinir. |
| `Enter` | Seçilen kodu ana arama çubuğuna aktarır veya desteklenen hızlı ekleme işlemini gerçekleştirir. |

> [!NOTE]
> Kısayolların kullanılabilirliği mevcut uygulama durumuna ve işletim sistemine bağlı olarak değişebilir.

## Kullanılan Teknolojiler

- [Electron](https://www.electronjs.org/)
- JavaScript
- HTML5
- CSS3
- [Node.js](https://nodejs.org/)

## Proje belgeleri

- [Katkıda bulunma rehberi](CONTRIBUTING_TR.md)
- [Güvenlik politikası](SECURITY_TR.md)
- [Yol haritası](ROADMAP_TR.md)
- [English README](README.md)
- [English contributing guide](CONTRIBUTING.md)
- [English security policy](SECURITY.md)
- [English roadmap](ROADMAP.md)

## Lisans

CodeSnip, [MIT Lisansı](LICENSE) kapsamında dağıtılmaktadır.

## Geliştirici Ekibi

[CodeSnip Geliştirme Ekibi](https://github.com/CodeSnip-DevTeam)

---

<p align="center">
 CodeSnip | Kodlarını her zaman elinin altında tutmak isteyen geliştiriciler için geliştirildi.
</p>
