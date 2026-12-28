# Emre Kesim · Portfolyo

Next.js App Router, TypeScript, Tailwind CSS, Framer Motion ve Lucide ile hazırlanan statik TR / EN portfolyo.

- `npm ci` ile bağımlılıkları kur, `npm run dev` ile geliştir.
- Metinleri, deneyimi, vaka çalışmalarını ve bağlantıları `data/portfolio.ts` içinde güncelle.
- `npm run lint` ve `npm run build` ile doğrula. İlk derlemede `next/font` için Google Fonts erişimi gerekir.
- Yerel statik önizleme için `python3 -m http.server 4173 --bind 127.0.0.1 --directory out` çalıştır.

## CV

Deneyim bölümü ve komut menüsü her iki dilde de `public/emre-kesim-resume.pdf` dosyasını indirir. CV’yi güncellemek için bu dosyayı değiştir. `npm run cv` yalnızca yerel `.cv-drafts/` dizininde taslak oluşturur.

## Yayın

Vercel veya Cloudflare Pages üzerinde derleme komutu olarak `npm run build`, çıktı dizini olarak `out` kullan. `NEXT_PUBLIC_SITE_URL` değişkenini yayın adresine ayarla. Kanonik adres, paylaşım görselinin URL’si, site haritası ve robots.txt bu değeri kullanır. Ayarlanmazsa varsayılan adres `https://emrekesim.pages.dev` olur.

Canlı Senkron demosunda aynı origin üzerindeki iki sekmeyi kullan. Kopyalama için HTTPS veya localhost tercih et.

## Vercel Web Analytics

Vercel panelinde projenin Analytics sekmesinden Web Analytics’i etkinleştir. Kök yerleşim, `@vercel/analytics/next` bileşenini yalnızca `VERCEL_ENV=production` ile derlendiğinde yükler. Yerel geliştirme, önizleme ve Cloudflare Pages derlemelerinde ziyaret kaydı yapılmaz. Vercel’de üretim yayını sonrasında tarayıcı ağ panelinde Analytics betiğini ve sayfa görüntüleme isteğini doğrula.
