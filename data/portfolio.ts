export type Language = "tr" | "en";
const pair = <T>(tr: T, en: T) => ({ tr, en });
export const profile = {
  name: "Emre Kesim",
  role: "Frontend Developer",
  email: "emrekesim34@gmail.com",
  year: 2026,
  remote: "Remote",
  focus: "React · Next.js · TS",
  city: "Balıkesir",
  country: "Türkiye",
  timezone: "Europe/Istanbul",
  githubUrl: null as string | null, // TODO: GitHub profil URL eklenecek
  linkedinUrl: null as string | null, // TODO: LinkedIn profil URL eklenecek
  // TODO: Yayın alan adı kesinleştiğinde NEXT_PUBLIC_SITE_URL tanımla.
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://emrekesim.pages.dev",
};
export const sections = [
  "work",
  "lab",
  "experience",
  "archive",
  "stack",
  "contact",
] as const;
export const dictionary = {
  tr: {
    nav: ["İşler", "Lab", "Deneyim", "Arşiv", "Teknolojiler", "İletişim"],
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
    copyEmail: "E-postayı kopyala",
    copied: "Kopyalandı",
    failed: "Kopyalanamadı",
    send: "E-posta Gönder",
    status: "Yeni fırsatlara açık",
    intro:
      "Hızlı, erişilebilir ve detayına takıntılı web arayüzleri geliştiriyorum.",
    view: "Seçili İşleri Gör",
    years: "4+ Yıl Deneyim",
    interfaces: "TR / EN Arayüzler",
    work: "Seçili İşler",
    all: "Tüm arşiv",
    study: "Vaka çalışması",
    parts: ["Problem", "Yaklaşım", "Teknik Kararlar", "Teknolojiler"],
    next: "Sonraki proje",
    visit: "Siteyi aç",
    preview: "Canlı önizleme",
    lab: "Craft Lab",
    tabs: ["Yay Fiziği", "Rota Motoru", "Canlı Senkron"],
    spring: "Kutuyu sürükleyip bırak veya üzerine tıkla.",
    reset: "Sıfırla",
    route:
      "İlk durak sabit kalır. Mesafeler kuş uçuşudur. En yakın komşu yöntemi her zaman en kısa yolu bulamayabilir.",
    calculate: "En Kısa Rotayı Hesapla (Nearest-Neighbor)",
    up: "Yukarı taşı",
    down: "Aşağı taşı",
    original: "İlk rota",
    result: "En yakın komşu",
    diff: "Fark",
    minimum: "En az iki durak seç.",
    sync: "Bir sekmedeki sayacı değiştir. Diğerini burada veya ayrı bir tarayıcı sekmesinde izle.",
    tab: "Sekme",
    newTab: "Yeni sekmede dene",
    add: "Artır",
    subtract: "Azalt",
    unsupported:
      "BroadcastChannel kullanılamıyor. Sayaçlar yalnızca bu sayfada eşleşir.",
    education: "Eğitim",
    archive: "Seçili Arşiv",
    filters: ["Tümü", "Ürün", "Web", "Araç", "Sunum"],
    stack: "Teknoloji Sistemi",
    groups: [
      "Çekirdek",
      "Durum & Veri",
      "Hareket & Arayüz",
      "Kalite & Araçlar",
    ],
    closing: "Bir sonraki ürünü birlikte parlatabiliriz.",
    missing: "Bu sayfa bulunamadı.",
    home: "Ana sayfaya dön",
  },
  en: {
    nav: ["Work", "Lab", "Experience", "Archive", "Technologies", "Contact"],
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
    copyEmail: "Copy email",
    copied: "Copied",
    failed: "Copy failed",
    send: "Send Email",
    status: "Open to frontend roles",
    intro: "Frontend Engineer crafting fast, accessible web interfaces.",
    view: "View Selected Work",
    years: "4+ Years of Experience",
    interfaces: "TR / EN Interfaces",
    work: "Selected Work",
    all: "Full archive",
    study: "Case study",
    parts: ["Problem", "Approach", "Technical decisions", "Stack"],
    next: "Next project",
    visit: "Visit website",
    preview: "Live preview",
    lab: "Craft Lab",
    tabs: ["Spring Physics", "Route Engine", "Live Sync"],
    spring: "Drag and release the tile or click it.",
    reset: "Reset",
    route:
      "The first stop stays fixed. Distances are as the crow flies. Nearest neighbor may miss the shortest route.",
    calculate: "Find Shortest Route (Nearest Neighbor)",
    up: "Move up",
    down: "Move down",
    original: "Original route",
    result: "Nearest neighbor",
    diff: "Difference",
    minimum: "Choose at least two stops.",
    sync: "Change either counter. Watch the other one here or in a separate browser tab.",
    tab: "Tab",
    newTab: "Try in a new tab",
    add: "Increase",
    subtract: "Decrease",
    unsupported:
      "BroadcastChannel is unavailable. Counters only sync on this page.",
    education: "Education",
    archive: "Selected Archive",
    filters: ["All", "Product", "Web", "Tool", "Talk"],
    stack: "Tech Stack",
    groups: ["Core", "State & Data", "Motion & UI", "Quality & Tools"],
    closing: "Let's build something thoughtful together.",
    missing: "Page not found.",
    home: "Back home",
  },
};

export const projects = [
  {
    id: "daxap",
    name: "Daxap AS — Bloomlet & Time4Kids",
    role: pair(
      "Mimari & çoklu sekme senkronu · 2025–2026",
      "Architecture & cross-tab sync · 2025–2026",
    ),
    summary: pair(
      "İki eğitim platformunda çok dilli arayüzler ve tarayıcı sekmeleri arasında tutarlı oturum yönetimi.",
      "Multilingual interfaces and coordinated sessions across browser tabs for two learning platforms.",
    ),
    detail: pair(
      [
        "Bir öğrenci aynı uygulamayı birkaç sekmede açtığında, sekmeler aynı işlemi eş zamanlı başlatabilir.",
        "Bloomlet ve Time4Kids üzerinde çalışırken sekmelerin ortak işleri paylaşmasına ve durum değişimlerini birbirine iletmesine odaklandım.",
        "Web Locks API ile aynı anda tek sekmenin yürüteceği işleri ayırdım. BroadcastChannel ile değişiklikleri diğer sekmelere ilettim. Readle’ın İngilizce ve Norveççe metinlerini i18next ile yönettim.",
      ],
      [
        "When a student opens the same app in several tabs, more than one tab can start the same task.",
        "My work on Bloomlet and Time4Kids focused on coordinating shared tasks and keeping tabs informed of state changes.",
        "I used Web Locks to give one tab exclusive access to a task and BroadcastChannel to notify the others. I handled English and Norwegian localization for Readle with i18next.",
      ],
    ),
    stack: [
      "React",
      "TypeScript",
      "Web Locks API",
      "BroadcastChannel",
      "i18next",
      "Feide SSO",
      "Vipps API",
    ],
    url: null,
  },
  {
    id: "mentor",
    name: "MentorApp",
    role: pair("Eğitim teknolojileri · PWA", "Education · PWA"),
    summary: pair(
      "PDF sınav karnelerinden haftalık çalışma planına ve veliler için paylaşılabilir raporlara.",
      "From PDF exam results to weekly study plans and reports for parents.",
    ),
    detail: pair(
      [
        "Bir sınav karnesindeki sonuçları öğrencinin haftalık planına aktarmak ve velilere anlaşılır biçimde sunmak gerekiyor.",
        "PDF yükleme, sonuçları ayrıştırma ve haftalık plan hazırlama adımlarını tek bir akışta birleştirdim.",
        "Next.js ile bir PWA geliştirdim. Sınav karnesini yapay zekâ ile ayrıştırıp veli raporunu PDF olarak dışa aktardım.",
      ],
      [
        "Exam results need to translate into a weekly plan for the student and a clear report for parents.",
        "I connected PDF upload, result extraction and weekly planning in one flow.",
        "I built a Next.js PWA, used AI to parse exam reports and added PDF export for parents.",
      ],
    ),
    stack: ["Next.js", "PWA", "AI", "PDF"],
    url: "https://mentorapp-tr.vercel.app",
  },
  {
    id: "bay",
    name: "Bay Peyzaj",
    role: pair("Kurumsal web · TR / EN", "Company website · TR / EN"),
    summary: pair(
      "Peyzaj çalışmalarını iki dilde sunan, içerikleri Sanity üzerinden yönetilen kurumsal vitrin.",
      "A bilingual landscape portfolio with content managed in Sanity.",
    ),
    detail: pair(
      [
        "Peyzaj projelerinin Türkçe ve İngilizce yayımlanabilmesi ve içeriklerinin güncel tutulması gerekiyordu.",
        "Next.js sayfalarını Sanity.io içerikleriyle besledim. Geçişlerde Framer Motion, kaydırmada Lenis kullandım.",
        "İki dil için arama görünürlüğünü ele aldım. SEO takibi için Search Console, ziyaret analizi için GA4 ve yayın altyapısında Cloudflare kullandım.",
      ],
      [
        "Landscape projects needed to stay current in both Turkish and English.",
        "I connected Next.js pages to Sanity.io and used Framer Motion for transitions and Lenis for scrolling.",
        "I worked on SEO in both languages, connected Search Console and GA4, and used Cloudflare for delivery.",
      ],
    ),
    stack: [
      "Next.js",
      "Sanity.io",
      "Framer Motion",
      "Lenis",
      "Cloudflare",
      "GA4",
      "Search Console",
    ],
    url: "https://baypeyzaj.com",
  },
  {
    id: "vip",
    name: "VIPTalkers LLC",
    role: pair(
      "Full-stack geliştirme · 2022–2024",
      "Full-stack development · 2022–2024",
    ),
    summary: pair(
      "Çevrimiçi eğitim platformu için gerçek zamanlı iletişim arayüzleri ve Next.js API geliştirme.",
      "Real-time communication interfaces and Next.js APIs for online learning.",
    ),
    detail: pair(
      [
        "Çevrimiçi eğitim sırasında katılımcıların aynı arayüzden anlık mesajlaşabilmesi gerekiyordu.",
        "React ile iletişim ekranları geliştirdim ve Next.js tarafındaki API uçlarına katkıda bulundum.",
        "Canlı olayları Socket.io ile işledim. Mesajlaşma arayüzlerini Stream Chat ile entegre ettim.",
      ],
      [
        "Participants needed to exchange messages during online classes without leaving the platform.",
        "I built communication screens in React and contributed to the Next.js API endpoints behind them.",
        "I used Socket.io for live events and integrated Stream Chat into the messaging interface.",
      ],
    ),
    stack: ["Next.js", "Socket.io", "Stream Chat", "React"],
    url: null,
  },
  {
    id: "pin",
    name: "PinShift",
    role: pair("Seyahat & rota · MVP", "Travel & routing · MVP"),
    summary: pair(
      "Duraklar arasındaki mesafeyi hesaplayan, ziyaret sırasını öneren ve rotayı bağlantıyla paylaşan seyahat uygulaması.",
      "A travel app that measures distances, suggests a stop order and shares routes by URL.",
    ),
    detail: pair(
      [
        "Gezi durakları rastgele eklendiğinde ziyaret sırasını seçmek ve aynı planı başkasına aktarmak zorlaşıyor.",
        "Duraklar arasındaki kuş uçuşu mesafeleri hesapladım. Her adımda ziyaret edilmemiş en yakın durağı seçtim.",
        "Haversine formülüyle koordinatları kilometreye çevirdim. Nearest-neighbor ile oluşan rotayı URL üzerinden paylaşılabilir hale getirdim.",
      ],
      [
        "Stops are often added in arbitrary order, making it harder to plan a trip and share it.",
        "I calculated straight-line distances and selected the nearest unvisited stop at each step.",
        "I used the Haversine formula to convert coordinate pairs to kilometers and encoded the nearest-neighbor itinerary in the URL.",
      ],
    ),
    stack: ["Next.js", "Haversine", "Nearest-neighbor"],
    url: null,
  },
  {
    id: "hijyen",
    name: "Hijyen Halı Temizleme",
    role: pair("Yerel işletme · SEO", "Local business · SEO"),
    summary: pair(
      "Yerel aramalara odaklı hizmet sitesi, alan adı yönetimi ve e-posta yönlendirmesi.",
      "A service website with local search, domain management and email routing.",
    ),
    detail: pair(
      [
        "Yerel bir hizmeti arayan müşterilerin işletmeyi bulması ve kolayca iletişime geçmesi gerekiyor.",
        "Hizmetleri Next.js ile sundum ve sayfaları yerel arama sorgularına göre düzenledim.",
        "DNS ve e-posta yönlendirmesini Cloudflare üzerinden yapılandırdım. Arama ve trafik takibi için Search Console ve Google Analytics kullandım.",
      ],
      [
        "Local customers need to find the service and contact the business easily.",
        "I built the service pages in Next.js and structured their content for local searches.",
        "I set up DNS and email routing with Cloudflare and connected Search Console and Google Analytics.",
      ],
    ),
    stack: [
      "Next.js",
      "Cloudflare",
      "SEO",
      "Google Analytics",
      "Search Console",
    ],
    url: "https://hijyenhalitemizleme.com",
  },
];

export const experience = [
  {
    company: "Daxap AS",
    role: "Frontend Developer · Remote",
    date: pair("Mar 2025 – Eki 2026", "Mar 2025 – Oct 2026"),
    text: pair(
      "Bloomlet (Readle için İngilizce ve Norveççe yerelleştirme) ve Time4Kids eğitim platformları.",
      "Bloomlet (English and Norwegian localization for Readle) and Time4Kids learning platforms.",
    ),
    tools: [
      ...projects[0].stack,
      "Vitest",
      "Testing Library",
      "Cypress",
      "SonarQube",
      "GitHub Actions",
    ],
  },
  {
    company: "VIPTalkers LLC",
    role: "Frontend Developer & Next.js Backend · Remote",
    date: pair("Ağu 2022 – Ara 2024", "Aug 2022 – Dec 2024"),
    text: pair(
      "Çevrimiçi eğitim ve iletişim platformunda ön yüz ve API geliştirme.",
      "Frontend and API development for an online education and communication platform.",
    ),
    tools: projects[3].stack,
  },
  {
    company: "Kantar Project",
    role: "Front-end Developer",
    date: pair("Nis 2023 – Tem 2023", "Apr 2023 – Jul 2023"),
    text: pair(
      "Büyük veri analizi ve raporlama arayüzleri.",
      "Interfaces for analyzing and reporting on large datasets.",
    ),
    tools: ["React", "Firebase"],
  },
];
export const education = pair(
  [
    "Anadolu Üniversitesi · İşletme Lisans · 2008–2012",
    "Atatürk Üniversitesi AÖF · İş Sağlığı ve Güvenliği Önlisans · 2021",
    "Clarusway · Frontend Sertifikaları · 2021",
  ],
  [
    "Anadolu University · Bachelor’s in Business Administration · 2008–2012",
    "Atatürk University, Open Education · Associate degree in Occupational Health and Safety · 2021",
    "Clarusway · Frontend Certificates · 2021",
  ],
);
export const archive = [
  {
    category: 3,
    name: pair("Okul Ders Programı Motoru", "School Timetable Engine"),
    text: pair(
      "Çok kademeli çizelgeleme, iki saatlik ders blokları ve çakışma tanılama.",
      "Multi-stage scheduling, two-hour lesson blocks and conflict detection.",
    ),
  },
  {
    category: 3,
    name: pair(
      "Okçuluk Yarışma Takip Uygulaması",
      "Archery Competition Tracker",
    ),
    text: pair(
      "MongoDB ile yarışma takibi, Excel çıktısı ve poster üretimi.",
      "Competition tracking with MongoDB, Excel export and poster generation.",
    ),
  },
  {
    category: 2,
    name: pair("Erciyes Spor Kulübü", "Erciyes Sports Club"),
    text: pair(
      "Spor kulübüne hediye olarak gönüllü geliştirilen web sitesi.",
      "A website built as a volunteer gift for the club.",
    ),
    url: "https://erciyes-spor.vercel.app",
  },
  {
    category: 1,
    name: pair("Komut Zinciri", "Command Chain"),
    text: pair(
      "React ve Vite ile sıralı mantık oyunu.",
      "A sequential logic game built with React and Vite.",
    ),
  },
  {
    category: 1,
    name: pair("Günlük Eğitim Görev Uygulaması", "Daily Learning Tasks"),
    text: pair(
      "Üç aşamalı oyunlaştırma, Zustand ve PIN korumalı ebeveyn ayarları.",
      "Three stages of gamified tasks, Zustand and PIN-protected parent settings.",
    ),
  },
  {
    category: 4,
    name: pair("İdempotency Teknik Sunumu", "Idempotency Talk"),
    text: pair(
      "REST API, Redis SETNX ve TTL ile kilitleme, Stripe ödeme akışları.",
      "REST APIs, locking with Redis SETNX and TTL, and Stripe payment flows.",
    ),
  },
].map((item) => ({ ...item, year: item.url ? null : profile.year }));
export const technologies = [
  ["React 18", "TypeScript", "Next.js", "JavaScript (ES6+)", "Vite"],
  [
    "Redux Toolkit",
    "RTK Query",
    "Zustand",
    "Zod",
    "Firebase",
    "MongoDB",
    "Prisma",
    "Sanity.io",
  ],
  [
    "Tailwind CSS",
    "Framer Motion",
    "MUI v6",
    "i18next",
    "next-intl",
    "TipTap",
    "FullCalendar",
    "Mapbox",
  ],
  [
    "Vitest",
    "Testing Library",
    "Cypress",
    "GitHub Actions",
    "SonarQube",
    "Cloudflare",
    "Vercel",
    "Web Locks API",
    "BroadcastChannel",
  ],
];
// City centers from GeoNames, the Bandırma exchange district profile and Balıkesir city coordinates.
// https://www.geonames.org/TR/largest-cities-in-turkey.html
// https://www.bantb.org.tr/wp-content/uploads/2021/08/22.07.2020-Bandirma-TB-GES-22.07.20.pdf#page=28
// https://en.wikipedia.org/wiki/Bal%C4%B1kesir
export const cities = [
  { name: "Balıkesir", lat: 39.64722, lon: 27.88806 },
  { name: "Konya", lat: 37.871, lon: 32.485 },
  { name: "Bandırma", lat: 40.355, lon: 27.96944 },
  { name: "İstanbul", lat: 41.014, lon: 28.95 },
  { name: "Bursa", lat: 40.196, lon: 29.06 },
];
