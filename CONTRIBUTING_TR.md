# CodeSnip'e katkıda bulunma

CodeSnip'i geliştirmekle ilgilendiğiniz için teşekkürler. Hata bildirimleri, dokümantasyon düzeltmeleri ve kapsamı net kod katkıları memnuniyetle karşılanır.

## Hata bildirme

1. Benzer bir bildirim olup olmadığını [mevcut issue'larda](https://github.com/CodeSnip-DevTeam/CodeSnip/issues) arayın.
2. CodeSnip sürümünü, işletim sistemini, yeniden oluşturma adımlarını ve beklenen/gerçek davranışı içeren bir issue açın.
3. Günlüklerden ve ekran görüntülerinden kişisel kod parçacıklarını, kimlik bilgilerini ve diğer özel verileri çıkarın.

Güvenlik açığı şüpheniz varsa herkese açık issue açmayın; [SECURITY_TR.md](SECURITY_TR.md) yönergelerini izleyin.

## Projeyi kurma

Gereksinimler: Git, npm ve [Node.js 22.12 veya üzeri](https://nodejs.org/).

```bash
git clone https://github.com/CodeSnip-DevTeam/CodeSnip.git
cd CodeSnip
npm ci
npm start
```

## Değişiklik yapma ve doğrulama

1. Depoyu fork edin ve kapsamı belirli bir dal oluşturun.
2. Değişiklikleri tek bir hata düzeltmesi veya özellikle sınırlı tutun. Davranış değişiyorsa ilgili README'yi veya belgeyi güncelleyin.
3. Pull request açmadan önce JavaScript sözdizimini kontrol edin:

   ```bash
   node --check main.js
   node --check preload.js
   node --check renderer.js
   node --check q3-5.js
   ```

4. Mümkünse hedef işletim sisteminde derleyin:

   ```bash
   npm run dist:win
   npm run dist:mac
   npm run dist:linux
   ```

   Yalnızca test ettiğiniz platformun komutunu çalıştırın. Windows derlemesi kurulum sihirbazı ve taşınabilir uygulama üretir. Derleme çıktıları `dist/` klasörüne yazılır ve depoya eklenmemelidir.

5. Pull request'inizde değişikliğin özetini, gerekçesini ve çalıştırdığınız kontrolleri belirtin. Arayüz değişikliklerine ekran görüntüsü ekleyin.

## Proje notları

- CodeSnip çevrimdışı öncelikli bir Electron uygulamasıdır; kullanıcı kodları ve ayarları yerel olarak saklanır.
- Örnek veya test verilerine kişisel kod, kimlik bilgisi, API anahtarı ya da gerçek kullanıcı verisi eklemeyin.
- `package.json` içinde şu anda yapılandırılmış otomatik test komutu yoktur; çalıştırmadığınız testleri başarılı olarak bildirmeyin.

## Lisans

Katkıda bulunarak değişikliklerinizin depodaki [MIT Lisansı](LICENSE) kapsamında dağıtılmasını kabul edersiniz.
