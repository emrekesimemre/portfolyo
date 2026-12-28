# Emre Kesim · Portfolyo

Next.js App Router, TypeScript, Tailwind CSS, Framer Motion ve Lucide ile hazırlanan statik TR / EN portfolyo.

- `npm ci` ile bağımlılıkları kur, `npm run dev` ile geliştir.
- Metinleri, deneyimi, vaka çalışmalarını ve bağlantıları `data/portfolio.ts` içinde güncelle.
- `npm run lint` ve `npm run build` ile doğrula. İlk derlemede `next/font` için Google Fonts erişimi gerekir.
- Yerel statik önizleme için `python3 -m http.server 4173 --bind 127.0.0.1 --directory out` çalıştır.

## Yayın

Vercel veya Cloudflare Pages üzerinde derleme komutu olarak `npm run build`, çıktı dizini olarak `out` kullan. `NEXT_PUBLIC_SITE_URL` değişkenini yayın adresine ayarla. Ayarlanmazsa Open Graph adresi `https://emrekesim.pages.dev` olur.

Canlı Senkron demosunda aynı origin üzerindeki iki sekmeyi kullan. Kopyalama için HTTPS veya localhost tercih et.
