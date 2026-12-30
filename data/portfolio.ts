export type Language = "tr" | "en";
const pair = <T>(tr: T, en: T) => ({ tr, en });
export const profile = {
  name: "Emre Kesim",
  role: "Full-Stack Web Developer",
  email: "info@emrekesim.com.tr",
  year: 2026,
  remote: "Remote",
  focus: "Next.js · React · TS",
  district: "Manyas",
  city: "Balıkesir",
  country: "Türkiye",
  timezone: "Europe/Istanbul",
  googleProfileUrl: "https://share.google/z2qW9ghoW9c2UOezj",
  githubUrl: "https://github.com/emrekesimemre",
  linkedinUrl: "https://www.linkedin.com/in/emre-kesim/",
  url: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://emrekesim.com.tr")
    .origin,
};
export const socialLinks = [
  { label: "GitHub", url: profile.githubUrl },
  { label: "LinkedIn", url: profile.linkedinUrl },
];
export const sections = [
  "work",
  "lab",
  "experience",
  "stack",
  "contact",
] as const;
export const dictionary = {
  tr: {
    nav: ["İşler", "Lab", "Deneyim", "Teknolojiler", "İletişim"],
    menu: "Menü",
    close: "Kapat",
    top: "En üste çık",
    skip: "İçeriğe geç",
    language: "Dili değiştir",
    dark: "Koyu temaya geç",
    light: "Açık temaya geç",
    command: "Komut Menüsü",
    search: "Komut veya proje ara…",
    empty: "Eşleşme bulunamadı.",
    move: "Gezin",
    select: "Seç",
    copy: "Kopyala",
    copyLink: "Bağlantıyı kopyala",
    trySync: "Sekme senkronunu dene",
    copyEmail: "E-postayı kopyala",
    copied: "Kopyalandı",
    failed: "Kopyalanamadı",
    cv: "CV İndir",
    googleProfile: "Google İşletme Profilim",
    send: "E-posta Gönder",
    description:
      "Manyas, Balıkesir merkezli freelance web geliştirici Emre Kesim. Kurumsal web tasarım, çok dilli siteler ve özel web uygulamaları için projelerimi inceleyin.",
    status: "İş ve proje fırsatlarına açık",
    heroRole: "Full-Stack Web Geliştirici (Next.js / React)",
    headline:
      "Karmaşık ihtiyaçları hızlı ve anlaşılır web ürünlerine dönüştürüyorum.",
    intro:
      "Çok dilli arayüzler, sunucu tarafı akışları, veri entegrasyonları ve sorunsuz yayın altyapısı.",
    view: "Seçili İşleri Gör",
    years: "4+ Yıl Deneyim",
    interfaces: "Çok Dilli Arayüzler",
    work: "Seçili İşler",
    study: "Vaka çalışması",
    parts: ["Problem", "Katkım", "Teknik kararlar", "Teknolojiler"],
    companyProduct: "Şirket ürünü",
    live: "Canlı site",
    checkCase: "Kontrol senaryosu",
    demoNote:
      "Bu bağımsız örnekte bir sekmedeki değişikliğin diğerine nasıl ulaştığını görebilirsin.",
    next: "Sonraki proje",
    visit: "Siteyi aç",
    lab: "Craft Lab",
    labSummary:
      "Asenkron arama, API güvenilirliği ve sekmeler arası iletişim için canlı demolar.",
    tabs: ["Akıllı Arama", "Idempotency", "Canlı Senkron"],
    descriptions: [
      "Eski bir yanıt son aramanın üzerine yazabilir. Aynı aramayı istek iptali açık ve kapalıyken dene.",
      "Aynı Idempotency-Key ile gelen tekrar isteklerde çift tahsilatı önleme (iç teknik sunumumdan uyarlanan canlı simülasyon).",
      "İki sekme aynı anda oturumu yenilemek istiyor. Web Locks tek bir isteğe izin verir, BroadcastChannel sonucu paylaşır.",
    ],
    smart: {
      title: "Teknoloji ara",
      placeholder: "Örn. React",
      run: "Hızlı yazmayı dene",
      cancel: "Eski istekleri iptal et",
      idle: "Bir teknoloji yaz veya örneği çalıştır.",
      results: "Sonuçlar",
      none: "Eşleşme yok",
      stale: "Eski yanıt son sorgunun üzerine yazdı.",
      log: "İstek sırası",
      waiting: "Bekliyor",
      aborted: "İptal edildi",
      done: "Tamamlandı",
      late: "Eski yanıt",
      note: "Yerel simülasyon · 150 ms yazma beklemesi",
      empty: "Sorgular ve yanıt süreleri burada görünür.",
    },
    session: {
      active: "Oturum açık",
      out: "Oturum kapalı",
      login: "Giriş yap",
      logout: "Çıkış yap",
      refresh: "İki sekmede yenile",
      loading: "Yeniliyor…",
      waiting: "Bekliyor…",
      count: "Yenileme isteği",
      shared: "Güncel oturum paylaşıldı",
      unavailable:
        "Web Locks veya BroadcastChannel kullanılamıyor. Yalnızca bu sayfadaki oturum simülasyonu çalışıyor.",
      note: "Örnek oturum · Gerçek hesap bilgisi kullanılmaz.",
    },
    payment: {
      compare: "Aynı istekler için karşılaştırma",
      difference: "Fazladan tahsilat farkı",
      how: "Nasıl çalışıyor?",
      explanation:
        "İlk istek anahtarı 5 saniyeliğine kilitler. İşlem sürerken tekrarlar 409 alır. İşlem tamamlandığında ilk yanıt saklanır ve sonraki isteklere 200 ile döner. Bu örnek Redis SET NX ve süre sınırı mantığını tarayıcı belleğinde simüle eder.",
      modes: ["Korumasız", "Idempotency-Key Açık"],
      mode: "Çift istek koruması",
      confirm: "Ödemeyi Onayla",
      repeat: "3x Tekrar Gönder",
      reset: "Yeni İşlem / Sıfırla",
      note: "İstemci tarafında simüle edildi",
      log: "İstek günlüğü",
      empty: "Henüz istek yok. Aynı ödemeyi birkaç kez gönder.",
      pending: "Bekliyor",
      total: "Toplam tahsilat",
      blocked: "tekrar engellendi",
      cached: "önbellekten döndü",
      requests: ["istek", "istek"],
      charges: ["tahsilat", "tahsilat"],
      lock: "409 Engellendi",
      delay: "1,2 sn gecikme",
    },
    tab: "Sekme",
    newTab: "Yeni sekmede dene",
    education: "Eğitim",
    stack: "Teknik Yığın",
    focusLabel: "Ana odak",
    closing: "Yeni bir ekipte ya da projede buluşalım.",
    missing: "Bu sayfa bulunamadı.",
    home: "Ana sayfaya dön",
  },
  en: {
    nav: ["Work", "Lab", "Experience", "Technologies", "Contact"],
    menu: "Menu",
    close: "Close",
    top: "Back to top",
    skip: "Skip to content",
    language: "Switch language",
    dark: "Switch to dark theme",
    light: "Switch to light theme",
    command: "Command Menu",
    search: "Search commands or projects…",
    empty: "No matching commands.",
    move: "Navigate",
    select: "Select",
    copy: "Copy",
    copyLink: "Copy link",
    trySync: "Try cross-tab sync",
    copyEmail: "Copy email",
    copied: "Copied",
    failed: "Copy failed",
    cv: "Download CV",
    googleProfile: "Google Business Profile",
    send: "Send Email",
    description:
      "Emre Kesim, freelance full-stack web developer based in Manyas, Balıkesir, Türkiye. Explore my multilingual websites and web applications built with Next.js and React.",
    status: "Open to roles & projects",
    heroRole: "Full-Stack Web Developer (Next.js / React)",
    headline: "Turning complex needs into fast, clear web products.",
    intro:
      "Multilingual interfaces, server-side flows, data integrations, and reliable deployment.",
    view: "View Selected Work",
    years: "4+ Years of Experience",
    interfaces: "Multilingual UIs",
    work: "Selected Work",
    study: "Case study",
    parts: ["Problem", "My contribution", "Technical decisions", "Stack"],
    companyProduct: "Company product",
    live: "Live site",
    checkCase: "Test scenario",
    demoNote:
      "Try a standalone example to see how a change in one tab reaches the other.",
    next: "Next project",
    visit: "Visit website",
    lab: "Craft Lab",
    labSummary:
      "Interactive demos of async search, API reliability and cross-tab communication.",
    tabs: ["Smart Search", "Idempotency", "Live Sync"],
    descriptions: [
      "An older response can overwrite your latest search. Try the same queries with and without request cancellation.",
      "Preventing double charges on repeated requests with the same Idempotency-Key (live simulation adapted from my internal tech talk).",
      "Two tabs try to refresh one session. Web Locks allows one request and BroadcastChannel shares the result.",
    ],
    smart: {
      title: "Search technologies",
      placeholder: "Try React",
      run: "Simulate fast typing",
      cancel: "Cancel earlier requests",
      idle: "Type a technology or run the example.",
      results: "Results",
      none: "No matches",
      stale: "An older response overwrote the latest query.",
      log: "Request timeline",
      waiting: "Pending",
      aborted: "Cancelled",
      done: "Completed",
      late: "Stale response",
      note: "Local simulation · 150 ms debounce",
      empty: "Queries and response times will appear here.",
    },
    session: {
      active: "Signed in",
      out: "Signed out",
      login: "Sign in",
      logout: "Sign out",
      refresh: "Refresh both tabs",
      loading: "Refreshing…",
      waiting: "Waiting…",
      count: "Refresh requests",
      shared: "Updated session shared",
      unavailable:
        "Web Locks or BroadcastChannel is unavailable. Only the on-page simulation is active.",
      note: "Simulated session · No account data used.",
    },
    payment: {
      compare: "Same requests, both modes",
      difference: "Difference in charges",
      how: "How does it work?",
      explanation:
        "The first request locks the key for five seconds. Repeats receive a 409 while it runs. Once it finishes, later requests get the stored result with a 200. This simulates Redis SET NX with an expiry in browser memory.",
      modes: ["Unprotected", "Idempotency-Key On"],
      mode: "Duplicate request protection",
      confirm: "Confirm payment",
      repeat: "Resend 3×",
      reset: "New transaction / Reset",
      note: "Simulated client-side",
      log: "Request log",
      empty: "No requests yet. Send the same payment a few times.",
      pending: "Pending",
      total: "Total charged",
      blocked: "blocked",
      cached: "cached",
      requests: ["request", "requests"],
      charges: ["charge", "charges"],
      lock: "409 Lock",
      delay: "1.2 s delay",
    },
    tab: "Tab",
    newTab: "Try in a new tab",
    education: "Education",
    stack: "Tech Stack",
    focusLabel: "Primary focus",
    closing: "Let's build the next product together.",
    missing: "Page not found.",
    home: "Back home",
  },
};

export const lawFirm = {
  name: pair("Coşkun Dinç Hukuk Bürosu", "Coşkun Dinç Law Firm"),
  url: "https://www.coskundinchukuk.com/",
  summary: pair(
    "Figma tasarımlarından React ve MUI ile hukuk bürosunun sitesini geliştirdim. Makale yönetim panelini Prisma ve MongoDB ile entegre ettim.",
    "I built the law firm’s website from Figma designs using React and MUI and integrated the article management panel with Prisma and MongoDB.",
  ),
  date: "2023",
};

const daxapQuality = pair(
  "Vitest ve Testing Library ile yazılmış yaklaşık 890 testin bakımını üstlendim.",
  "I maintained around 890 tests written with Vitest and Testing Library.",
);

export const projects = [
  {
    id: "daxap",
    name: "Daxap AS — Bloomlet & Time4Kids",
    role: pair(
      "Frontend Developer · EdTech & LegalTech",
      "Frontend Developer · EdTech & LegalTech",
    ),
    summary: pair(
      "Bloomlet’in dört portalında çalıştım. Çalışma gruplarına canlı sohbet ekledim ve Vipps ödemelerini entegre ettim. Time4Kids’te aile hukuku süreçleri için iletişim ekranlarını geliştirdim.",
      "I worked across four Bloomlet portals, added live chat for study groups and integrated Vipps payments. At Time4Kids, I improved messaging screens for family law cases.",
    ),
    badges: ["React 18", "TypeScript", "Socket.io"],
    headings: pair(
      ["Bloomlet’te dört portal", "Giriş, ödeme ve canlı sohbet", "Birden çok sekme, tek yenileme isteği", "Time4Kids’te iletişim", "Test bakımı"],
      ["Four Bloomlet portals", "Sign-in, payments and live chat", "Multiple tabs, one refresh request", "Messaging in Time4Kids", "Test maintenance"],
    ),
    detail: pair(
      [
        "Bloomlet’te (Readle) öğrenci, mentor, kurum ve yönetici portallarının arayüzlerini React ve TypeScript ile geliştirdim.",
        "Kullanıcıların kurum hesaplarıyla oturum açabilmesi için Feide SSO’yu, ödemeler için Vipps’i entegre ettim. Çalışma gruplarına Stream Chat ile gerçek zamanlı mesajlaşma ekledim.",
        "Aynı hesap birkaç sekmede açıkken HTTP istekleri, Socket.io ve RTK Query aynı anda JWT yenilemeyi tetikleyebiliyordu. Yenileme işlemini tek merkezde topladım. Web Locks API ile aynı anda yalnızca bir sekmenin istek göndermesini sağladım. Güncel oturum bilgisini BroadcastChannel üzerinden diğer sekmelere ilettim.",
        "Time4Kids, aile hukuku süreçlerinde güvenli iletişim için kullanılıyor. Bu üründe mesajlaşma ekranlarının arayüzünü iyileştirdim.",
        daxapQuality.tr,
      ],
      [
        "At Bloomlet (Readle), I built interfaces for the student, mentor, organization and admin portals using React and TypeScript.",
        "I integrated Feide SSO for institutional sign-in and Vipps for payments. I also added real-time messaging to study groups using Stream Chat.",
        "With several tabs open, HTTP requests, Socket.io and RTK Query could all trigger JWT refreshes at once. I centralized refresh handling and used the Web Locks API to let only one tab send a request at a time. I then shared the updated session with the other tabs via BroadcastChannel.",
        "Time4Kids supports secure communication in family law cases. I improved the platform’s messaging interfaces.",
        daxapQuality.en,
      ],
    ),
    check: pair(
      "İki sekmede aynı anda oturumu yenile. Tek bir istek gönderildiğini ve her iki sekmenin güncellendiğini kontrol et.",
      "Refresh the session in two tabs at once. Verify that only one request runs and both tabs receive the updated session.",
    ),
    stack: [
      "React 18",
      "TypeScript",
      "Web Locks API",
      "BroadcastChannel",
      "Vite",
      "MUI v6",
      "Redux Toolkit",
      "RTK Query",
      "Socket.io",
      "Stream Chat",
      "Feide SSO",
      "Vipps",
      "Firebase",
      "Vitest",
      "Testing Library",
      "i18next",
    ],
    url: null,
  },
  {
    id: "vip",
    name: "VIPTalkers LLC",
    role: pair(
      "Frontend Developer · Next.js backend katkısı",
      "Frontend Developer · Next.js backend contributions",
    ),
    summary: pair(
      "Dil eğitimi platformunun kullanıcı arayüzünü ve yönetim panelini geliştirdim. Stripe ile ödeme, MeritHub ile canlı ders entegrasyonlarını yaptım.",
      "I built the language learning interface and admin panel, integrating Stripe for payments and MeritHub for live classes.",
    ),
    detail: pair(
      [
        "Öğrencilerin ödeme yapması, ders bildirimlerini alması ve farklı cihazlardan canlı derslere katılması gerekiyordu.",
        "Next.js, React ve MUI ile kullanıcı ekranlarını ve yönetim panelini geliştirdim. Stripe, MeritHub, Twilio WhatsApp ve Brevo entegrasyonlarını yaptım.",
        "Veri isteklerini SWR ile yönettim. Next.js tarafındaki sunucu akışlarına katkıda bulundum, arayüzü Node.js ve MongoDB kullanan servislere bağladım ve Cypress ile arayüz testleri yazdım.",
      ],
      [
        "Students needed to pay for lessons, receive notifications and join live classes from different devices.",
        "I built the student interface and admin panel with Next.js, React and MUI. I integrated Stripe, MeritHub, Twilio WhatsApp and Brevo.",
        "I used SWR for data fetching, contributed to Next.js backend workflows, connected the UI to Node.js services backed by MongoDB and wrote Cypress UI tests.",
      ],
    ),
    check: pair(
      "Bir test hesabıyla canlı ders bağlantısını telefonda ve masaüstünde aç. İki cihazda da doğru MeritHub sınıfına yönlendirildiğini kontrol et.",
      "Use a test account to open a lesson link on mobile and desktop. Check that both devices take you to the correct MeritHub classroom.",
    ),
    stack: [
      "Next.js",
      "React",
      "SWR",
      "Context",
      "MUI",
      "Turborepo",
      "Stripe",
      "MeritHub",
      "Twilio",
      "Brevo",
      "Nodemailer",
      "Bunny CDN",
      "Node.js",
      "MongoDB",
      "Cypress",
    ],
    url: null,
  },
  {
    id: "mentor",
    name: "MentorApp",
    role: pair("Eğitim teknolojileri · PWA", "Education · PWA"),
    summary: pair(
      "Öğretmenlerin PDF sınav karnelerini haftalık çalışma planlarına ve veli raporlarına dönüştürebildiği bir PWA geliştirdim.",
      "I built a PWA that helps teachers turn PDF exam results into weekly study plans and reports for parents.",
    ),
    detail: pair(
      [
        "Sınav karnesi geçmiş performansı gösteriyor. Öğretmenin aynı verilerle gelecek haftayı planlaması ve öğrencinin gelişimini veliyle paylaşması gerekiyor.",
        "Next.js ile PDF yükleme, sonuçları inceleme, haftalık plan oluşturma ve veli raporu hazırlama adımlarını tek uygulamada birleştirdim.",
        "Yapay zekâyı PDF’deki sınav sonuçlarını ayrıştırmak için kullandım. Haftalık planı uygulamada çalışılabilecek bir biçimde sundum. Veliler için paylaşılabilir PDF çıktısı ekledim.",
      ],
      [
        "An exam report describes past performance. Teachers also need to plan the week ahead and explain progress to parents.",
        "I combined PDF upload, result review, weekly planning and parent reporting in a single Next.js application.",
        "I used AI to extract exam results from PDFs. Teachers can work with the weekly plan in the app and export a separate PDF to share with parents.",
      ],
    ),
    check: pair(
      "Örnek bir karne yükle. Ayrıştırılan ders ve sonuçları orijinal PDF ile karşılaştır, ardından aynı öğrenciye ait haftalık planı ve veli raporunu kontrol et.",
      "Upload a sample report. Compare the extracted subjects and scores with the original, then check the weekly plan and parent report for the same student.",
    ),
    stack: ["Next.js", "PWA", "AI", "PDF"],
    url: "https://mentorapp-tr.vercel.app",
  },
  {
    id: "bay",
    freelance: true,
    name: "Bay Peyzaj",
    role: pair(
      "Kurumsal web · Ağu – Eyl 2026",
      "Company website · Aug – Sep 2026",
    ),
    summary: pair(
      "Peyzaj stüdyosu için Türkçe ve İngilizce proje galerisi, teklif formu ve WhatsApp iletişim seçenekleri geliştirdim.",
      "I built a bilingual project gallery, quote request form and WhatsApp contact links for a landscape studio.",
    ),
    detail: pair(
      [
        "Ziyaretçilerin projeleri kendi dillerinde inceleyip stüdyodan teklif isteyebilmesi gerekiyordu.",
        "Next.js, TypeScript ve Tailwind CSS ile proje galerisini, teklif formunu ve WhatsApp bağlantılarını geliştirdim.",
        "Türkçe ve İngilizce sayfaları next-intl ile hazırladım. JSON-LD ve Open Graph verilerini ekledim. Vercel’de test ve üretim ortamlarını kurdum.",
      ],
      [
        "Visitors needed to explore projects in their own language and request a quote from the studio.",
        "I built the project gallery, quote form and WhatsApp links with Next.js, TypeScript and Tailwind CSS.",
        "I used next-intl for Turkish and English pages, added JSON-LD and Open Graph metadata and configured staging and production deployments on Vercel.",
      ],
    ),
    check: pair(
      "Bir projeyi açıp dili değiştir. Aynı projenin diğer dilde açıldığını ve teklif formuna ulaşabildiğini kontrol et.",
      "Open a project and switch languages. Check that the same project appears in the other language and the quote form is accessible.",
    ),
    stack: [
      "Next.js",
      "TypeScript",
      "next-intl",
      "Tailwind CSS",
      "JSON-LD",
      "Open Graph",
      "Vercel",
    ],
    url: "https://www.baypeyzaj.com/",
  },
  {
    id: "hijyen",
    freelance: true,
    name: "Hijyen Halı Temizleme",
    role: pair("Yerel işletme · Haz 2026", "Local business · Jun 2026"),
    summary: pair(
      "Yerel aramalardan gelen ziyaretçilerin fiyatlara ve iletişim seçeneklerine hızla ulaşabileceği bir hizmet sitesi geliştirdim.",
      "I built a local service site that puts prices and contact options within easy reach on mobile.",
    ),
    detail: pair(
      [
        "Halı yıkama hizmeti arayan bir ziyaretçinin bölgesine hizmet verilip verilmediğini öğrenmesi, fiyatı görmesi ve işletmeye ulaşması gerekiyor.",
        "Next.js ile hizmet sayfalarını yerel aramalara göre düzenledim. Mobil açılış ekranında arama ve fiyat listesi seçeneklerini öne çıkardım.",
        "Sayfaların arama motorlarında doğru dizine eklenmesi için meta verileri düzenledim. Test ve üretim sürümlerini Vercel üzerinden yayımladım.",
      ],
      [
        "Visitors looking for carpet cleaning need to check local availability, see prices and contact the business.",
        "I structured the Next.js service pages for local searches and put calling and pricing actions on the first mobile screen.",
        "I optimized metadata for search indexing and managed staging and production deployments on Vercel.",
      ],
    ),
    check: pair(
      "Telefonda fiyat listesini aç. Ana ekrana dönüp arama düğmesinin doğru numarayla telefon uygulamasını açtığını kontrol et.",
      "Open the price list on a phone. Return to the home page and check that the call button opens the dialer with the correct number.",
    ),
    stack: ["Next.js", "SEO", "Vercel"],
    url: "https://www.hijyenhalitemizleme.com/",
  },
  {
    id: "coskun",
    freelance: true,
    name: "Coşkun Dinç Hukuk",
    role: pair(
      "Full-stack kurumsal web · İçerik yönetimi",
      "Full-stack corporate site · Content management",
    ),
    year: lawFirm.date,
    summary: pair(
      "Next.js App Router, Prisma ve MongoDB ile kurumsal hukuk bürosu web sitesi ve korumalı içerik yönetim paneli geliştirdim.",
      "Built a law office website and protected content management panel with Next.js App Router, Prisma, and MongoDB.",
    ),
    detail: pair(
      [
        "Büronun kurumsal sayfaları herkese açık olmalı, makale ve görsel düzenleme işlemleri ise yalnızca yetkili kullanıcılara sunulmalıydı.",
        "Next.js App Router ile kurumsal arayüzü ve içerik yönetim panelini geliştirdim. Panelde makale listesini, zengin metin editörünü ve görsel yükleme akışını bir araya getirdim.",
        "Panel erişimini NextAuth.js ile yönettim. Form alanlarını React Hook Form ile doğruladım. Görselleri Cloudinary’ye yükledim ve içerik kayıtlarını Prisma üzerinden MongoDB’ye kaydettim.",
      ],
      [
        "The firm’s public pages needed to be accessible to everyone, while only authorized editors could update articles and images.",
        "I built the public interface and content management panel with Next.js App Router. The panel combines an article list, a rich text editor and image uploads.",
        "I managed panel access with NextAuth.js and validated form fields with React Hook Form. I uploaded images to Cloudinary and stored content in MongoDB through Prisma.",
      ],
    ),
    check: pair(
      "Yetkili bir oturumda zorunlu bir alanı boş bırakıp doğrulama mesajını kontrol et. Alanı doldur, görsel ekle ve kaydı yeniden açarak metinle görseli karşılaştır.",
      "In an authorized session, leave a required field blank and check the validation message. Complete the field, add an image and reopen the saved entry to verify the text and image.",
    ),
    badges: ["Next.js", "Prisma", "MongoDB"],
    stack: [
      "Next.js 13 (App Router)",
      "React 18",
      "TypeScript",
      "Tailwind CSS",
      "MUI v5 (DataGrid)",
      "MongoDB",
      "Prisma",
      "NextAuth.js",
      "Cloudinary",
      "React Hook Form",
      "Jest",
      "Testing Library",
    ],
    url: lawFirm.url,
  },
];

export const experience = [
  {
    company: "Daxap AS",
    role: "Frontend Developer · Remote",
    date: pair("Mar 2025 – Eki 2026", "Mar 2025 – Oct 2026"),
    text: pair(
      "Bloomlet’te (Readle) dört portal için çalıştım. Sekmeler arası oturum yenilemeyi, canlı sohbeti ve Vipps ödemelerini geliştirdim. Aile hukuku süreçlerinde kullanılan Time4Kids’in arayüzüne destek verdim.",
      "I worked across four Bloomlet (Readle) portals on cross-tab session refresh, live chat and Vipps payments. I also supported the UI of Time4Kids, a secure communication platform for family law cases.",
    ),
    quality: daxapQuality,
    highlights: pair(
      [
        "Bloomlet’in öğrenci, mentor, kurum ve yönetici portallarında React ve TypeScript ile arayüz geliştirdim.",
        "Web Locks API ve BroadcastChannel ile sekmelerin aynı anda JWT yenileme isteği göndermesini önledim.",
        "Kurumsal giriş için Feide SSO’yu, ödemeler için Vipps’i entegre ettim. Çalışma gruplarına Stream Chat ile canlı sohbet ekledim.",
        "Time4Kids’te aile hukuku süreçlerinde kullanılan iletişim ekranlarını iyileştirdim.",
      ],
      [
        "I built React and TypeScript interfaces for Bloomlet’s student, mentor, organization and admin portals.",
        "I prevented concurrent JWT refresh requests across tabs using the Web Locks API and BroadcastChannel.",
        "I integrated Feide SSO for institutional sign-in, Vipps for payments and Stream Chat for study group conversations.",
        "I improved the communication screens used in family law cases on Time4Kids.",
      ],
    ),
    tools: [
      "React 18",
      "TypeScript",
      "Vite",
      "Redux Toolkit",
      "RTK Query",
      "Web Locks API",
      "BroadcastChannel",
      "Socket.io",
      "Stream Chat",
      "Vitest",
      "Testing Library",
      "GitHub Actions",
      "SonarQube",
    ],
  },
  {
    company: "VIPTalkers LLC",
    role: "Frontend Developer · Remote",
    date: pair("Ağu 2022 – Ara 2024", "Aug 2022 – Dec 2024"),
    text: pair(
      "Dil eğitimi platformunun arayüzünü ve yönetim panelini geliştirdim. Next.js sunucu akışlarına katkıda bulundum. Ödeme, canlı ders ve bildirim servislerini entegre ettim.",
      "I built the language learning interface and admin panel, contributed to Next.js backend workflows and integrated payment, live class and notification services.",
    ),
    tools: [
      "Next.js",
      "React",
      "SWR",
      "MUI",
      "Turborepo",
      "Stripe",
      "MeritHub",
      "Twilio",
      "Brevo",
      "Node.js",
      "MongoDB",
      "Cypress",
    ],
  },
  {
    company: "Kantar Project",
    role: "Frontend Developer",
    date: pair(
      "Nis 2023 – Tem 2023 (Paralel proje)",
      "Apr 2023 – Jul 2023 (Parallel project)",
    ),
    text: pair(
      "Büyük veri analizi ve raporlama ekranlarına katkıda bulundum. Firebase ile rapor verilerinin gerçek zamanlı güncellenmesini sağladım.",
      "I contributed to data visualization and reporting interfaces for large datasets, using Firebase for real-time updates.",
    ),
    tools: ["React", "Firebase"],
  },
];
export const degree = pair(
  "Anadolu Üniversitesi · İşletme Lisans · 2008–2012",
  "Anadolu University · Bachelor’s in Business Administration · 2008–2012",
);
export const education = pair([degree.tr], [degree.en]);

export const technologies = [
  {
    id: "core",
    title: pair("Çekirdek", "Core"),
    note: pair(
      "Üretim odaklı web uygulamalarının temeli",
      "The foundation for production web apps",
    ),
    focus: ["Next.js", "React 18", "TypeScript"],
    tools: ["JavaScript (ES6+)", "Vite"],
  },
  {
    id: "data",
    title: pair(
      "State, Veri & Backend Akışları",
      "State, Data & Backend Workflows",
    ),
    note: pair(
      "İstemci state yönetimi, doğrulama ve veri katmanı",
      "Client-side state management, validation and data access",
    ),
    focus: ["Zustand", "Redux Toolkit", "MongoDB", "Prisma", "Firebase"],
    tools: ["RTK Query", "SWR", "Node.js", "Zod", "Sanity.io"],
  },
  {
    id: "ui",
    title: pair("Arayüz, Hareket & Çok Dillilik", "UI, Motion & Localization"),
    note: pair(
      "Erişilebilir, akıcı ve çok dilli arayüzler",
      "Accessible, fluid interfaces across languages",
    ),
    focus: ["Tailwind CSS", "Framer Motion", "i18next", "next-intl"],
    tools: ["MUI v6", "TipTap", "FullCalendar", "Mapbox"],
  },
  {
    id: "browser",
    title: pair("Tarayıcı & Entegrasyonlar", "Browser & Integrations"),
    note: pair(
      "Çoklu sekme senkronu, canlı iletişim ve kimlik/ödeme akışları",
      "Cross-tab sync, live messaging, authentication and payments",
    ),
    focus: [],
    tools: [
      "Socket.io",
      "Stream Chat",
      "Web Locks API",
      "BroadcastChannel",
      "Feide SSO",
      "Vipps API",
      "Stripe",
      "Twilio",
      "MeritHub",
    ],
  },
  {
    id: "quality",
    title: pair("Test, Kalite & Yayın", "Testing, Quality & Deployment"),
    note: pair(
      "Otomatik test, CI/CD ve sorunsuz dağıtım",
      "Automated tests, CI/CD and smooth deployments",
    ),
    focus: [],
    tools: [
      "Vitest",
      "Testing Library",
      "Cypress",
      "GitHub Actions",
      "SonarQube",
      "Cloudflare",
      "Vercel",
      "Git",
    ],
  },
] as const;

// These service pages are available in Turkish only.
export const regions = [
  { name: "Balıkesir", slug: "balikesir-web-tasarim" },
  { name: profile.district, slug: "manyas-web-tasarim" },
  { name: "Gönen", slug: "gonen-web-tasarim" },
  { name: "Karacabey", slug: "karacabey-web-tasarim" },
  { name: "Erdek", slug: "erdek-web-tasarim" },
  { name: "Bandırma", slug: "bandirma-web-tasarim" },
] as const;

export const serviceAreas = [
  ...regions.map(({ name }) => name),
  "Susurluk",
];

export const services = {
  label: "Hizmet Bölgeleri",
  back: "Portfolyoya dön",
  portfolio: "Portfolyo",
  role: "Freelance web geliştirici",
  contact: "E-posta gönder",
  whatsapp: "WhatsApp’tan yaz",
  whatsappUrl: "https://wa.me/905067876301",
  examples: "Canlı projeler",
  process: "Nasıl çalışıyorum?",
  questions: "Sık sorulan sorular",
  ownership:
    "Alan adı (domain) ve yönetim erişimi doğrudan sizin adınıza açılır; bana bağımlı kalmazsınız.",
  steps: [
    [
      "İhtiyaç & Kapsam",
      "Ziyaretçinin sitede ne yapacağını konuşuyoruz. Sayfaları, özellikleri, bütçeyi ve teslim takvimini birlikte netleştiriyoruz.",
    ],
    [
      "Tasarım & Geliştirme",
      "Önce mobil ekranı tasarlıyorum. İlk taslağı birlikte inceleyip onayınızla geliştiriyor, farklı ekranlarda test ediyorum.",
    ],
    [
      "Domain/Hosting/Yayın",
      "Alan adını barındırma hesabınıza bağlıyorum. HTTPS bağlantısını, formları ve yönlendirmeleri kontrol edip siteyi yayımlıyorum.",
    ],
    [
      "Search Console & Teslim",
      "Google Search Console’da siteyi doğruluyor, site haritasını gönderiyorum. Yönetim ekranlarını ve yenileme tarihlerini birlikte gözden geçiriyoruz.",
    ],
  ],
  closing: "Projenizi konuşalım.",
  message:
    "İşletmenizi, varsa mevcut sitenizi ve ziyaretçilerin sitede ne yapmasını istediğinizi birkaç cümleyle yazın.",
};

type RegionalContent = {
  title: string;
  description: string;
  intro: string;
  examples: [string, string][];
  faq: [string, string][];
};

export const regionalContent: Record<
  (typeof regions)[number]["slug"],
  RegionalContent
> = {
  "balikesir-web-tasarim": {
    title: "Balıkesir Web Tasarım ve Özel Web Uygulamaları",
    description:
      "Manyas merkezli freelance web geliştirici Emre Kesim ile Balıkesir ve çevresinde kurumsal web tasarım, özel web uygulamaları ve teknik SEO desteği.",
    intro:
      "Manyas’ta çalışıyorum. Manyas, Gönen, Bandırma, Susurluk, Erdek, Balıkesir Merkez ve komşu Karacabey’de yüz yüze ya da uzaktan görüşerek web siteleri ve özel uygulamalar geliştiriyorum.",
    examples: [
      [
        "Birden çok şubesi olan işletmeler",
        "Her şubenin adresini, çalışma saatlerini ve sunduğu hizmetleri aynı sitede düzenleyebiliriz.",
      ],
      [
        "Teklif ve talep takibi",
        "Farklı ilçelerden gelen talepleri ilgili ekibe yönlendiren, durumlarını tek ekranda gösteren bir panel kurabiliriz.",
      ],
      [
        "Mevcut sitenin yenilenmesi",
        "Tasarımı yenilerken eski bağlantıları eşleştirir, adresi değişen sayfalar için yönlendirme planlarız.",
      ],
    ],
    faq: [
      [
        "Balıkesir’de bir web projesi ne kadar sürer?",
        "İlk görüşmede içeriklerin hazır olup olmadığına ve onay verecek kişilere bakarım. Kurumsal sayfalar için bir yayın tarihi, özel uygulama için de deneme ve teslim tarihleri belirleriz.",
      ],
      [
        "Site ve özel uygulama maliyetleri nasıl hesaplanır?",
        "Sitede özgün sayfa tasarımları ve dil sayısı, uygulamada ise kullanıcı yetkileri ve mevcut sistemlere bağlantılar belirleyicidir. Tek seferlik geliştirme ile düzenli giderleri ayrı gösteririm.",
      ],
      [
        "Alan adı ve hosting farklı firmalardaysa ne olur?",
        "İki hesabın da sizde kalması yeterli. Önce mevcut e-posta kayıtlarını kontrol eder, ardından alan adını sitenin yayınlanacağı sunucuya bağlarım.",
      ],
      [
        "Farklı ilçelerdeki şubeler mobil Google aramalarında nasıl bulunur?",
        "Her şube için doğru adres, telefon ve yol tarifi sunarım. Mobil sayfaların açılışını ve Google’ın hangi adresleri dizine eklediğini kontrol ederim. Arama sırası için garanti veremem.",
      ],
      [
        "Yayından sonra uzaktan destek alabilir miyiz?",
        "Evet. Birlikte ekran paylaşarak içerik güncellemelerini gösterebilirim. Düzenli bakım veya uygulamaya yeni özellik ekleme işlerini ayrıca planlarız.",
      ],
    ],
  },
  "manyas-web-tasarim": {
    title: "Manyas Web Tasarım",
    description:
      "Manyas’ta freelance web geliştirici Emre Kesim ile iş yerinizde görüşün. Mobil uyumlu web sitesi, ürün kataloğu ve WhatsApp üzerinden teklif alma seçeneklerini inceleyin.",
    intro:
      "Ben Emre Kesim. Balıkesir’in Manyas ilçesinde çalışıyorum. İş yerinizde buluşup müşterilerinizin en sık sorduğu sorulardan yola çıkarak mobil uyumlu bir web sitesi planlayabiliriz.",
    examples: [
      [
        "Yerinde görüşme",
        "Dükkânınızda ürünleri, hizmetleri ve müşterilerin sizi nasıl bulduğunu konuşup gerekli metin ve fotoğrafları belirleriz.",
      ],
      [
        "Google Haritalar ile yol tarifi",
        "Telefondan tek dokunuşla aranabilen bir numara, güncel çalışma saatleri ve doğru konuma açılan bir harita bağlantısı eklerim.",
      ],
      [
        "Ürün kataloğundan teklif alma",
        "Örneğin bir yem bayisi için ürünleri hayvan türüne ve ambalaj ağırlığına göre gruplarım. Müşteri ürün seçtiğinde adı ve paket boyutu WhatsApp mesajına otomatik eklenir.",
      ],
    ],
    faq: [
      [
        "Manyas’ta en hızlı nasıl yayına çıkabiliriz?",
        "Görüşmeye logonuzu, birkaç fotoğrafı, hizmet listenizi ve iletişim bilgilerinizi hazırlayarak gelebilirsiniz. Önce tek sayfalık sürümün kapsamını ve teslim gününü birlikte belirleriz.",
      ],
      [
        "Küçük bir işletme için fiyatı ne değiştirir?",
        "Sabit bir hizmet listesiyle sık güncellenen ürün kataloğunun iş yükü farklıdır. Fotoğraf hazırlığı, sayfa sayısı ve içerikleri kendiniz düzenlemek için panel isteyip istemediğiniz fiyatı etkiler.",
      ],
      [
        "Alan adı ve hosting yenilemesini kendim yapabilir miyim?",
        "Evet. Kayıtları sizin e-postanızla açarız. Hangi hesaptan yenileme yapacağınızı ve ödeme tarihlerini teslimde birlikte kontrol ederiz.",
      ],
      [
        "Telefonla arayanlar Google Haritalar’dan dükkânıma ulaşabilir mi?",
        "Sitedeki yol tarifi düğmesini işletmenizin Haritalar konumuna bağlar, telefonunuzdan birlikte deneriz. Varsa Google İşletme Profilinizdeki adresle sitedeki adresi karşılaştırırız. Harita sıralamasını Google belirler.",
      ],
      [
        "Çalışma saatlerini veya duyuruları sonradan kim değiştirir?",
        "Sık değişen bilgiler için basit bir yönetim alanı planlayabilirim. Dilerseniz kullanımını yerinde gösteririm. Seyrek güncellemeler için de ihtiyaç oldukça destek verebilirim.",
      ],
    ],
  },
  "gonen-web-tasarim": {
    title: "Gönen Web Tasarım ve Mobil Uyumlu Kurumsal Siteler",
    description:
      "Gönen’de ticaret, hizmet ve termal konaklama işletmeleri için mobil öncelikli web tasarım, ürün kataloğu ve rezervasyon talep formları.",
    intro:
      "Gönen’de mağazalar, hizmet işletmeleri ve termal konaklama tesisleri için önce telefon ekranını tasarlıyorum. Ziyaretçinin ürünü incelemesini, odayı karşılaştırmasını veya uygunluk sormasını kolaylaştırıyorum.",
    examples: [
      [
        "Termal tesis ve konaklama",
        "Oda fotoğraflarını, pakete dahil hizmetleri ve giriş koşullarını tarih seçilebilen bir talep formuyla bir araya getirebiliriz.",
      ],
      [
        "Mağaza ve üretici kataloğu",
        "Ziyaretçi, ilgilendiği ürünü telefonda büyütüp ürün koduyla birlikte fiyat sorabilir.",
      ],
      [
        "Yerel hizmetler",
        "Hizmet kapsamını ve randevu saatlerini aynı sayfada gösterip arama düğmesini kolay erişilen bir yere koyarım.",
      ],
    ],
    faq: [
      [
        "Sezon başlamadan tesis sitesini yayımlayabilir miyiz?",
        "Hedef tarihten geriye doğru oda bilgileri, fotoğraflar ve form testleri için takvim çıkarırız. Önce tanıtım ve talep formunu yayımlayıp rezervasyon sistemi bağlantısını ikinci aşamaya bırakabiliriz.",
      ],
      [
        "Rezervasyon özelliği maliyeti nasıl etkiler?",
        "Tarih ve kişi sayısını e-postayla ileten bir form daha az geliştirme gerektirir. Anlık doluluk, fiyat ve ödeme için kullandığınız rezervasyon sisteminin bağlantı ve lisans koşullarına da bakarım.",
      ],
      [
        "Mevcut alan adını ve hosting hesabını kullanabilir miyiz?",
        "Evet. Hesaplar işletmenizde kalır. Altyapının yeni siteyi destekleyip desteklemediğini ve rezervasyon e-postalarının nasıl yönlendirildiğini yayından önce kontrol ederim.",
      ],
      [
        "Oda ve ürün fotoğrafları mobil hızı ve Google görünürlüğünü nasıl etkiler?",
        "Büyük dosyalar sayfayı yavaşlatabilir. Görselleri ekran boyutuna göre sunar, açıklayıcı metinlerle eşleştiririm. Google’ın oda veya ürün sayfalarını tarayabildiğini Search Console’dan kontrol ederim.",
      ],
      [
        "Paket ve fiyat değişiklikleri için destek veriyor musunuz?",
        "Evet. Sezonluk paketleri yönetebileceğiniz bir ekran hazırlayabilirim. İsterseniz yayın öncesi fiyat, tarih ve talep formu kontrollerini birlikte yaparız.",
      ],
    ],
  },
  "karacabey-web-tasarim": {
    title: "Karacabey Web Tasarım ve Ürün Kataloğu",
    description: "Karacabey’de tarım makineleri, yedek parça ve gıda üreticileri için mobil ürün katalogları ve ürüne özel teklif formları hazırlıyorum.",
    intro: "Müşteriniz tarladan telefonuyla doğru parçayı aradığında hangi bilgilere ihtiyaç duyuyor? Karacabey’deki üreticiler için model kodundan uyumlu parçaya, oradan fiyat talebine ulaşabileceği siteler tasarlıyorum.",
    examples: [
      ["Tarım makineleri", "Alıcı, traktör gücünü ve çalışma genişliğini seçerek uygun ekipmanları yan yana karşılaştırabilir."],
      ["Yedek parça", "Parça koduyla arama yapan müşteri uyumlu modelleri görür. Teklif formunu açtığında seçtiği parçanın kodu hazır gelir."],
      ["Gıda üretimi", "Toptan alıcılar ambalaj seçeneklerini inceleyip miktar, teslim ilçesi ve istedikleri tarih ile fiyat sorabilir."],
    ],
    faq: [
      ["Kataloğumuz Excel’de. Ürünleri tek tek girmemiz gerekir mi?", "Önce örnek bir dosyada ürün kodlarını ve fotoğraf adlarını eşleştiririm. Eşleşmeyen kayıtları birlikte kontrol edip kalan ürünleri topluca aktarabiliriz."],
      ["Fiyat göstermeden teklif alabilir miyiz?", "Evet. Ziyaretçi birkaç ürünü aynı listeye ekleyip her biri için miktar belirtebilir. Satış ekibiniz tek talep üzerinden fiyatlandırma yapar."],
      ["Stok bilgisini kim güncelleyecek?", "Mevcut stok yazılımınız veri paylaşabiliyorsa bağlantı seçeneklerini incelerim. Elle güncellenecek bir katalogda son güncelleme tarihini gösterebiliriz."],
    ],
  },
  "erdek-web-tasarim": {
    title: "Erdek Web Tasarım ve Pansiyon Siteleri",
    description: "Erdek’te otel, apart ve pansiyonlar için oda karşılaştırması, sezon fiyatları ve WhatsApp üzerinden müsaitlik talebi sunan siteler tasarlıyorum.",
    intro: "Erdek’te tatil planlayan bir aile, dört kişinin hangi odada kalabileceğini ve seçtiği tarihlerde ne ödeyeceğini bilmek ister. Oda fotoğraflarını, yatak düzenini ve dönem fiyatlarını aynı sayfada gösteren mobil siteler hazırlıyorum.",
    examples: [
      ["Oda seçimi", "Misafirler oda kapasitesini, ayrı yatak sayısını ve mutfak olanaklarını tek ekranda karşılaştırabilir."],
      ["Sezon fiyatları", "Hafta sonu ve bayram tarifelerini tarih aralıklarıyla gösteririm. Fiyatın kişi başına mı oda başına mı olduğunu açıkça belirtirim."],
      ["Tesise ulaşım", "İşletmenin verdiği yol tarifi, otopark girişi ve plaja yürüyüş rotasını telefondan kolayca açılabilecek şekilde düzenlerim."],
    ],
    faq: [
      ["WhatsApp mesajına konaklama tarihleri eklenebilir mi?", "Evet. Seçilen oda, giriş ve çıkış tarihleri ile kişi sayısını mesaj taslağına eklerim. Misafir mesajı kontrol edip kendisi gönderir."],
      ["Müsaitlik talebi odayı otomatik olarak ayırır mı?", "Talep formu yalnızca bilgileri size iletir. Kesin rezervasyon için tesisin onayını beklemek gerektiğini misafire gösteririm."],
      ["Sezon dışında gelen talepleri nasıl yönetebiliriz?", "Kapalı olduğunuz tarihleri takvimde seçime kapatabilir, yeni sezonun açılış tarihini ve erken rezervasyon koşullarını yayımlayabilirsiniz."],
    ],
  },
  "bandirma-web-tasarim": {
    title: "Bandırma Web Tasarım ve Web Uygulama Geliştirme",
    description:
      "Bandırma’da sanayi, lojistik, hukuk ve danışmanlık firmaları için hızlı, çok dilli kurumsal web siteleri ve işletmeye özel web uygulamaları.",
    intro:
      "Bandırma’da büyüyen işletmeler için hızlı açılan, çok dilli kurumsal siteler geliştiriyorum. Teklif toplama ve iş takibi gibi süreçler için ekibinizin kullandığı sistemlere bağlanan özel web uygulamaları hazırlıyorum.",
    examples: [
      [
        "Sanayi ve üretim",
        "Ürünleri teknik özelliklerine göre filtreleyen, doğru dildeki teknik çizime veya kataloğa ulaşmayı kolaylaştıran sayfalar tasarlarım.",
      ],
      [
        "Lojistik ve operasyon",
        "Yük türü, çıkış noktası ve teslim yerini içeren teklif taleplerini ekibinizin takip edebileceği bir panele aktarabiliriz.",
      ],
      [
        "Hukuk ve danışmanlık",
        "Ekip profilleri, çalışma alanları ve yayınlar için sade, klavyeyle gezilebilen ve farklı dillerde okunabilen bir yapı kurarım.",
      ],
    ],
    faq: [
      [
        "Çok dilli bir kurumsal site ne kadar sürede hazırlanır?",
        "Önce bir ürün veya hizmet sayfasını iki dilde onaylarız. Kalan içeriklerin çeviri takvimi ve teknik doküman sayısına göre yayın tarihini belirleriz.",
      ],
      [
        "Teklif paneli ve entegrasyonlar bütçeyi nasıl etkiler?",
        "Basit bir talep formuyla farklı departmanların onay verdiği bir panelin kapsamı değişir. Kullanıcı rolleri, aktarılacak kayıtlar ve mevcut yazılımın bağlantı seçenekleri üzerinden teklif hazırlarım.",
      ],
      [
        "Alan adı ve sunucu yönetimini bilgi işlem ekibi devralabilir mi?",
        "Evet. Alan adı, hosting ve yayın hesapları şirketinizin kontrolünde kalır. Erişim yetkilerini ve sürüm yayımlama adımlarını ekibinizle birlikte gözden geçiririm.",
      ],
      [
        "Google doğru dildeki sayfayı mobilde nasıl bulur?",
        "Her dil için ayrı adresler ve sayfaların dil eşleşmelerini gösteren hreflang etiketleri kullanırım. Mobil menüyü ve doküman erişimini test eder, dizine eklenme durumunu dil bazında izlerim.",
      ],
      [
        "Uygulama tesliminden sonra bakım nasıl işler?",
        "Yayın sonrası güncelleme, hata takibi ve dış sistemlerdeki değişiklikler için destek kapsamını birlikte belirleriz. Yeni rapor veya iş akışlarını ayrı bir geliştirme olarak planlarız.",
      ],
    ],
  },
};

export const privacyLinks = pair(
  { label: "Gizlilik ve KVKK", href: "/gizlilik/" },
  { label: "Privacy notice", href: "/privacy/" },
);

export const privacy = {
  title: pair(
    "Gizlilik ve KVKK Aydınlatma Metni",
    "Privacy notice under Turkish data protection law",
  ),
  introduction: pair(
    `Bu portfolyonun veri sorumlusu benim, ${profile.name}. Siteyi ziyaret ettiğinizde veya bana ulaştığınızda kişisel verilerinizi nasıl işlediğimi aşağıda açıklıyorum.`,
    `I’m ${profile.name}, the data controller for this portfolio. This notice explains how I process personal data when you visit the site or contact me.`,
  ),
  back: pair("Portfolyoya dön", "Back to portfolio"),
  analytics: pair("Ziyaret istatistikleri", "Visitor statistics"),
  enabled: pair(
    "Hangi sayfaların kullanıldığını ve ne kadar hızlı açıldığını anlamak için Cloudflare Web Analytics kullanıyorum. Tarayıcınız sayfa adresi, yönlendiren sayfa, tarayıcı bilgisi ve yükleme sürelerini otomatik olarak Cloudflare’a iletir. Bu ölçüm çerez veya yerel depolama kullanmaz. Kişisel veri işlendiği ölçüde hukuki sebep, haklarınıza zarar vermeden siteyi iyileştirmeye yönelik meşru menfaatimdir (KVKK m. 5/2-f).",
    "I use Cloudflare Web Analytics to understand page usage and loading speed. Your browser automatically sends page and referrer URLs, browser information and load times to Cloudflare. This measurement uses neither cookies nor local storage. To the extent personal data is processed, I rely on my legitimate interest in improving the site without harming your rights (KVKK Article 5(2)(f)).",
  ),
  disabled: pair(
    "Cloudflare Web Analytics bu sürümde kapalı.",
    "Cloudflare Web Analytics is disabled in this version.",
  ),
  sections: [
    {
      heading: pair("Google Analytics çerezleri", "Google Analytics cookies"),
      body: pair(
        "İzin verirseniz Google Analytics sayfa ziyaretlerini ve WhatsApp, e-posta ve CV bağlantılarına tıklamaları ölçer. Google, çerez tanımlayıcılarını, cihaz bilgilerini ve ziyaret verilerini yurt dışında işleyebilir. Mesaj içeriğini ölçüm için göndermem. Tercihinizi tarayıcınızda analytics-choice anahtarıyla saklarım. Sayfanın altındaki Analiz çerezi tercihleri bölümünden izninizi geri çekebilirsiniz.",
        "With your consent, Google Analytics measures page visits and clicks on WhatsApp, email and CV links. Google may process cookie identifiers, device information and visit data abroad. I do not send message content for measurement. Your choice is stored locally under analytics-choice. You can withdraw consent using Analytics cookie preferences at the bottom of the page.",
      ),
    },
    {
      heading: pair("Siteye erişim ve güvenlik", "Access and security"),
      body: pair(
        "Siteyi açtığınızda tarayıcınız IP adresinizi, istediğiniz sayfanın adresini ve tarayıcı bilgilerini otomatik olarak barındırma sağlayıcısı Cloudflare’a gönderir. Bu bilgiler ve istek zamanı, sayfaları iletmek ve kötüye kullanımı önlemek için işlenir. Hukuki sebep, temel hak ve özgürlüklerinize zarar vermemek kaydıyla siteyi güvenli ve erişilebilir tutmaktaki meşru menfaatimdir (KVKK m. 5/2-f).",
        "When you visit, your browser automatically sends your IP address, the requested URL and browser information to Cloudflare, the hosting provider. These details and the request time are processed to deliver pages and prevent abuse. I rely on my legitimate interest in keeping the site available and secure, provided your fundamental rights and freedoms are protected (KVKK Article 5(2)(f)).",
      ),
    },
    {
      heading: pair("Çerezler ve tercihler", "Cookies and preferences"),
      body: pair(
        "Site reklam çerezi kullanmaz. Dil ve tema seçimlerinizi hatırlamak için tarayıcınızın yerel depolama alanında lang ve theme değerleri tutulur. Bu tercihleri tarayıcınızdan site verilerini temizleyerek silebilirsiniz.",
        "The site does not use advertising cookies. It stores your language and theme choices in your browser’s local storage under lang and theme. You can remove them by clearing site data in your browser.",
      ),
    },
    {
      heading: pair("E-posta ve WhatsApp", "Email and WhatsApp"),
      body: pair(
        "İletişim bağlantıları e-posta uygulamanızı veya WhatsApp’ı açar. Mesaj gönderirseniz paylaştığınız ad, e-posta adresi veya telefon numarası ve mesaj içeriğini elektronik ortamda alırım. Teklif hazırlamak ve proje koşullarını görüşmek için sözleşmenin kurulması veya ifasıyla doğrudan ilgili verileri işlerim (KVKK m. 5/2-c). Diğer sorularınızı yanıtlamak için haklarınıza zarar vermemek kaydıyla meşru menfaatime dayanırım (m. 5/2-f).",
        "Contact links open your email app or WhatsApp. If you send a message, I receive the name, email address or phone number and message content you provide electronically. I process information directly necessary to prepare a quote, discuss terms or carry out our contract (KVKK Article 5(2)(c)). I rely on my legitimate interest in answering other enquiries where this does not harm your rights (Article 5(2)(f)).",
      ),
    },
    {
      heading: pair(
        "Hizmet sağlayıcılar ve saklama",
        "Providers and retention",
      ),
      body: pair(
        "Mesajların iletilmesi ve saklanması için seçtiğiniz kanala göre Google (Gmail) veya WhatsApp verileri işleyebilir. Bu sağlayıcılar ve Cloudflare yurt dışındaki sunucuları kullanabilir. Dış bağlantıları açtığınızda ilgili sitenin gizlilik koşulları geçerlidir. Yazışmaları talebinizi veya projeyi yürütmek ve varsa yasal saklama yükümlülüklerini karşılamak için gereken süreyle saklarım.",
        "Depending on your choice of channel, Google (Gmail) or WhatsApp may process data to deliver and store messages. These providers and Cloudflare may use servers outside Türkiye. External sites apply their own privacy policies. I retain correspondence for as long as needed to handle your enquiry or project and meet applicable legal retention obligations.",
      ),
    },
    {
      heading: pair("Haklarınız ve başvuru", "Your rights and requests"),
      body: pair(
        "KVKK’nın 11. maddesi uyarınca verilerinizin işlenip işlenmediğini öğrenebilir, bilgi isteyebilir, işleme amacını ve bu amaca uygun kullanılıp kullanılmadığını, yurt içinde ve dışında aktarıldığı kişileri öğrenebilirsiniz. Eksik veya yanlış verilerin düzeltilmesini, kanuni koşullar oluştuğunda silinmesini veya yok edilmesini ve bu işlemlerin alıcılara bildirilmesini isteyebilirsiniz. Yalnızca otomatik analizle aleyhinize çıkan sonuçlara itiraz edebilir, hukuka aykırı işleme nedeniyle uğradığınız zararın giderilmesini talep edebilirsiniz. Sorularınız ve başvuru yolları hakkında bilgi almak için bana yazabilirsiniz.",
        "Under Article 11 of the Turkish Personal Data Protection Law (KVKK), you may ask whether I process your data, request information, check the purpose and use, and identify recipients in Türkiye and abroad. You may request corrections, deletion or destruction where legal conditions are met, and notification of these actions to recipients. You may object to adverse results based solely on automated analysis and seek compensation for damage caused by unlawful processing. Contact me with questions or for information about submitting a request.",
      ),
    },
  ],
};

export const blog = {
  path: pair("/blog/", "/blog/en/"),
  title: pair("İşletmeler için web rehberi", "A business owner’s guide to websites"),
  intro: pair(
    "İlk tekliften site teslimine kadar doğru soruları sorabilmeniz için pratik örnekler.",
    "Practical examples to help you ask the right questions from the first quote to handover.",
  ),
  contact: pair("WhatsApp’tan teklif al", "Request a quote on WhatsApp"),
  prompt: pair(
    "İşletmenizi ve müşterinizin sitede tamamlamasını istediğiniz ilk işi yazın. Birlikte ilk sürümün kapsamını belirleyelim.",
    "Tell me about your business and the first task a customer should complete on your site. We can plan the first release together.",
  ),
};

export const posts = [
  {
    path: pair("/blog/web-sitesi-fiyatlari/", "/blog/website-costs/"),
    title: pair("Web sitesi fiyatları neden değişir?", "Why do website quotes vary?"),
    intro: pair(
      "İki teklif de beş sayfalık bir site için olabilir. Aradaki fiyat farkını anlamak için bir pansiyonun oda sayfasına bakalım.",
      "Two quotes can both cover five pages. A guesthouse room page shows where the difference in cost comes from.",
    ),
    sections: [
      {
        heading: pair("Bir oda sayfası, üç ayrı iş", "One room page, three different jobs"),
        body: pair(
          "İlk seçenekte oda fotoğrafları, yatak sayısı ve bir WhatsApp bağlantısı var. İkinci seçenekte misafir tarih seçiyor, site sezon tarifesine göre toplam tutarı hesaplıyor. Üçüncü seçenekte ödeme alınıyor ve oda diğer satış kanallarında kapatılıyor. Son iki seçenekte sezon geçişleri, iptaller ve çakışan talepler için de kurallar belirlemek gerekiyor.",
          "The simplest page shows photos, bed count and a WhatsApp link. A second version calculates a total from dates and seasonal rates. A third takes payment and closes the room on other booking channels. Those extra features require decisions about seasonal boundaries, cancellations and overlapping requests.",
        ),
      },
      {
        heading: pair("İlk yılın toplamını hesaplayın", "Calculate the first-year total"),
        body: pair(
          "Teklifte tasarım, yazılım ve içerik girişini ayrı satırlarda isteyin. Bunlara alan adı, barındırma, lisans ve varsa aylık bakımın on iki katını ekleyin. İkinci yıl hangi ücretlerin tekrarlanacağını sorun. Özellikle oda fotoğraflarını kimin düzenleyip yükleyeceğini yazılı hale getirin.",
          "Ask for design, development and content entry as separate items. Add the domain, hosting, licences and twelve months of any maintenance fee. Ask which costs recur in year two. Agree in writing who will edit and upload the room photos.",
        ),
      },
      {
        heading: pair("Aynı talebi iki firmaya da gönderin", "Send both suppliers the same brief"),
        body: pair(
          "Şu örneği uyarlayın. “Sekiz odalı bir pansiyonuz. Fotoğraflar hazır. Misafirler tarih ve kişi sayısını WhatsApp’tan gönderecek. Fiyatları kendimiz değiştireceğiz. İlk yıl toplamını ve yıllık yenileme giderlerini ayrı paylaşır mısınız?” Böylece iki teklifte de hangi işlerin dahil olduğunu kontrol edebilirsiniz.",
          "Try this brief. “We run an eight-room guesthouse and have photos ready. Guests will send dates and party size via WhatsApp. We need to edit rates ourselves. Could you separate the first-year total from annual renewals?” Check both replies against each requirement.",
        ),
      },
    ],
  },
  {
    path: pair("/blog/isletme-web-sitesi/", "/blog/business-website/"),
    title: pair("İşletmenizin web sitesinde ilk ne olmalı?", "What should your business website show first?"),
    intro: pair(
      "Telefonunuza gelen son on müşteri sorusunu düşünün. Aynı soru birkaç kez sorulduysa ana sayfanız için iyi bir başlangıç buldunuz.",
      "Think about the last ten customer enquiries you received. A question that came up several times is a good place to start your homepage.",
    ),
    sections: [
      {
        heading: pair("Bir müşterinin kararını izleyin", "Follow one customer’s decision"),
        body: pair(
          "Örneğin Karacabey’de yedek parça satıyorsunuz. Arayanlar çoğunlukla parçanın hangi modele uyduğunu soruyorsa ilk ekranda model araması sunun. Sonuçta parça kodu, ölçüler ve bağlantı noktalarını gösteren yakın plan bir fotoğraf yer alsın.",
          "Suppose you sell spare parts in Karacabey. If callers often ask about compatibility, put model search on the first screen. Show a part number, dimensions and a close-up of the mounting points in each result.",
        ),
      },
      {
        heading: pair("Görüşmenin kaldığı yerden devam edin", "Carry the details into the conversation"),
        body: pair(
          "Müşteri doğru parçayı bulduktan sonra “Fiyat sor” düğmesine dokunduğunda ürün kodunu mesaj taslağına ekleyin. Örneğin “A12 parçasından iki adet lazım. Gönen’e ne zaman gönderebilirsiniz?” mesajı satış ekibine yanıt hazırlamak için gereken bilgiyi verir.",
          "When a customer taps “Ask for price”, include the part number in the draft. A message such as “I need two A12 parts. When can you ship to Gönen?” gives the sales team enough context to reply.",
        ),
      },
      {
        heading: pair("Yayından önce telefonla deneyin", "Test it on a phone before launch"),
        body: pair(
          "Ürünleri tanımayan birine bir model adı verin. Yardım etmeden uygun parçayı bulmasını ve mesaj taslağını açmasını isteyin. Nerede duraksadığını not edin. Yayından sonra hangi soruların hâlâ telefonla geldiğini haftalık kontrol edin.",
          "Give someone unfamiliar with your catalogue a model name. Ask them to find a compatible part and open the message draft without help. Note where they hesitate. After launch, review the questions that still come in by phone each week.",
        ),
      },
    ],
  },
  {
    path: pair("/blog/balikesir-web-tasarimci-secimi/", "/blog/choosing-a-web-designer-in-balikesir/"),
    title: pair("Balıkesir’de web tasarımcı seçerken ne sormalı?", "Choosing a web designer in Balıkesir"),
    intro: pair(
      "İlk görüşmeye gerçek bir müşteri talebiyle gidin. Tasarımcının bu talebi nasıl ele aldığını görmek, portfolyodaki ekran görüntülerini değerlendirmenizi kolaylaştırır.",
      "Bring a real customer enquiry to your first meeting. Seeing how a designer handles it gives you context for the screenshots in their portfolio.",
    ),
    sections: [
      {
        heading: pair("“Bunu telefonda gösterebilir misiniz?”", "“Can you show me on a phone?”"),
        body: pair(
          "Örneğin Erdek’te bir apart işletiyorsanız dört kişilik bir ailenin uygun odayı nasıl bulacağını sorun. Tasarımcıdan yayındaki bir projesinde benzer bir işlemi göstermesini isteyin. Fotoğraflar yüklenirken fiyatın okunup okunmadığına ve iletişim düğmesinin erişilebilirliğine bakın.",
          "If you run holiday apartments in Erdek, ask how a family of four would find a suitable room. Have the designer demonstrate a similar task on a live project. Check whether the price stays readable while photos load and whether the contact button is easy to reach.",
        ),
      },
      {
        heading: pair("“Sezon açıldığında fiyatı nasıl değiştiririm?”", "“How do I change rates next season?”"),
        body: pair(
          "Bir güncellemeyi baştan sona tarif etmelerini isteyin. Panel varsa kimlerin erişeceğini ve değişikliği yayımlamadan önce nasıl kontrol edeceğinizi öğrenin. Güncellemeyi tasarımcı yapacaksa dönüş süresini ve ücreti teklife ekletin.",
          "Ask for a walkthrough of a single update. If there is an admin panel, find out who has access and how to preview changes. If the designer handles updates, include turnaround times and fees in the quote.",
        ),
      },
      {
        heading: pair("“Teslim günü hangi hesapları alacağım?”", "“Which accounts will I have at handover?”"),
        body: pair(
          "Alan adı, barındırma ve ölçüm hesaplarını bir listeye yazın. Her biri için hesap sahibini, yenileme tarihini ve erişim yetkisini belirleyin. Teslimde kendi hesabınızdan giriş yapıp bir deneme talebinin doğru kişiye ulaştığını kontrol edin.",
          "List domain, hosting and analytics accounts. Record the owner, renewal date and access level for each. At handover, sign in with your own account and confirm a test enquiry reaches the right person.",
        ),
      },
    ],
  },
];

export const measurement = {
  settings: pair("Analiz çerezi tercihleri", "Analytics cookie preferences"),
  accept: pair("Kabul et", "Accept"),
  reject: pair("Reddet", "Reject"),
  message: pair(
    "Sayfa ziyaretlerini, WhatsApp, e-posta ve CV bağlantılarına tıklamaları ölçmek için Google Analytics çerezlerine izin verir misiniz?",
    "Allow Google Analytics cookies to measure page visits and clicks on WhatsApp, email and CV links?",
  ),
};
