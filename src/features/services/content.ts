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

  {
    serviceSlug: "desktop",
    urlSlug: "masaustu-uygulama-gelistirme",
    metaTitle: "Masaüstü Uygulama Geliştirme (Windows, macOS, Linux)",
    metaDescription:
      "Electron ile Windows, macOS ve Linux masaüstü uygulama geliştirme: yoğun veri işleme, yerel donanım ve dosya sistemi erişimi, otomatik güncelleme. MIRVATE.",
    keywords: [
      "masaüstü uygulama geliştirme",
      "Electron uygulama geliştirme",
      "Windows uygulama geliştirme",
      "macOS uygulama geliştirme",
      "operasyon masaüstü yazılımı",
    ],
    h1: "Masaüstü Uygulama Geliştirme",
    lead: "Tarayıcının yetmediği yerlerde, yani yoğun veri işleme, yerel donanım erişimi ve çevrimdışı çalışma gerektiğinde, Windows, macOS ve Linux için masaüstü uygulamaları geliştiriyoruz.",
    sections: [
      {
        heading: "Masaüstü uygulama ne zaman doğru tercihtir?",
        paragraphs: [
          "Bugün birçok iş uygulaması web üzerinden çalışabilir. Ancak bazı senaryolarda masaüstü uygulaması belirgin avantaj sağlar:",
        ],
        bullets: [
          "Yazıcı, barkod okuyucu, terazi, seri port veya USB cihazlarla doğrudan iletişim gerekiyorsa.",
          "Büyük dosyalar, yerel veritabanı veya yoğun hesaplama tarayıcı sınırlarını zorluyorsa.",
          "Bağlantının kesintili olduğu ortamlarda kesintisiz çalışma gerekiyorsa.",
          "Kullanıcılar gün boyu aynı araçla çalışıyor ve hız, kısayollar, çoklu pencere önemliyse.",
        ],
      },
      {
        heading: "Electron ve yerel entegrasyonlar",
        paragraphs: [
          "Electron ile tek kod tabanından üç işletim sistemine dağıtım yaparız. Arayüz tarafında web ekosisteminin hızını, arka planda ise Node.js ve gerektiğinde yerel modüllerle işletim sistemi yeteneklerini kullanırız.",
          "Yerel kaynaklara erişimi kontrollü tutarız: süreç izolasyonu, güvenli IPC kanalları ve yalnızca ihtiyaç duyulan izinler. Bu, masaüstü uygulamalarında sık görülen güvenlik açıklarını baştan önler.",
        ],
      },
      {
        heading: "Dağıtım, imzalama ve otomatik güncelleme",
        paragraphs: [
          "Masaüstü uygulamasının sahadaki ömrü, dağıtım ve güncelleme sürecinin ne kadar sorunsuz olduğuna bağlıdır. Kurulum paketlerini, kod imzalamayı ve otomatik güncelleme kanallarını (kararlı / test) baştan kurarız; böylece yeni sürümler kullanıcıyı yormadan yayılır.",
        ],
      },
    ],
    deliverables: [
      "Windows, macOS ve/veya Linux için çalışan uygulama",
      "Kurulum paketleri ve kod imzalama yapılandırması",
      "Otomatik güncelleme altyapısı",
      "Donanım ve yerel sistem entegrasyonları",
      "Backend/API bağlantısı ve dokümantasyon",
    ],
    technologies: [
      "Electron",
      "TypeScript",
      "React",
      "Node.js",
      "SQLite",
      ".NET (gerektiğinde)",
    ],
    faqs: [
      {
        question: "Masaüstü uygulaması mı, web uygulaması mı yapmalıyız?",
        answer:
          "Donanım erişimi, çevrimdışı çalışma veya yoğun yerel işlem gerekmiyorsa web uygulaması genellikle daha pratiktir. Bu gereksinimler varsa masaüstü uygulaması öne çıkar. Kararı keşif aşamasında kullanım senaryolarına göre birlikte veririz.",
      },
      {
        question: "Uygulama üç işletim sisteminde de çalışır mı?",
        answer:
          "Electron ile Windows, macOS ve Linux için ortak kod tabanından dağıtım yapılabilir. Hangi platformların hedefleneceğini ve platforma özel gereksinimleri kapsamda netleştiririz.",
      },
      {
        question: "Mevcut masaüstü yazılımımızı yenileyebilir misiniz?",
        answer:
          "Evet. Mevcut uygulamayı inceleyip veri taşıma ve kademeli geçiş planı çıkarırız. Kullanıcıların iş akışını bozmamak için geçişi aşamalı yapmayı tercih ederiz.",
      },
      {
        question: "Güncellemeler nasıl dağıtılır?",
        answer:
          "Otomatik güncelleme altyapısıyla yeni sürümler kullanıcıya arka planda iletilir. Kurumsal ortamlarda merkezi dağıtım gerekiyorsa buna uygun paketleme de yapılabilir.",
      },
    ],
    relatedServices: ["custom-software", "backend-api", "integrations"],
    relatedPosts: ["clean-architecture-net"],
  },

  {
    serviceSlug: "crm",
    urlSlug: "ozel-crm-yazilimi",
    metaTitle: "Özel CRM Yazılımı Geliştirme",
    metaDescription:
      "İşinize özel CRM yazılımı: lead ve fırsat yönetimi, satış hunisi, aktivite takibi, ekip yetkileri, raporlama ve ERP/muhasebe entegrasyonu. MIRVATE.",
    keywords: [
      "özel CRM yazılımı",
      "CRM geliştirme",
      "müşteri ilişkileri yönetimi yazılımı",
      "satış takip programı",
      "firmaya özel CRM",
    ],
    h1: "Özel CRM Yazılımı Geliştirme",
    lead: "Satış ve müşteri süreçleriniz hazır CRM’lerin kalıplarına sığmıyorsa, ekibinizin gerçekten kullanacağı, işinize özel bir CRM geliştiriyoruz. Lead’den tahsilata kadar akışı tek yerde toplarız.",
    sections: [
      {
        heading: "Hazır CRM yerine neden özel CRM?",
        paragraphs: [
          "Hazır CRM’ler birçok ekip için iyi bir başlangıçtır. Ancak süreç özelleştikçe eklenti, kullanıcı başı lisans ve geçici çözümler birikir; ekip sistemi atlayıp tekrar tablolara döner. Özel CRM şu durumlarda anlam kazanır:",
        ],
        bullets: [
          "Satış süreciniz sektörünüze özgü adımlar, onaylar veya teklif yapıları içeriyorsa.",
          "Müşteri verisi ERP, muhasebe, e-ticaret ve destek araçları arasında dağınıksa.",
          "Kullanıcı sayısı arttıkça lisans maliyeti öngörülemez hale geliyorsa.",
          "Veri sahipliği ve barındırma yeri sizin için kritikse.",
        ],
      },
      {
        heading: "Özel CRM’de neler kurguluyoruz?",
        bullets: [
          "Lead, fırsat ve satış hunisi yönetimi",
          "Müşteri kartı: iletişim geçmişi, teklifler, siparişler ve dokümanlar",
          "Görev, hatırlatma ve aktivite takibi",
          "Ekip, bölge ve rol bazlı yetkilendirme",
          "Panolar, hedef takibi ve raporlama",
          "E-posta, telefon ve mesajlaşma kanallarıyla entegrasyon",
        ],
      },
      {
        heading: "Mevcut sistemlerle tek veri kaynağı",
        paragraphs: [
          "CRM’in değeri, diğer sistemlerle ne kadar iyi konuştuğuyla doğru orantılıdır. ERP, muhasebe ve ödeme sistemleriyle çift yönlü entegrasyon kurarak müşteri, stok ve tahsilat bilgisinin tek bir doğru kaynaktan beslenmesini sağlarız.",
          "Kapsamı aşamalı kurmayı öneririz: önce ekibin her gün kullandığı çekirdek akış, ardından otomasyonlar ve raporlar.",
        ],
      },
    ],
    deliverables: [
      "Süreç analizi ve CRM veri modeli",
      "Web tabanlı CRM uygulaması (gerekirse mobil erişim)",
      "Rol ve yetki modeli",
      "Mevcut verilerin taşınması",
      "ERP / muhasebe / iletişim kanalı entegrasyonları",
    ],
    technologies: [
      "Next.js",
      "React",
      "ASP.NET Core",
      "PostgreSQL",
      "REST / Webhook",
      "RBAC",
    ],
    faqs: [
      {
        question: "Mevcut Excel veya CRM verilerimiz taşınabilir mi?",
        answer:
          "Evet. Mevcut verileri inceleyip temizleme ve eşleştirme kurallarını belirleriz, ardından yeni sisteme kontrollü biçimde aktarırız.",
      },
      {
        question: "CRM’i mobilden kullanabilir miyiz?",
        answer:
          "Web arayüzü mobil tarayıcıya uyumlu tasarlanır. Saha satış ekibi için çevrimdışı çalışma gibi ihtiyaçlar varsa ayrı bir mobil uygulama da planlanabilir.",
      },
      {
        question: "ERP veya muhasebe programımızla entegre olur mu?",
        answer:
          "Sistemin sunduğu API veya veri aktarım yöntemlerine göre entegrasyon kurarız. Entegre edilecek sistemleri ve veri akış yönlerini keşif aşamasında listeleriz.",
      },
      {
        question: "Kullanıcı sayısına göre lisans ücreti var mı?",
        answer:
          "Özel geliştirilen CRM’de kullanıcı başı lisans modeli yoktur; yazılım sizin olur. Barındırma ve destek kapsamı projeye göre ayrıca belirlenir.",
      },
    ],
    relatedServices: ["integrations", "web-saas", "b2b"],
    relatedPosts: ["clean-architecture-net"],
  },

  {
    serviceSlug: "b2b",
    urlSlug: "b2b-portal-gelistirme",
    metaTitle: "B2B Portal ve Bayi Sipariş Sistemi Geliştirme",
    metaDescription:
      "Bayi, tedarikçi ve kurumsal müşteri için B2B portal geliştirme: firma bazlı fiyat listesi, stok görünürlüğü, toplu sipariş ve onay akışları, ERP entegrasyonu. MIRVATE.",
    keywords: [
      "B2B portal geliştirme",
      "bayi sipariş sistemi",
      "B2B e-ticaret yazılımı",
      "tedarikçi portalı",
      "bayi yönetim sistemi",
    ],
    h1: "B2B Portal ve Bayi Sipariş Sistemi",
    lead: "Bayilerinizin, tedarikçilerinizin ve kurumsal müşterilerinizin telefon ve e-posta yerine kendi kendine sipariş verebildiği, size özel kuralları olan B2B portalları geliştiriyoruz.",
    sections: [
      {
        heading: "B2B portal hangi sorunları çözer?",
        bullets: [
          "Telefon, e-posta ve mesajla gelen siparişlerin elle sisteme girilmesi",
          "Firmaya göre değişen fiyat, iskonto ve ödeme koşullarının takibi",
          "Bayinin stok, sipariş durumu ve cari bakiyesini görememesi",
          "Onay gerektiren siparişlerin dağınık yazışmalarla yürütülmesi",
        ],
      },
      {
        heading: "Neler kurguluyoruz?",
        paragraphs: [
          "B2B satış, tüketici e-ticaretinden farklı kurallarla işler. Portalı bu kurallar etrafında tasarlarız:",
        ],
        bullets: [
          "Firma ve kullanıcı bazlı fiyat listeleri, iskontolar ve kampanyalar",
          "Stok görünürlüğü, minimum sipariş ve koli/paket kuralları",
          "Toplu sipariş, hızlı sipariş ve tekrar sipariş",
          "Çok aşamalı onay akışları ve kredi limiti kontrolü",
          "Cari hesap, fatura ve sipariş geçmişi görüntüleme",
        ],
      },
      {
        heading: "ERP ile senkron çalışan portal",
        paragraphs: [
          "B2B portalın güvenilirliği, ERP ile ne kadar tutarlı olduğuna bağlıdır. Ürün, fiyat, stok ve cari bilgilerini ERP’den alır; siparişleri doğrudan ERP’ye aktarırız. Entegrasyonu olay tabanlı ve yeniden denemeli kurarak veri kaybını önleriz.",
          "Çok kiracılı mimariyle farklı bayi grupları veya markalar için ayrı yapılandırmalar aynı altyapı üzerinde yönetilebilir.",
        ],
      },
    ],
    deliverables: [
      "B2B portal (web, mobil uyumlu)",
      "Firma bazlı fiyat ve kural motoru",
      "Onay akışları ve yönetim paneli",
      "ERP / muhasebe entegrasyonu",
      "Kullanıcı ve yetki yönetimi",
    ],
    technologies: [
      "Next.js",
      "ASP.NET Core",
      "PostgreSQL",
      "RabbitMQ",
      "ERP entegrasyonu",
      "Multi-tenant",
    ],
    faqs: [
      {
        question: "B2B portal ile B2C e-ticaret sitesi arasındaki fark nedir?",
        answer:
          "B2B portalda fiyat, ödeme koşulu ve ürün görünürlüğü firmaya göre değişir; onay akışları, cari hesap ve toplu sipariş öne çıkar. B2C’de ise tüm ziyaretçilere açık katalog, sepet ve anlık ödeme esastır.",
      },
      {
        question: "Kullandığımız ERP ile entegre olur mu?",
        answer:
          "ERP’nizin sunduğu API, veritabanı görünümü veya veri aktarım yöntemine göre entegrasyon tasarlarız. Hangi verilerin hangi yönde akacağını keşif aşamasında netleştiririz.",
      },
      {
        question: "Bayilerimiz mobil uygulamadan sipariş verebilir mi?",
        answer:
          "Portal mobil tarayıcıya uyumlu tasarlanır. Saha satış ekibi veya bayiler için ayrı bir mobil uygulama gerekiyorsa aynı backend üzerinden geliştirilebilir.",
      },
      {
        question: "Tedarikçi tarafı için de kullanılabilir mi?",
        answer:
          "Evet. Satın alma talepleri, teklif toplama ve teslimat takibi gibi tedarikçi süreçleri de aynı portal mantığıyla kurgulanabilir.",
      },
    ],
    relatedServices: ["integrations", "crm", "web-saas"],
    relatedPosts: ["clean-architecture-net"],
  },

  {
    serviceSlug: "b2c",
    urlSlug: "e-ticaret-yazilimi-gelistirme",
    metaTitle: "Özel E-Ticaret ve B2C Platform Geliştirme",
    metaDescription:
      "Özel e-ticaret yazılımı ve B2C platform geliştirme: katalog, sepet, ödeme, üyelik, sadakat ve kampanya; web ve mobilde tutarlı müşteri deneyimi. MIRVATE.",
    keywords: [
      "e-ticaret yazılımı geliştirme",
      "özel e-ticaret sitesi",
      "B2C platform geliştirme",
      "üyelik ve sadakat sistemi",
      "headless e-ticaret",
    ],
    h1: "Özel E-Ticaret ve B2C Platform Geliştirme",
    lead: "Hazır e-ticaret altyapılarının sınırına geldiğinizde; katalog, sepet, ödeme, üyelik ve kampanya kurgusunu markanıza özel olarak geliştiriyoruz. Web ve mobilde aynı müşteri deneyimini sunarız.",
    sections: [
      {
        heading: "Özel e-ticaret ne zaman gerekir?",
        paragraphs: [
          "Hazır e-ticaret paketleri birçok mağaza için hızlı ve uygun maliyetli bir çözümdür. Özel geliştirme şu durumlarda öne çıkar:",
        ],
        bullets: [
          "Ürün yapınız (konfigüre edilebilir ürünler, abonelik, kiralama, randevu) standart kalıplara uymuyorsa.",
          "Kampanya, sadakat veya fiyatlandırma kurallarınız eklentilerle yönetilemeyecek kadar özelse.",
          "Mağaza, mobil uygulama ve fiziksel satış noktası aynı müşteri ve stok verisini paylaşmalıysa.",
          "Trafik arttıkça performans ve altyapı kontrolü kritik hale geliyorsa.",
        ],
      },
      {
        heading: "Platform bileşenleri",
        bullets: [
          "Katalog, arama ve filtreleme",
          "Sepet, ödeme ve sipariş yönetimi",
          "Üyelik, adres ve sipariş geçmişi",
          "Kupon, kampanya ve sadakat puanı kurguları",
          "Kargo, fatura ve stok entegrasyonları",
          "Yönetim paneli ve satış analitiği",
        ],
      },
      {
        heading: "Performans ve arama motoru görünürlüğü",
        paragraphs: [
          "B2C’de sayfa hızı doğrudan dönüşümü etkiler. Next.js ile sunucu tarafı render, önbellekleme ve görsel optimizasyonu kullanarak hızlı ve arama motoru dostu vitrinler kurarız. Ürün sayfalarında yapılandırılmış veri ve doğru meta yapısı baştan planlanır.",
          "Vitrin ile iş mantığını ayıran (headless) bir mimari, aynı backend’i web, mobil uygulama ve diğer satış kanallarında kullanmanızı sağlar.",
        ],
      },
    ],
    deliverables: [
      "Web vitrini ve müşteri hesabı",
      "Ödeme, kargo ve fatura entegrasyonları",
      "Kampanya ve sadakat kurguları",
      "Yönetim paneli ve raporlama",
      "Opsiyonel: aynı backend’e bağlı mobil uygulama",
    ],
    technologies: [
      "Next.js",
      "React Native",
      "ASP.NET Core",
      "PostgreSQL",
      "Ödeme ağ geçitleri",
      "Headless mimari",
    ],
    faqs: [
      {
        question: "Hazır e-ticaret altyapısından geçiş yapabilir miyiz?",
        answer:
          "Evet. Ürün, müşteri ve sipariş verilerini taşıyarak, URL yapısını ve arama motoru sıralamalarını koruyacak yönlendirmelerle kontrollü bir geçiş planlarız.",
      },
      {
        question: "Mobil uygulama da gerekiyor mu?",
        answer:
          "Zorunlu değil. Mobil uyumlu bir web vitrini çoğu başlangıç için yeterlidir. Sadakat, bildirim veya tekrar satın alma önemliyse aynı backend’e bağlı mobil uygulama eklenebilir.",
      },
      {
        question: "Hangi ödeme sistemleriyle çalışıyorsunuz?",
        answer:
          "Stripe, İyzico ve benzeri ödeme ağ geçitleriyle entegrasyon kuruyoruz. Seçim, hedef pazar ve iş modelinize göre birlikte yapılır.",
      },
      {
        question: "Yüksek trafik dönemlerinde site yavaşlar mı?",
        answer:
          "Önbellekleme, ölçeklenebilir altyapı ve yük testleriyle kampanya dönemlerine hazırlık yaparız. Beklenen trafik profilini kapsamda birlikte değerlendiririz.",
      },
    ],
    relatedServices: ["payments", "mobile", "web-saas"],
    relatedPosts: ["react-native-performance"],
  },

  {
    serviceSlug: "payments",
    urlSlug: "odeme-sistemi-entegrasyonu",
    metaTitle: "Ödeme Sistemi Entegrasyonu ve FinTek Yazılım",
    metaDescription:
      "Stripe, İyzico ve benzeri ödeme ağ geçitleriyle güvenli ödeme entegrasyonu: tahsilat, abonelik, iade, mutabakat ve faturalama altyapısı. MIRVATE.",
    keywords: [
      "ödeme sistemi entegrasyonu",
      "sanal POS entegrasyonu",
      "İyzico entegrasyonu",
      "Stripe entegrasyonu",
      "abonelik ödeme sistemi",
    ],
    h1: "Ödeme Sistemi Entegrasyonu ve FinTek Yazılım",
    lead: "Tek seferlik tahsilattan aboneliğe, iadeden mutabakata kadar ödeme akışlarınızı güvenli ve izlenebilir şekilde kuruyoruz. Ödeme altyapısını ürününüzün geri kalanıyla birlikte tasarlarız.",
    sections: [
      {
        heading: "Hangi ödeme senaryolarını kuruyoruz?",
        bullets: [
          "Kart ile tek seferlik tahsilat ve 3D Secure akışları",
          "Abonelik, deneme süresi ve plan değişikliği",
          "Kayıtlı kart ve tekrarlayan ödemeler",
          "Kısmi / tam iade ve iptal süreçleri",
          "Pazar yeri senaryolarında alt üye işyeri ve ödeme bölüştürme",
          "Fatura oluşturma ve muhasebe entegrasyonu",
        ],
      },
      {
        heading: "Güvenilirlik: ödeme akışında hata payı yok",
        paragraphs: [
          "Ödeme sistemlerinde en kritik konu, ağ kesintisi veya zaman aşımında bile çift tahsilat ya da kayıp sipariş oluşmamasıdır. İdempotent istekler, webhook doğrulaması ve olay tabanlı durum yönetimiyle her ödemenin son durumunu güvenle izleriz.",
          "Ödeme sağlayıcısı ile kendi kayıtlarınız arasındaki farkları yakalayan mutabakat süreçleri kurarak finans ekibinin elle kontrol yükünü azaltırız.",
        ],
      },
      {
        heading: "Güvenlik ve uyumluluk",
        paragraphs: [
          "Kart verisini kendi sunucularınızda tutmadan, ödeme sağlayıcısının güvenli bileşenleri ve tokenizasyon ile çalışırız. Bu yaklaşım, PCI DSS kapsamını daraltır ve güvenlik riskini azaltır. Yasal ve sağlayıcıya özgü gereksinimleri proje başında birlikte değerlendiririz.",
        ],
      },
    ],
    deliverables: [
      "Ödeme akışı tasarımı ve durum modeli",
      "Ödeme sağlayıcısı entegrasyonu (tahsilat, iade, abonelik)",
      "Webhook işleme ve mutabakat altyapısı",
      "Faturalama / muhasebe entegrasyonu",
      "Test senaryoları ve izleme",
    ],
    technologies: [
      "Stripe",
      "İyzico",
      "ASP.NET Core",
      "PostgreSQL",
      "Webhook",
      "RabbitMQ",
    ],
    faqs: [
      {
        question: "Hangi ödeme sağlayıcısını seçmeliyiz?",
        answer:
          "Hedef pazar, para birimleri, iş modeli (tek seferlik, abonelik, pazar yeri) ve komisyon yapısına göre değişir. Seçenekleri ihtiyaçlarınıza göre karşılaştırıp birlikte karar veririz.",
      },
      {
        question: "Kart bilgileri bizim sunucumuzda tutulur mu?",
        answer:
          "Hayır. Kart verisini ödeme sağlayıcısının güvenli bileşenleri üzerinden alır, yalnızca token ile çalışırız. Böylece hassas veri sizin sistemlerinizde saklanmaz.",
      },
      {
        question: "Mevcut sistemimize abonelik ekleyebilir misiniz?",
        answer:
          "Evet. Mevcut kullanıcı ve ürün yapınızı inceleyip planlar, deneme süresi, yenileme ve başarısız ödeme senaryolarını kapsayan bir abonelik altyapısı ekleriz.",
      },
      {
        question: "Birden fazla ödeme sağlayıcısı kullanılabilir mi?",
        answer:
          "Evet. Ödeme katmanını sağlayıcıdan bağımsız tasarlayarak birden fazla sağlayıcıyı birlikte kullanmak veya ileride sağlayıcı değiştirmek mümkün olur.",
      },
    ],
    relatedServices: ["backend-api", "b2c", "integrations"],
    relatedPosts: ["clean-architecture-net"],
  },

  {
    serviceSlug: "cloud-devops",
    urlSlug: "bulut-devops-hizmetleri",
    metaTitle: "Bulut ve DevOps Hizmetleri (Docker, Kubernetes, CI/CD)",
    metaDescription:
      "Docker, Kubernetes ve CI/CD ile güvenilir dağıtım altyapısı: otomatik test ve yayın, ortam yönetimi, izleme ve gözlemlenebilirlik. MIRVATE ile bulut ve DevOps.",
    keywords: [
      "DevOps hizmetleri",
      "bulut altyapı kurulumu",
      "Kubernetes danışmanlığı",
      "CI/CD kurulumu",
      "Docker altyapısı",
    ],
    h1: "Bulut ve DevOps Hizmetleri",
    lead: "Kodun geliştirici bilgisayarından canlı ortama güvenle ve tekrarlanabilir şekilde ulaşması için dağıtım hatlarını, altyapıyı ve izleme sistemlerini kuruyoruz.",
    sections: [
      {
        heading: "DevOps tarafında neler yapıyoruz?",
        bullets: [
          "Uygulamaların Docker ile konteynerleştirilmesi",
          "CI/CD hatları: otomatik derleme, test ve yayın",
          "Kubernetes veya sade konteyner altyapısı kurulumu",
          "Test, ön üretim ve canlı ortamların ayrıştırılması",
          "Gizli anahtar ve yapılandırma yönetimi",
          "Yedekleme ve felaket kurtarma planı",
        ],
      },
      {
        heading: "İhtiyaca göre doğru altyapı",
        paragraphs: [
          "Her proje için Kubernetes gerekmez. Küçük ve orta ölçekli ürünlerde tek sunucuda Docker Compose veya yönetilen bir platform çoğu zaman daha verimli ve ucuzdur. Ölçek, ekip yapısı ve erişilebilirlik hedefleri gerektirdiğinde orkestrasyona geçeriz.",
          "Altyapıyı kod olarak tanımlayarak ortamların tekrar üretilebilir olmasını sağlarız; böylece bir sunucunun nasıl kurulduğu tek bir kişinin hafızasına bağlı kalmaz.",
        ],
      },
      {
        heading: "Gözlemlenebilirlik ve güvenli yayın",
        paragraphs: [
          "Metrik, log ve iz (trace) toplayan bir gözlemlenebilirlik altyapısıyla sorunları kullanıcılar fark etmeden yakalarız. Uyarı kuralları gerçek iş etkisine göre tanımlanır.",
          "Kademeli yayın ve hızlı geri alma stratejileriyle yeni sürümlerin riskini azaltır, kesintisiz dağıtımı hedefleriz.",
        ],
      },
    ],
    deliverables: [
      "Dockerfile ve konteyner yapılandırmaları",
      "CI/CD hattı (derleme, test, yayın)",
      "Ortam yapılandırması ve gizli anahtar yönetimi",
      "İzleme, loglama ve uyarı kurulumu",
      "Altyapı ve operasyon dokümantasyonu",
    ],
    technologies: [
      "Docker",
      "Kubernetes",
      "GitHub Actions",
      "Nginx",
      "Prometheus / Grafana",
      "Linux",
    ],
    faqs: [
      {
        question: "Kubernetes’e ihtiyacımız var mı?",
        answer:
          "Çoğu zaman başlangıçta yok. Trafik, servis sayısı ve erişilebilirlik hedefleri gerektirmiyorsa daha sade bir altyapı hem ucuz hem de yönetimi kolaydır. İhtiyacı birlikte değerlendirip doğru ölçeği öneririz.",
      },
      {
        question: "Mevcut sunucularımızı devralabilir misiniz?",
        answer:
          "Evet. Mevcut altyapıyı inceleyip güvenlik, yedekleme ve dağıtım risklerini raporlar, ardından kademeli bir iyileştirme planı uygularız.",
      },
      {
        question: "Hangi bulut sağlayıcılarıyla çalışıyorsunuz?",
        answer:
          "Konteyner tabanlı yaklaşım sayesinde farklı bulut sağlayıcılarında ve kendi sunucularınızda (VPS / on-premise) çalışabiliriz. Seçimi maliyet, veri konumu ve ihtiyaçlara göre birlikte yaparız.",
      },
      {
        question: "Yalnızca CI/CD kurulumu yaptırabilir miyim?",
        answer:
          "Evet. Mevcut projeniz için yalnızca otomatik derleme, test ve yayın hattının kurulması ayrı bir iş olarak alınabilir.",
      },
    ],
    relatedServices: ["backend-api", "web-saas", "integrations"],
    relatedPosts: ["kubernetes-observability"],
  },

  {
    serviceSlug: "integrations",
    urlSlug: "sistem-entegrasyonu-otomasyon",
    metaTitle: "Sistem Entegrasyonu ve İş Süreci Otomasyonu",
    metaDescription:
      "ERP, muhasebe, e-ticaret, ödeme ve pazarlama araçları arasında API ve olay tabanlı sistem entegrasyonu; tekrarlayan işler için iş süreci otomasyonu. MIRVATE.",
    keywords: [
      "sistem entegrasyonu",
      "ERP entegrasyonu",
      "API entegrasyonu",
      "iş süreci otomasyonu",
      "muhasebe entegrasyonu",
    ],
    h1: "Sistem Entegrasyonu ve Otomasyon",
    lead: "Kullandığınız sistemler birbiriyle konuşmuyorsa ekibiniz veri taşıyıcıya dönüşür. ERP, muhasebe, e-ticaret, ödeme ve pazarlama araçları arasında güvenilir veri köprüleri kurarak tekrarlayan işleri otomatikleştiriyoruz.",
    sections: [
      {
        heading: "Entegrasyon ihtiyacının işaretleri",
        bullets: [
          "Siparişler, faturalar veya stok bilgileri sistemler arasında elle aktarılıyorsa",
          "Aynı müşteri bilgisi birden fazla yerde farklı tutuluyorsa",
          "Raporlar için her ay birden çok kaynaktan veri derleniyorsa",
          "Bir sistemdeki gecikme veya hata diğerlerine sessizce yayılıyorsa",
        ],
      },
      {
        heading: "Nasıl entegre ediyoruz?",
        paragraphs: [
          "Her sistemin sunduğu imkanlara göre REST/SOAP API’ler, webhook’lar veya dosya tabanlı aktarımlar kullanırız. Birden fazla sistemin birlikte çalıştığı senaryolarda RabbitMQ gibi mesajlaşma araçlarıyla olay tabanlı bir yapı kurarak sistemleri birbirine sıkı sıkıya bağlamaktan kaçınırız.",
          "Hata durumları baştan tasarlanır: yeniden deneme, sıraya alma, çift kayıt önleme ve başarısız işlemlerin görünür biçimde raporlanması.",
        ],
      },
      {
        heading: "İş süreci otomasyonu",
        paragraphs: [
          "Entegrasyon kurulduktan sonra, tekrarlayan iş adımlarını otomatikleştirmek kolaylaşır: sipariş onayında fatura oluşturma, stok eşiğinde bildirim, ödeme gecikmesinde hatırlatma gibi. Otomasyon kurallarını ekibinizin gerçek iş akışına göre birlikte tanımlarız.",
        ],
      },
    ],
    deliverables: [
      "Sistem ve veri akış haritası",
      "Entegrasyon servisleri ve API bağlantıları",
      "Hata yönetimi, yeniden deneme ve izleme",
      "Otomasyon kuralları ve bildirimler",
      "Entegrasyon dokümantasyonu",
    ],
    technologies: [
      "RabbitMQ",
      "REST / SOAP",
      "Webhook",
      "ASP.NET Core",
      "Background jobs",
      "ERP / Muhasebe",
    ],
    faqs: [
      {
        question: "Hangi ERP ve muhasebe programlarıyla entegrasyon yapabilirsiniz?",
        answer:
          "Entegrasyon, sistemin sunduğu API, veritabanı erişimi veya veri aktarım yöntemlerine bağlıdır. Kullandığınız sistemleri keşif aşamasında inceleyip uygulanabilir yöntemi birlikte belirleriz.",
      },
      {
        question: "Entegrasyon bozulursa ne olur?",
        answer:
          "Başarısız işlemler kaybolmaz; sıraya alınır, yeniden denenir ve gerektiğinde ilgili kişilere bildirilir. İzleme panelleriyle entegrasyonların durumu görünür tutulur.",
      },
      {
        question: "API’si olmayan bir sistemle entegrasyon mümkün mü?",
        answer:
          "Çoğu durumda dosya aktarımı, veritabanı görünümü veya e-posta tabanlı yöntemlerle çözüm üretilebilir. Güvenlik ve bakım açısından en uygun yolu birlikte değerlendiririz.",
      },
      {
        question: "Hazır otomasyon araçları yerine neden özel entegrasyon?",
        answer:
          "Basit akışlar için hazır araçlar yeterli olabilir. İşlem hacmi, iş kurallarının karmaşıklığı veya hata yönetimi gereksinimi arttığında özel entegrasyon daha güvenilir ve öngörülebilir maliyetli olur.",
      },
    ],
    relatedServices: ["backend-api", "crm", "b2b"],
    relatedPosts: ["clean-architecture-net", "kubernetes-observability"],
  },

  {
    serviceSlug: "product-assembly",
    urlSlug: "elektronik-urun-montaji",
    metaTitle: "Elektronik Ürün Montajı ve Entegrasyonu",
    metaDescription:
      "Elektronik kartların mekanik parçalar, kablolama ve kullanıcı arayüzüyle birleştirilmesi: montaj planı, kablo demeti, fonksiyonel test ve kalite kontrol. MIRVATE.",
    keywords: [
      "elektronik ürün montajı",
      "elektronik montaj",
      "kablo demeti montajı",
      "prototip montajı",
      "fonksiyonel test",
    ],
    h1: "Elektronik Ürün Montajı",
    lead: "Dizgisi tamamlanmış elektronik kartları; kutu, kablolama, ekran, buton ve konnektörlerle çalışan bir ürüne dönüştürüyoruz. Montaj sırasını, test adımlarını ve kalite kontrolünü kapsamla birlikte planlarız.",
    sections: [
      {
        heading: "Montaj kapsamı",
        bullets: [
          "Kartların mekanik kutuya veya şasiye yerleştirilmesi",
          "Kablo demetleri ve konnektör bağlantıları",
          "Ekran, buton, sensör ve kullanıcı arayüzü bileşenlerinin entegrasyonu",
          "Firmware yükleme ve cihaz yapılandırması",
          "Fonksiyonel test ve kalite kontrol",
          "Etiketleme ve paketleme hazırlığı",
        ],
      },
      {
        heading: "Montaja uygun tasarım",
        paragraphs: [
          "Montaj maliyetinin ve hata oranının büyük kısmı tasarım aşamasında belirlenir. Kartı ve mekanik yapıyı tasarlarken konnektör yerleşimini, kablo yollarını, montaj sırasını ve servis erişimini de hesaba katarız (DFA).",
          "Kartı tasarlayan, firmware’i yazan ve montajı planlayan ekibin aynı olması; parçaların birbirine uymaması gibi sürprizleri prototip aşamasında yakalamayı sağlar.",
        ],
      },
      {
        heading: "Test ve kalite kontrol",
        paragraphs: [
          "Her ürün için fonksiyonel test adımlarını ve kabul kriterlerini birlikte tanımlarız. Gerektiğinde test düzenekleri ve test yazılımı hazırlayarak üretilen her cihazın aynı kontrollerden geçmesini sağlarız. Montaj ve test notları, sonraki revizyonlar için geri bildirim olarak kullanılır.",
        ],
      },
    ],
    deliverables: [
      "Montaj talimatı ve montaj sırası",
      "Kablo demeti ve bağlantı dokümantasyonu",
      "Montajı tamamlanmış prototip veya düşük adetli ürün",
      "Fonksiyonel test prosedürü ve test sonuçları",
      "Revizyon ve iyileştirme önerileri",
    ],
    technologies: [
      "Mekanik entegrasyon",
      "Kablo demeti",
      "Firmware yükleme",
      "Fonksiyonel test",
      "DFA",
      "Kalite kontrol",
    ],
    faqs: [
      {
        question: "Kartları başka bir firmada tasarlattık, montajını yapabilir misiniz?",
        answer:
          "Evet. Mevcut kart ve mekanik dokümantasyonu inceleyip montaj planını çıkarırız. Montajı zorlaştıran noktalar varsa revizyon önerilerimizi paylaşırız.",
      },
      {
        question: "Prototip ve düşük adetli montaj yapıyor musunuz?",
        answer:
          "Evet. Prototip ve düşük adetli montaj, ürün doğrulama aşamasında sık ihtiyaç duyulan bir adımdır. Adet ve zamanlama projeye göre planlanır.",
      },
      {
        question: "Mekanik kutu tasarımı da dahil mi?",
        answer:
          "Kutu ve mekanik parça ihtiyacını kapsamda birlikte değerlendiririz. Mekanik tasarım ve üretim gerektiğinde ilgili ortaklarla koordinasyon sağlanır.",
      },
      {
        question: "Montaj sonrası test nasıl yapılır?",
        answer:
          "Birlikte tanımladığımız fonksiyonel test adımları her cihaza uygulanır. Gerekirse test sürecini hızlandırmak için test düzeneği ve test yazılımı hazırlanır.",
      },
    ],
    relatedServices: ["pcb-assembly", "electronics-design", "product-rd"],
    relatedPosts: ["pcb-tasarim-sureci"],
  },

  {
    serviceSlug: "engineering-consulting",
    urlSlug: "muhendislik-danismanligi",
    metaTitle: "Elektronik ve Yazılım Mühendislik Danışmanlığı",
    metaDescription:
      "Mevcut elektronik kart, firmware veya yazılım mimarinizin teknik değerlendirmesi: fizibilite, tasarım incelemesi, maliyet ve üretime hazırlık, iyileştirme yol haritası. MIRVATE.",
    keywords: [
      "mühendislik danışmanlığı",
      "elektronik tasarım danışmanlığı",
      "teknik fizibilite",
      "PCB tasarım incelemesi",
      "yazılım mimarisi danışmanlığı",
    ],
    h1: "Mühendislik Danışmanlığı",
    lead: "Mevcut ürününüzün elektronik, firmware veya yazılım tarafını bağımsız bir gözle inceliyor; riskleri, maliyet iyileştirme fırsatlarını ve üretime hazırlık durumunu netleştiriyoruz.",
    sections: [
      {
        heading: "Hangi durumlarda danışmanlık alınır?",
        bullets: [
          "Yeni bir ürüne başlamadan önce teknik fizibilite ve yaklaşım seçimi",
          "Prototipte çözülemeyen kararsızlık, ısınma veya haberleşme sorunları",
          "Seri üretime geçmeden önce tasarım ve maliyet incelemesi",
          "Tedarik sorunu yaşanan bileşenler için alternatif arayışı",
          "Devralınan bir kod tabanının veya donanımın durumunu anlama",
        ],
      },
      {
        heading: "Değerlendirme süreci",
        paragraphs: [
          "Önce ürünün hedeflerini ve mevcut durumunu dinleriz. Ardından şema, PCB, firmware veya yazılım mimarisini inceler; gerekiyorsa ölçüm ve testlerle bulguları doğrularız.",
          "Sonuçta somut bulgular, önceliklendirilmiş riskler ve uygulanabilir öneriler içeren bir rapor paylaşırız. Önerilerin uygulanmasını isterseniz kendi ekibinizle veya bizimle devam edebilirsiniz.",
        ],
      },
      {
        heading: "Yazılım ve donanımı birlikte değerlendirmek",
        paragraphs: [
          "Birçok sorun donanım ile yazılımın kesiştiği yerde ortaya çıkar: güç tüketimi, zamanlama, haberleşme hataları gibi. Hem elektronik hem de yazılım tarafında deneyimli bir ekip olarak sorunu tek bir katmana yüklemeden, sistem bütününde ele alırız.",
        ],
      },
    ],
    deliverables: [
      "Teknik inceleme raporu ve bulgular",
      "Önceliklendirilmiş risk listesi",
      "Maliyet ve üretime hazırlık önerileri",
      "Alternatif bileşen veya mimari önerileri",
      "İyileştirme yol haritası",
    ],
    technologies: [
      "Şema / PCB incelemesi",
      "Firmware incelemesi",
      "Yazılım mimarisi",
      "Ölçüm ve test",
      "DFM / DFA",
      "Fizibilite",
    ],
    faqs: [
      {
        question: "Danışmanlık sonrasında geliştirmeyi de üstlenir misiniz?",
        answer:
          "İsterseniz evet. Ancak zorunlu değildir; rapordaki önerileri kendi ekibinizle veya başka bir ekiple de uygulayabilirsiniz.",
      },
      {
        question: "İnceleme için hangi dokümanlar gerekir?",
        answer:
          "Elinizde ne varsa onunla başlarız: şema ve PCB dosyaları, BOM, firmware veya yazılım kaynak kodu, test sonuçları ve bilinen sorunların listesi. Eksikleri ilk görüşmede birlikte belirleriz.",
      },
      {
        question: "Gizlilik nasıl sağlanıyor?",
        answer:
          "İnceleme öncesinde karşılıklı gizlilik sözleşmesi (NDA) imzalayabiliriz. Paylaşılan tasarım ve kaynak kodlar yalnızca inceleme amacıyla kullanılır.",
      },
      {
        question: "Sadece yazılım veya sadece donanım için danışmanlık alabilir miyim?",
        answer:
          "Evet. Kapsamı ihtiyacınıza göre yalnızca elektronik, yalnızca firmware veya yalnızca yazılım mimarisiyle sınırlandırabiliriz.",
      },
    ],
    relatedServices: ["electronics-design", "embedded-software", "product-rd"],
    relatedPosts: ["stm32-esp32-secimi", "pcb-tasarim-sureci"],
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
