/**
 * Hizmet detay sayfaları için özgün içerik.
 *
 * Not: Burada fiyat, müşteri referansı veya doğrulanamayan sayısal iddia
 * yoktur. Her sayfa, aranan kelimeye (URL + başlık + H1) odaklanır.
 * `serviceSlug`, `SERVICES` içindeki `slug` ile eşleşir.
 */

export type ServiceSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type ServiceFaq = {
  question: string;
  answer: string;
};

export type ServicePageContent = {
  /** `SERVICES[].slug` karşılığı (iletişim formu `type` değeri ile aynı). */
  serviceSlug: string;
  /** `/services/[urlSlug]` — aranan kelimeyi içeren Türkçe, ASCII slug. */
  urlSlug: string;
  /** Başlık; layout şablonu `| MIRVATE` ekler. */
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  h1: string;
  lead: string;
  sections: ServiceSection[];
  deliverables: string[];
  technologies: string[];
  faqs: ServiceFaq[];
  /** İlgili hizmetler (`serviceSlug`). */
  relatedServices: string[];
  /** İlgili Insights yazıları (`slug`). */
  relatedPosts: string[];
};

export const SERVICE_PAGES: ServicePageContent[] = [
  {
    serviceSlug: "custom-software",
    urlSlug: "ozel-yazilim-gelistirme",
    metaTitle: "Özel Yazılım Geliştirme Şirketi",
    metaDescription:
      "Hazır paketlere sığmayan iş süreçleriniz için özel yazılım geliştirme: ortak keşif, mimari, şeffaf sprintler ve canlıya alım. MIRVATE ile uçtan uca mühendislik.",
    keywords: [
      "özel yazılım geliştirme",
      "özel yazılım şirketi",
      "kurumsal yazılım geliştirme",
      "işletmeye özel yazılım",
      "yazılım şirketi Türkiye",
    ],
    h1: "Özel Yazılım Geliştirme",
    lead: "İş süreçleriniz hazır bir pakete sığmıyorsa, yazılımı sürece uydurmak yerine süreci doğru yansıtan ürünü sıfırdan kurarız. Keşiften canlıya alıma kadar sizinle aynı masada çalışırız.",
    sections: [
      {
        heading: "Özel yazılım ne zaman doğru tercihtir?",
        paragraphs: [
          "Her işletme için özel yazılım gerekmez. Hazır bir ürün ihtiyacınızın büyük bölümünü karşılıyorsa onu kullanmak çoğu zaman daha mantıklıdır. Özel yazılım, aşağıdaki durumlarda anlam kazanır:",
        ],
        bullets: [
          "Temel iş sürecinizi hazır paketin kalıplarına zorlamak zorunda kalıyorsanız.",
          "Birden fazla sistem arasında elle veri taşıyor, tekrar tekrar Excel’e dönüyorsanız.",
          "Yazılımın kendisi ürününüz veya rekabet avantajınızsa (ör. SaaS ürünü).",
          "Lisans, eklenti ve özelleştirme maliyeti zamanla kontrolden çıkıyorsa.",
        ],
      },
      {
        heading: "Nasıl çalışırız?",
        paragraphs: [
          "Önce iş hedeflerinizi, kullanıcıları ve teknik kısıtları ortak bir keşif oturumunda netleştiririz. Ardından yazılım mimarisini onayınıza sunar, haftalık sprintlerle ilerleriz. Her sprintte çalışan bir çıktı görür, geri bildiriminizi doğrudan sürece yansıtırsınız.",
          "Karşınızda aracı bir hesap yöneticisi değil, kodu yazan mühendisler olur. Karar noktalarında seçenekleri ve etkilerini şeffaf biçimde paylaşırız.",
        ],
      },
      {
        heading: "Mimari yaklaşımımız",
        paragraphs: [
          "Uzun ömürlü bir ürün için kodun nasıl organize edildiği, ilk sürümden daha önemlidir. Domain odaklı tasarım (DDD) ve Clean Architecture ile iş kurallarını altyapı detaylarından ayırırız. Böylece veritabanı, ödeme sağlayıcısı veya arayüz teknolojisi değiştiğinde iş mantığınız etkilenmez.",
          "Test edilebilirlik ve açık sınırlar, ekip büyüdüğünde ya da başka bir ekip projeyi devraldığında da bakım maliyetini düşürür.",
        ],
      },
    ],
    deliverables: [
      "Ortak ürün şartnamesi ve kapsam dokümanı",
      "Sistem mimarisi ve veri modeli",
      "Her sprintte çalışan demo ve sprint raporu",
      "Canlı veya test ortamında doğrulanmış sürüm",
      "Teslim paketi: kaynak kod, dağıtım notları ve teknik dokümantasyon (kapsam birlikte netleştirilir)",
    ],
    technologies: [
      "C# / .NET",
      "ASP.NET Core",
      "TypeScript",
      "React / Next.js",
      "PostgreSQL",
      "Docker",
    ],
    faqs: [
      {
        question: "Özel yazılım ile hazır yazılım arasındaki fark nedir?",
        answer:
          "Hazır yazılım birçok işletme için ortak ihtiyaçları karşılar; esneklik sınırlıdır. Özel yazılım yalnızca sizin süreçlerinize göre tasarlanır. Başlangıç maliyeti daha yüksek olabilir, ancak doğru ihtiyaçta uzun vadeli esneklik ve kontrol sağlar.",
      },
      {
        question: "Özel yazılım geliştirme ne kadar sürer ve ne kadar tutar?",
        answer:
          "Süre ve maliyet kapsama, entegrasyon sayısına ve kullanıcı rollerine göre değişir; bu yüzden sabit bir rakam vermiyoruz. Keşif görüşmesinden sonra kapsamı parçalara ayırıp takvimi sprintler üzerinden birlikte netleştiririz.",
      },
      {
        question: "Mevcut sistemlerimizle entegre olabilir mi?",
        answer:
          "Evet. ERP, muhasebe, ödeme ve diğer iç sistemlerle REST, gRPC veya olay tabanlı entegrasyonlar kuruyoruz. Entegrasyon gereksinimleri keşif aşamasında listelenir.",
      },
      {
        question: "Proje tesliminden sonra destek veriyor musunuz?",
        answer:
          "Canlıya alım sonrasında izleme, hata düzeltme ve yeni özellik geliştirme için devam edebiliriz. Destek kapsamı projeye göre ayrıca tanımlanır.",
      },
    ],
    relatedServices: ["web-saas", "backend-api", "mobile"],
    relatedPosts: ["clean-architecture-net"],
  },

  {
    serviceSlug: "mobile",
    urlSlug: "mobil-uygulama-gelistirme",
    metaTitle: "Mobil Uygulama Geliştirme (iOS & Android)",
    metaDescription:
      "React Native ve Expo ile iOS ve Android mobil uygulama geliştirme: offline-first mimari, push bildirimleri ve mağaza yayın süreci. MIRVATE ile uçtan uca.",
    keywords: [
      "mobil uygulama geliştirme",
      "React Native uygulama geliştirme",
      "iOS Android uygulama geliştirme",
      "Expo mobil uygulama",
      "saha uygulaması geliştirme",
    ],
    h1: "Mobil Uygulama Geliştirme",
    lead: "Saha ekipleri, müşteriler ve iç operasyonlar için iOS ve Android uygulamaları geliştiriyoruz. Tek kod tabanıyla iki platformu birlikte yönetir, yayın sürecini de üstleniriz.",
    sections: [
      {
        heading: "Neden React Native ve Expo?",
        paragraphs: [
          "React Native ile iOS ve Android için ortak bir kod tabanı üzerinde çalışırız. Bu, geliştirme ve bakım maliyetini düşürür, iki platformda tutarlı davranış sağlar. Gerektiğinde cihaza özel native modüller yazarak platformun sınırlarını aşarız.",
          "Expo ile derleme, güncelleme ve yayın hatlarını standartlaştırırız. Bu, test sürümlerini hızlı dağıtmanızı ve mağaza yayınlarını düzenli yönetmenizi kolaylaştırır.",
        ],
      },
      {
        heading: "Saha ve operasyon uygulamalarında offline-first",
        paragraphs: [
          "Depo, saha ve üretim ortamlarında bağlantı her zaman güvenilir değildir. Bu yüzden veriyi önce cihazda tutan, bağlantı geri geldiğinde güvenle senkronize eden bir mimari kurarız. Çakışma yönetimi ve tekrar deneme stratejileri baştan tasarlanır.",
        ],
        bullets: [
          "Yerel veri depolama ve arka planda senkronizasyon",
          "Push bildirimleri ve kullanıcı yetkilendirmesi",
          "Kamera, konum, barkod/QR okuma gibi cihaz özellikleri",
          "Backend ve ödeme sistemleriyle entegrasyon",
        ],
      },
      {
        heading: "Mağaza yayın süreci",
        paragraphs: [
          "App Store ve Google Play yayın gereksinimlerini (gizlilik beyanları, ekran görüntüleri, sürüm yönetimi) süreç boyunca takip ederiz. Yayın sonrası crash ve performans izlemesiyle uygulamanın sahadaki durumunu görünür tutarız.",
        ],
      },
    ],
    deliverables: [
      "Çalışan iOS ve Android uygulaması",
      "Test dağıtımı (dahili test sürümleri)",
      "Mağaza yayın hazırlığı ve yayın desteği",
      "Backend/API entegrasyonu veya mevcut API ile bağlantı",
      "Sürüm ve bakım yol haritası",
    ],
    technologies: [
      "React Native",
      "Expo",
      "TypeScript",
      "iOS / Android",
      "Offline-first",
      "Push bildirimleri",
    ],
    faqs: [
      {
        question: "iOS ve Android uygulamasını aynı anda geliştirebilir misiniz?",
        answer:
          "Evet. React Native ile ortak kod tabanı üzerinden iki platformu birlikte geliştiriyoruz. Platforma özel bir gereksinim olduğunda native modüller ekleriz.",
      },
      {
        question: "Uygulama internet olmadan çalışabilir mi?",
        answer:
          "Offline-first mimariyle, bağlantı yokken de temel işlemler yapılabilir ve bağlantı gelince veri senkronize edilir. Hangi işlemlerin çevrimdışı çalışacağını keşif aşamasında belirleriz.",
      },
      {
        question: "Mağaza hesaplarını kim açar ve yayınlar?",
        answer:
          "Hesaplar, marka ve hukuki sorumluluk nedeniyle genellikle sizin adınıza açılır. Yayın sürecinde yapılandırma ve gönderimde sizinle birlikte çalışırız.",
      },
      {
        question: "Backend de gerekiyor mu, onu da yapıyor musunuz?",
        answer:
          "Gerekiyorsa yapıyoruz. API ve altyapıyı aynı ekip tasarladığında mobil tarafla uyum daha kolay olur. Mevcut bir backend’iniz varsa onunla da entegre oluruz.",
      },
    ],
    relatedServices: ["backend-api", "web-saas", "custom-software"],
    relatedPosts: ["react-native-performance"],
  },

  {
    serviceSlug: "web-saas",
    urlSlug: "web-uygulamasi-gelistirme",
    metaTitle: "Web Uygulaması ve SaaS Geliştirme",
    metaDescription:
      "Next.js ve React ile web uygulaması, SaaS ürünü ve yönetim paneli geliştirme. Çok kiracılı mimari, rol bazlı yetkilendirme ve bulut dağıtımı. MIRVATE.",
    keywords: [
      "web uygulaması geliştirme",
      "SaaS geliştirme",
      "Next.js web uygulaması",
      "yönetim paneli geliştirme",
      "kurumsal web portalı",
    ],
    h1: "Web Uygulaması ve SaaS Geliştirme",
    lead: "Yönetim panelleri, müşteri portalları ve SaaS ürünleri için yüksek performanslı web uygulamaları geliştiriyoruz. Mimari, ürün büyüdüğünde yeniden yazmayı gerektirmeyecek şekilde kurulur.",
    sections: [
      {
        heading: "Hangi tür web uygulamaları geliştiriyoruz?",
        bullets: [
          "SaaS ürünleri: abonelik, çok kiracılı (multi-tenant) yapı, kullanım bazlı yetkilendirme",
          "Yönetim panelleri ve iç operasyon araçları",
          "Müşteri, bayi ve tedarikçi portalları",
          "Raporlama ve iş akışı / onay sistemleri",
        ],
      },
      {
        heading: "Next.js ve React ile modern web mimarisi",
        paragraphs: [
          "Arayüzü React ve Next.js ile geliştiriyoruz. Sunucu tarafı render, önbellekleme ve görsel optimizasyonu sayesinde hem kullanıcı deneyimi hem de arama motoru görünürlüğü güçlü olur. Yönetim panellerinde ise tip güvenliği ve bileşen disipliniyle bakım maliyetini düşük tutarız.",
          "Web uygulaması, mobil uygulamayla aynı iş mantığını ve API’yi paylaşabilecek şekilde tasarlanır; böylece tek iş mantığı, çoklu yüzey sağlanır.",
        ],
      },
      {
        heading: "Çok kiracılı yapı ve yetkilendirme",
        paragraphs: [
          "SaaS ürünlerinde müşteri verisinin birbirinden ayrılması en kritik tasarım kararlarından biridir. Kiracı izolasyonunu, rol ve izin modelini (RBAC) baştan mimariye dahil ederiz. Faturalama ve abonelik gerekiyorsa ödeme altyapısıyla birlikte planlarız.",
        ],
      },
    ],
    deliverables: [
      "Çalışan web uygulaması ve yönetim paneli",
      "Rol ve izin modeli (RBAC)",
      "API dokümantasyonu ve entegrasyonlar",
      "Bulut dağıtım hattı (CI/CD) ve ortam yapılandırması",
      "Performans ve erişilebilirlik kontrolleri",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Vite",
      "PostgreSQL",
      "Docker / Kubernetes",
    ],
    faqs: [
      {
        question: "SaaS ürünü fikrim var, nereden başlamalıyız?",
        answer:
          "Önce çekirdek kullanıcı senaryosunu ve ilk sürüm kapsamını (MVP) netleştiririz. Ardından büyümeyi zorlamayacak bir mimari ve takvim çıkarırız. Gereksiz özellikleri sonraya bırakmak genellikle riski azaltır.",
      },
      {
        question: "Mevcut web sitemi veya panelimi yenileyebilir misiniz?",
        answer:
          "Evet. Mevcut sistemi inceleyip kademeli bir geçiş planı sunarız. Bazı durumlarda tam yeniden yazım yerine adım adım iyileştirme daha güvenlidir.",
      },
      {
        question: "Web uygulaması arama motorlarında görünür olur mu?",
        answer:
          "Herkese açık sayfalarda sunucu tarafı render, doğru meta veriler ve site haritası ile arama motoru dostu yapı kurarız. Oturum gerektiren paneller zaten indekslenmez.",
      },
      {
        question: "Mobil uygulama ile birlikte geliştirebilir miyiz?",
        answer:
          "Evet. Aynı backend ve iş mantığını paylaşan web ve mobil yüzeyleri birlikte planlamak, maliyeti ve tutarsızlık riskini azaltır.",
      },
    ],
    relatedServices: ["backend-api", "custom-software", "cloud-devops"],
    relatedPosts: ["clean-architecture-net", "kubernetes-observability"],
  },

  {
    serviceSlug: "backend-api",
    urlSlug: "backend-api-gelistirme",
    metaTitle: "Backend ve API Geliştirme (.NET)",
    metaDescription:
      "C#, ASP.NET Core ve EF Core ile güvenli, test edilebilir backend ve API geliştirme. REST, gRPC ve olay tabanlı mimari, entegrasyonlar. MIRVATE.",
    keywords: [
      "backend geliştirme",
      "API geliştirme",
      ".NET yazılım geliştirme",
      "ASP.NET Core API",
      "mikroservis mimarisi",
    ],
    h1: "Backend ve API Geliştirme",
    lead: "Ürününüzün omurgasını oluşturan API ve servisleri C# ve ASP.NET Core ile tasarlıyoruz. Güvenli, test edilebilir ve izlenebilir bir backend, diğer tüm yüzeylerin güvenilirliğini belirler.",
    sections: [
      {
        heading: "Backend tarafında neler yapıyoruz?",
        bullets: [
          "REST ve gRPC tabanlı API tasarımı ve geliştirmesi",
          "Domain odaklı (DDD) servis ve veri modeli",
          "EF Core ile optimize veri erişimi ve PostgreSQL entegrasyonu",
          "Sipariş, ödeme ve iş akışları için dayanıklı süreç yönetimi",
          "ERP, muhasebe ve üçüncü taraf servis entegrasyonları",
        ],
      },
      {
        heading: "Mimari: Clean Architecture ve olay tabanlı yapılar",
        paragraphs: [
          "Servisleri Clean Architecture ile katmanlara ayırır, iş kurallarını altyapıdan bağımsız tutarız. Bu, hem test yazmayı kolaylaştırır hem de bağımlılıkları değiştirmeyi ucuzlatır.",
          "Birden fazla servisin birlikte çalıştığı senaryolarda RabbitMQ gibi mesajlaşma araçlarıyla olay tabanlı koordinasyon kurarız; arka plan işleri ve yeniden deneme mantığı güvenilirlik için baştan tasarlanır.",
        ],
      },
      {
        heading: "Güvenlik ve gözlemlenebilirlik",
        paragraphs: [
          "Kimlik doğrulama, yetkilendirme ve girdi doğrulama API tasarımının parçasıdır. Üretimde logları, metrikleri ve izleri toplayacak bir gözlemlenebilirlik altyapısı kurmak, sorunları kullanıcı fark etmeden yakalamayı sağlar.",
        ],
      },
    ],
    deliverables: [
      "API sözleşmesi (OpenAPI / protobuf) ve dokümantasyon",
      "Birim ve entegrasyon testleri",
      "Veritabanı şeması ve migrasyon stratejisi",
      "Dağıtım hattı ve ortam yapılandırması",
      "İzleme, loglama ve uyarı kurulumu",
    ],
    technologies: [
      "C#",
      ".NET 8 / 9",
      "ASP.NET Core",
      "EF Core",
      "gRPC / REST",
      "PostgreSQL",
      "RabbitMQ",
    ],
    faqs: [
      {
        question: "Mikroservis mi, monolit mi tercih etmeliyiz?",
        answer:
          "Her proje için mikroservis gerekmez. Küçük ve orta ölçekli ürünlerde iyi modüllere ayrılmış bir monolit genellikle daha verimlidir. Ölçek ve ekip yapısı gerektirdiğinde servislere böleriz; kararı ihtiyaca göre birlikte veririz.",
      },
      {
        question: "Mevcut bir API’yi iyileştirebilir misiniz?",
        answer:
          "Evet. Mevcut kodu inceler; performans, güvenlik ve bakım riskleri için bir iyileştirme planı çıkarırız. Önce ölçüm yapar, sonra en etkili alanlardan başlarız.",
      },
      {
        question: "Hangi veritabanlarıyla çalışıyorsunuz?",
        answer:
          "Ağırlıklı olarak PostgreSQL ile çalışıyoruz. İhtiyaca göre diğer ilişkisel veya önbellek/mesajlaşma çözümlerini de değerlendiririz.",
      },
      {
        question: "Mobil ve web uygulamalarımız aynı API’yi kullanabilir mi?",
        answer:
          "Evet. Tek bir API üzerinden birden fazla istemci beslemek, iş mantığını tek yerde tutmanın en pratik yoludur.",
      },
    ],
    relatedServices: ["custom-software", "cloud-devops", "web-saas"],
    relatedPosts: ["clean-architecture-net", "kubernetes-observability"],
  },

  {
    serviceSlug: "electronics-design",
    urlSlug: "elektronik-kart-pcb-tasarimi",
    metaTitle: "Elektronik Kart ve PCB Tasarımı",
    metaDescription:
      "Ürüne özel elektronik kart ve PCB tasarımı: şema, PCB yerleşimi, güç yönetimi ve üretim dosyaları (Gerber, BOM). Gömülü yazılımla birlikte tek ekipte. MIRVATE.",
    keywords: [
      "elektronik kart tasarımı",
      "PCB tasarımı",
      "devre şeması tasarımı",
      "PCB layout",
      "ürüne özel elektronik kart",
    ],
    h1: "Elektronik Kart ve PCB Tasarımı",
    lead: "Ürününüzün işlevine, güç ihtiyacına ve çalışma koşullarına uygun elektronik kart mimarisini tasarlıyoruz. Şemadan üretim dosyalarına kadar süreci gömülü yazılımla birlikte yönetiriz.",
    sections: [
      {
        heading: "Tasarım sürecimiz",
        paragraphs: [
          "Her proje, ürünün ne yapması gerektiğini, hangi ortamda çalışacağını ve hangi kısıtlara tabi olduğunu (boyut, maliyet, güç, bağlantılar) netleştirmekle başlar. Bu girdiler doğru bileşen seçimini ve doğru kart mimarisini belirler.",
        ],
        bullets: [
          "Gereksinim analizi ve blok diyagramı",
          "Bileşen seçimi ve tedarik edilebilirlik kontrolü",
          "Devre şeması çizimi ve doğrulaması",
          "PCB yerleşimi (layout), katman ve iz yönetimi",
          "Üretim dosyalarının hazırlanması (Gerber, BOM, yerleşim)",
        ],
      },
      {
        heading: "Güç yönetimi ve sinyal bütünlüğü",
        paragraphs: [
          "Güç dağıtımı, regülatör seçimi, topraklama ve ayrıştırma kapasitörleri kartın kararlılığını doğrudan etkiler. Yüksek hızlı veya hassas sinyal taşıyan kartlarda iz geometrisi ve katman planına ayrıca dikkat ederiz.",
          "CE gibi uygunluk testleri gereken ürünlerde, ilgili gereksinimleri tasarım aşamasında birlikte değerlendiririz. Sertifikasyon testleri ilgili laboratuvarlarda yapılır; biz tasarımı bu sürece hazır tutarız.",
        ],
      },
      {
        heading: "Donanım ve yazılım aynı gereksinim setinde",
        paragraphs: [
          "Elektronik kart ile gömülü yazılımı ayrı ekiplere bölmek, entegrasyon aşamasında sürpriz maliyet doğurur. Biz kartı tasarlarken firmware ihtiyaçlarını (pin atamaları, haberleşme arayüzleri, programlama/hata ayıklama erişimi) da hesaba katarız.",
        ],
      },
    ],
    deliverables: [
      "Devre şeması ve tasarım dokümantasyonu",
      "PCB yerleşim dosyaları",
      "Üretim paketi: Gerber, BOM ve yerleşim (pick-and-place) dosyaları",
      "Prototip doğrulama notları ve revizyon önerileri",
      "İsteğe bağlı: gömülü yazılım ve üretim koordinasyonu",
    ],
    technologies: [
      "Şema ve PCB tasarımı",
      "Güç yönetimi",
      "STM32",
      "ESP32",
      "Gerber / BOM",
    ],
    faqs: [
      {
        question: "Yalnızca PCB tasarımı yaptırabilir miyim?",
        answer:
          "Evet. Yalnızca elektronik kart tasarımı için de çalışıyoruz. Gerektiğinde gömülü yazılım, prototip ve üretim koordinasyonunu sonradan ekleyebilirsiniz.",
      },
      {
        question: "Tasarım için hangi bilgileri hazırlamalıyım?",
        answer:
          "Ürünün ne yapacağı, güç kaynağı ve tüketim hedefi, çalışma ortamı, boyut kısıtı, istenen arayüzler (USB, kablosuz, sensörler vb.) ve hedef maliyet bilgisi iyi bir başlangıçtır. Eksik kalanları keşif oturumunda birlikte tamamlarız.",
      },
      {
        question: "Prototip ve üretimi de siz mi yapıyorsunuz?",
        answer:
          "Üretim dosyalarını hazırlar ve PCB üretimi ile dizgi için üretim ortaklarıyla koordinasyonu yönetiriz. Prototip ve üretim adedi projeye göre belirlenir.",
      },
      {
        question: "Mevcut bir kartı iyileştirebilir misiniz?",
        answer:
          "Evet. Mevcut kart, şema veya firmware’i inceleyip riskleri, maliyet iyileştirme ve üretime hazırlık açısından değerlendiririz.",
      },
    ],
    relatedServices: ["embedded-software", "pcb-assembly", "product-rd"],
    relatedPosts: ["pcb-tasarim-sureci", "stm32-esp32-secimi"],
  },

  {
    serviceSlug: "embedded-software",
    urlSlug: "gomulu-yazilim-gelistirme",
    metaTitle: "Gömülü Yazılım ve Firmware Geliştirme",
    metaDescription:
      "STM32 ve ESP32 tabanlı gömülü yazılım (firmware) geliştirme: sensör okuma, motor/sürücü kontrolü, haberleşme ve güvenli güncelleme. MIRVATE ile donanımla birlikte.",
    keywords: [
      "gömülü yazılım geliştirme",
      "firmware geliştirme",
      "embedded software",
      "STM32 yazılım geliştirme",
      "ESP32 yazılım geliştirme",
    ],
    h1: "Gömülü Yazılım ve Firmware Geliştirme",
    lead: "Mikrodenetleyici tabanlı cihazlar için firmware geliştiriyoruz: sensör okuma, motor ve sürücü kontrolü, haberleşme ve güvenli güncelleme. Donanım tasarımıyla birlikte ilerlediğimiz için entegrasyon sürprizleri azalır.",
    sections: [
      {
        heading: "Gömülü yazılımda neler yapıyoruz?",
        bullets: [
          "Sensör okuma, filtreleme ve veri toplama",
          "Motor, sürücü ve aktüatör kontrolü",
          "Kablolu ve kablosuz haberleşme (ürüne göre UART, SPI, I2C, Wi-Fi, BLE vb.)",
          "Düşük güç modları ve güç optimizasyonu",
          "Cihaz yapılandırması ve güvenli yazılım güncelleme",
        ],
      },
      {
        heading: "STM32 ve ESP32 ile çalışıyoruz",
        paragraphs: [
          "STM32 ailesi, çok geniş bir ürün yelpazesi ve zengin çevre birimleriyle endüstriyel ve kontrol ağırlıklı ürünlerde sık tercih edilir. ESP32 ise yerleşik Wi-Fi ve Bluetooth desteğiyle bağlantılı cihazlar ve IoT ürünleri için pratik bir platformdur.",
          "Doğru mikrodenetleyici seçimi, ürünün ihtiyaç duyduğu çevre birimleri, güç bütçesi, bağlantı ve maliyet hedefine göre yapılır. Seçimi donanım tasarımına başlamadan önce birlikte netleştirmek ciddi tasarruf sağlar.",
        ],
      },
      {
        heading: "Donanım ve yazılım birlikte ilerler",
        paragraphs: [
          "Firmware, ancak donanımın gerçek davranışıyla doğrulandığında güvenilir olur. Elektronik kartı da tasarlayan ekip olarak pin atamaları, programlama ve hata ayıklama erişimi, test noktaları gibi konuları baştan planlarız.",
          "Cihaz sahaya çıktığında uygulama katmanı da gerekir: mobil veya web arayüzü, bulut bağlantısı, kullanıcı yönetimi. Bu katmanları da aynı ekipte geliştirebilir ya da mevcut sisteminizle entegre edebiliriz.",
        ],
      },
    ],
    deliverables: [
      "Çalışan firmware ve kaynak kod",
      "Donanım ile doğrulanmış işlevler ve test notları",
      "Haberleşme protokolü dokümantasyonu",
      "Güncelleme (OTA veya kablolu) stratejisi",
      "İsteğe bağlı: mobil/web uygulama ve bulut entegrasyonu",
    ],
    technologies: [
      "STM32",
      "ESP32",
      "C / C++",
      "RTOS (gerektiğinde)",
      "UART / SPI / I2C",
      "BLE / Wi-Fi",
    ],
    faqs: [
      {
        question: "STM32 mi ESP32 mi seçmeliyim?",
        answer:
          "İhtiyacınıza bağlıdır. Yerleşik Wi-Fi/BLE ve hızlı prototip gerekiyorsa ESP32, geniş çevre birimi ve endüstriyel kontrol gereksinimlerinde STM32 genellikle öne çıkar. Ayrıntılar için Insights yazımıza bakabilirsiniz.",
      },
      {
        question: "Mevcut donanıma firmware yazabilir misiniz?",
        answer:
          "Evet. Şemayı ve mevcut donanım durumunu inceler, uygun mikrodenetleyiciye göre firmware geliştirmeyi planlarız. Donanımda değişiklik gerekiyorsa bunu da birlikte değerlendiririz.",
      },
      {
        question: "Uzaktan yazılım güncelleme (OTA) mümkün mü?",
        answer:
          "Mikrodenetleyici, bellek yapısı ve bağlantı yöntemine bağlı olarak güvenli güncelleme senaryoları tasarlayabiliriz. Bunu mimari aşamasında planlamak gerekir.",
      },
      {
        question: "Cihazı mobil uygulamaya veya buluta bağlayabilir misiniz?",
        answer:
          "Evet. Firmware, mobil uygulama ve backend’i aynı ürün hedefinde, tutarlı protokollerle geliştirmek mümkündür.",
      },
    ],
    relatedServices: ["electronics-design", "product-rd", "pcb-assembly"],
    relatedPosts: ["stm32-esp32-secimi", "pcb-tasarim-sureci"],
  },

  {
    serviceSlug: "product-rd",
    urlSlug: "urun-ar-ge",
    metaTitle: "Anahtar Teslim Ürün Ar-Ge",
    metaDescription:
      "Fikirden prototipe, üretime hazırlığa anahtar teslim elektronik ürün Ar-Ge: kart tasarımı, gömülü yazılım ve uygulama katmanı tek ekipte. MIRVATE.",
    keywords: [
      "ürün Ar-Ge",
      "anahtar teslim ürün geliştirme",
      "elektronik ürün geliştirme",
      "prototip geliştirme",
      "donanım ürün geliştirme",
    ],
    h1: "Anahtar Teslim Ürün Ar-Ge",
    lead: "Bir fikri çalışan, üretime hazır bir ürüne dönüştürmek için elektronik, gömülü yazılım ve gerektiğinde uygulama katmanını tek süreçte birleştiriyoruz. Kapsamı, takvimi ve test kriterlerini sizinle birlikte belirleriz.",
    sections: [
      {
        heading: "Ürün Ar-Ge sürecimiz",
        bullets: [
          "Keşif: ihtiyaç, kullanım senaryosu ve kısıtların netleştirilmesi",
          "Fizibilite: teknik risklerin ve alternatiflerin değerlendirilmesi",
          "Mimari: elektronik, firmware ve uygulama katmanı kurgusu",
          "Prototip: ilk çalışan sürüm ve ölçümlerle doğrulama",
          "Revizyon: test geri bildirimine göre iyileştirme",
          "Üretime hazırlık: üretim dosyaları, test planı ve dokümantasyon",
        ],
      },
      {
        heading: "Neden tek ekip?",
        paragraphs: [
          "Donanım, firmware ve uygulama farklı firmalara dağıldığında sorumluluk sınırları bulanıklaşır, entegrasyon aşamasında maliyet ve süre artar. Tüm katmanları aynı gereksinim setinden ilerlettiğimizde kararlar tutarlı olur ve geri bildirim döngüsü kısalır.",
          "Yalnızca bir katmana ihtiyacınız varsa (örneğin yalnızca elektronik kart ya da yalnızca firmware) kapsamı daraltabiliriz. Uçtan uca kapsam zorunlu değildir.",
        ],
      },
      {
        heading: "Şeffaf ilerleme",
        paragraphs: [
          "Haftalık döngülerle çalışırız. Her aşamada çalışan bir çıktı, ölçüm sonucu veya test notu paylaşırız. Böylece projenin durumunu tahminle değil, somut çıktılarla izlersiniz.",
        ],
      },
    ],
    deliverables: [
      "Ortak ürün şartnamesi ve kapsam planı",
      "Sistem ve donanım mimarisi",
      "Çalışan prototip ve test sonuçları",
      "Üretime hazırlık dosyaları ve dokümantasyon",
      "Revizyon ve sonraki adımlar için yol haritası",
    ],
    technologies: [
      "Elektronik kart tasarımı",
      "Gömülü yazılım",
      "Mobil / web uygulama",
      "Prototipleme",
      "Üretim hazırlığı",
    ],
    faqs: [
      {
        question: "Elimde yalnızca bir fikir var, başlayabilir miyiz?",
        answer:
          "Evet. İlk adım keşif ve fizibilitedir. Teknik riskleri ve olası yaklaşımları netleştirdikten sonra prototip kapsamını birlikte belirleriz.",
      },
      {
        question: "Ar-Ge süreci ne kadar sürer?",
        answer:
          "Ürünün karmaşıklığına, gerekli doğrulama ve prototip adetlerine göre değişir. Kapsam netleştikten sonra aşamaları ve takvimi birlikte planlarız.",
      },
      {
        question: "Fikrim gizli kalır mı?",
        answer:
          "Görüşme öncesinde karşılıklı gizlilik sözleşmesi (NDA) imzalayabiliriz. Fikir ve tasarımlarınızın gizliliği proje boyunca önceliğimizdir.",
      },
      {
        question: "Seri üretime de geçebilir miyiz?",
        answer:
          "Üretime hazırlık dosyalarını ve test planını hazırlar, üretim ortaklarıyla koordinasyonu yönetiriz. Seri üretimin kapsamı ve ortakları projeye göre belirlenir.",
      },
    ],
    relatedServices: ["electronics-design", "embedded-software", "pcb-assembly"],
    relatedPosts: ["pcb-tasarim-sureci", "stm32-esp32-secimi"],
  },

  {
    serviceSlug: "pcb-assembly",
    urlSlug: "pcb-smd-dizgi",
    metaTitle: "PCB ve SMD/THT Dizgi Koordinasyonu",
    metaDescription:
      "PCB üretimi ve SMD/THT dizgi için Gerber, BOM ve yerleşim dosyalarının hazırlanması; üretim ve montaj ortaklarıyla koordinasyon. MIRVATE ile uçtan uca.",
    keywords: [
      "PCB dizgi",
      "SMD dizgi",
      "SMD THT dizgi",
      "PCB üretimi koordinasyonu",
      "Gerber BOM hazırlama",
    ],
    h1: "PCB ve SMD/THT Dizgi Koordinasyonu",
    lead: "PCB üretimi ve SMD/THT dizgi için gereken dosya setini hazırlıyor, üretim ve montaj ortaklarıyla süreci sizin adınıza koordine ediyoruz. Tasarımı yapan ekip, üretim sürecini de takip ettiği için hata ve revizyon riski azalır.",
    sections: [
      {
        heading: "Dizgiye hazırlık: doğru dosya seti",
        paragraphs: [
          "Üretim hatalarının önemli bölümü eksik veya tutarsız dosyalardan kaynaklanır. Üretime göndermeden önce dosya setini kontrol eder, tutarlılığını sağlarız:",
        ],
        bullets: [
          "Gerber ve delik (drill) dosyaları",
          "BOM: bileşen listesi, referanslar ve tedarik edilebilirlik",
          "Yerleşim (pick-and-place) dosyaları",
          "Montaj çizimleri ve özel notlar",
        ],
      },
      {
        heading: "SMD ve THT: ne zaman hangisi?",
        paragraphs: [
          "SMD bileşenler küçük boyut ve otomatik dizgi avantajı sunar; THT (delik montajlı) bileşenler ise mekanik dayanım gerektiren konnektör ve güç parçalarında hâlâ yaygındır. Çoğu üründe ikisi karışık kullanılır; bu durum dizgi planını ve maliyeti etkiler.",
          "Tasarım aşamasında dizgiye uygunluk (DFM) kriterlerini dikkate almak, prototipten seri üretime geçerken maliyet ve süreyi düşürür.",
        ],
      },
      {
        heading: "Üretim ortaklarıyla koordinasyon",
        paragraphs: [
          "PCB üretimi ve dizgi için üretim ortaklarıyla çalışırız. Teklif, adet, bileşen tedariki ve teslim süreçlerini sizin ihtiyaçlarınıza göre koordine ederiz. Ürünün test ve revizyon ihtiyaçları proje özelinde tanımlanır.",
        ],
      },
    ],
    deliverables: [
      "Kontrol edilmiş Gerber, BOM ve yerleşim dosya seti",
      "Dizgi gereksinimleri ve montaj notları",
      "Üretim ortakları ile teklif ve süreç koordinasyonu",
      "Prototip veya ilk seri için kalite kontrol notları",
      "Revizyon önerileri",
    ],
    technologies: ["Gerber", "BOM", "SMD", "THT", "Pick-and-place", "DFM"],
    faqs: [
      {
        question: "Dizgiyi kendiniz mi yapıyorsunuz?",
        answer:
          "Üretim ve dizgiyi, üretim ortaklarıyla koordine ediyoruz. Dosya setini hazırlar, süreci yönetir ve çıktıları kontrol ederiz.",
      },
      {
        question: "Sadece dizgi dosyalarını hazırlatabilir miyim?",
        answer:
          "Evet. Mevcut tasarımınız için dosya setinin hazırlanması veya kontrolü ayrı bir iş olarak da alınabilir.",
      },
      {
        question: "Prototip ve düşük adetli üretim yapılır mı?",
        answer:
          "Evet. Prototip ve düşük adetli üretim, ürün doğrulamasında sık kullanılan bir adımdır. Adet ve zamanlama, projenin aşamasına göre planlanır.",
      },
      {
        question: "Bileşen tedariki konusunda yardımcı oluyor musunuz?",
        answer:
          "BOM’u tedarik edilebilirlik açısından değerlendiririz ve alternatif bileşen önerileri sunarız. Tedarik sorumluluğu ve yöntemi projede birlikte netleştirilir.",
      },
    ],
    relatedServices: ["electronics-design", "product-rd", "embedded-software"],
    relatedPosts: ["pcb-tasarim-sureci"],
  },
];

const BY_URL_SLUG = new Map(SERVICE_PAGES.map((p) => [p.urlSlug, p]));
const BY_SERVICE_SLUG = new Map(SERVICE_PAGES.map((p) => [p.serviceSlug, p]));

export function getServicePageByUrlSlug(urlSlug: string) {
  return BY_URL_SLUG.get(urlSlug);
}

export function getServicePageByServiceSlug(serviceSlug: string) {
  return BY_SERVICE_SLUG.get(serviceSlug);
}

/** `/services/ozel-yazilim-gelistirme` gibi detay yolunu döndürür; yoksa `undefined`. */
export function getServiceDetailPath(serviceSlug: string) {
  const page = BY_SERVICE_SLUG.get(serviceSlug);
  return page ? `/services/${page.urlSlug}` : undefined;
}
