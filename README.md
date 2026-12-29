# Emre Kesim · Portfolyo

Next.js App Router, TypeScript, Tailwind CSS, Framer Motion ve Lucide ile hazırlanan statik TR / EN portfolyo.

- `npm ci` ile bağımlılıkları kur, `npm run dev` ile geliştir.
- Metinleri, deneyimi, vaka çalışmalarını ve bağlantıları `data/portfolio.ts` içinde güncelle.
- `npm run lint` ve `npm run build` ile doğrula. İlk derlemede `next/font` için Google Fonts erişimi gerekir.
- Yerel statik önizleme için `python3 -m http.server 4173 --bind 127.0.0.1 --directory out` çalıştır.

## CV

Deneyim bölümü ve komut menüsü her iki dilde de `public/emre-kesim-resume.pdf` dosyasını indirir. CV’yi güncellemek için bu dosyayı değiştir. `npm run cv` yalnızca yerel `.cv-drafts/` dizininde taslak oluşturur.

## Yayın

Vercel veya Cloudflare Workers Static Assets üzerinde derleme komutu olarak `npm run build`, çıktı dizini olarak `out` kullan. `NEXT_PUBLIC_SITE_URL` değişkenini yayın adresine ayarla. Kanonik adres, paylaşım görselinin URL’si, site haritası ve robots.txt bu değeri kullanır. Ayarlanmazsa varsayılan adres `https://emrekesim.com.tr` olur.

Cloudflare Workers için `wrangler.jsonc` doğrudan `./out` klasörünü kullanır. Derlemeden sonra `npx wrangler dev` ile temiz URL’leri ve 404 sayfasını yerelde kontrol edebilirsin.

Canlı Senkron demosunda aynı origin üzerindeki iki sekmeyi kullan. Kopyalama için HTTPS veya localhost tercih et.

## Ölçüm ve gizlilik

Cloudflare Web Analytics için panelde manuel kurulum seç ve otomatik betik eklemeyi kapalı tut. Uygulama yalnızca üretim derlemesinde, adres çubuğundaki kök adres `profile.url` ile eşleştiğinde ölçüm yapar. Yerel önizleme ve `workers.dev` trafiği ölçülmez.

`app/analytics.ts` içinde Cloudflare’ın herkese açık site belirteci bulunur. Bunu değiştirmek için derleme sırasında `NEXT_PUBLIC_CLOUDFLARE_ANALYTICS_TOKEN` tanımla. Boş değer ölçümü kapatır. Hesap API anahtarı kullanma. Değişiklikten sonra yeniden derle ve yayımla. Yayında tarayıcının ağ panelinde `beacon.min.js` ve `/cdn-cgi/rum` isteklerini kontrol et.

Search Console için alan adı sahipliğini Google’ın verdiği DNS TXT kaydıyla doğrula ve `sitemap.xml` gönder. Bu yöntem için tarayıcı betiği gerekmez.

Yayın öncesi `/gizlilik/` ve `/privacy/` metinlerini gerçek hizmet sağlayıcıları, saklama uygulamaları, hukuki dayanaklar ve yurt dışına aktarım koşullarıyla karşılaştır. Çerez ve ölçüm ayarları değişirse iki metni de güncelle.
