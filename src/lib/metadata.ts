import type { Metadata } from "next";
import { SITE, SERVICES, SEO_KEYWORDS } from "./constants";
import { getServiceDetailPath } from "@/features/services/content";

const DEFAULT_OG_PATH = "/opengraph-image";

/** Detay sayfası varsa onu, yoksa `/services#slug` bağlantısını döndürür. */
function servicePath(serviceSlug: string) {
  return getServiceDetailPath(serviceSlug) ?? `/services#${serviceSlug}`;
}

/** Service şeması `@id` değeri; detay sayfası varsa `#service` ile biter. */
function serviceSchemaId(serviceSlug: string) {
  const detail = getServiceDetailPath(serviceSlug);
  return detail ? `${detail}#service` : `/services#${serviceSlug}`;
}

type PageMetaInput = {
  title: string;
  description: string;
  path?: string;
  noIndex?: boolean;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  images?: string[];
};

export function absoluteUrl(path = "") {
  const base = SITE.url.replace(/\/$/, "");
  if (!path || path === "/") return base;
  if (path.startsWith("http")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalized}`;
}

function mergeKeywords(extra?: string[]) {
  const merged = [...SEO_KEYWORDS, ...(extra ?? [])];
  return Array.from(new Set(merged.map((k) => k.trim()).filter(Boolean)));
}

export function createPageMetadata({
  title,
  description,
  path = "",
  noIndex = false,
  keywords,
  type = "website",
  publishedTime,
  modifiedTime,
  authors,
  images,
}: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  const isHome = path === "/" || path === "";
  const fullTitle = isHome ? `${SITE.name} — ${title}` : `${title} | ${SITE.name}`;
  const ogImages = (images?.length ? images : [DEFAULT_OG_PATH]).map((src) => ({
    url: absoluteUrl(src),
    width: 1200,
    height: 630,
    alt: `${SITE.name} — Özel yazılım geliştirme`,
  }));

  return {
    // Ana sayfa absolute; diğerleri layout template (`%s | MIRVATE`) ile birleşir
    title: isHome ? { absolute: fullTitle } : title,
    description,
    keywords: mergeKeywords(keywords),
    authors: authors?.map((name) => ({ name })) ?? [{ name: SITE.name }],
    creator: SITE.name,
    publisher: SITE.name,
    category: "technology",
    alternates: {
      canonical: url,
      languages: {
        "tr-TR": url,
        "x-default": url,
      },
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE.name,
      locale: SITE.locale,
      type,
      images: ogImages,
      ...(type === "article"
        ? {
            publishedTime,
            modifiedTime: modifiedTime ?? publishedTime,
            authors: authors ?? [SITE.name],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ogImages.map((img) => img.url),
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          googleBot: { index: false, follow: false },
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  };
}

export function organizationJsonLd() {
  const primaryServices = SERVICES.slice(0, 6);

  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": absoluteUrl("/#organization"),
    name: SITE.name,
    legalName: SITE.name,
    url: SITE.url,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/images/mirvate-logo-v2.png"),
    },
    image: absoluteUrl("/opengraph-image"),
    description: SITE.description,
    email: SITE.email,
    slogan: SITE.tagline,
    areaServed: [
      { "@type": "Country", name: "Turkey" },
      "Worldwide",
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: SITE.email,
        telephone: SITE.phoneE164,
        availableLanguage: ["Turkish", "English"],
        url: absoluteUrl("/contact"),
      },
    ],
    knowsAbout: [
      "Özel yazılım geliştirme",
      "Custom software development",
      "Software engineering",
      "Elektronik kart tasarımı",
      "PCB tasarımı",
      "Gömülü yazılım geliştirme",
      "Embedded software",
      "Ürün Ar-Ge",
      "Mobil uygulama geliştirme",
      "Web uygulaması geliştirme",
      "Masaüstü uygulama geliştirme",
      "SaaS geliştirme",
      "Backend API mimarisi",
      "React Native",
      "Next.js",
      "Electron",
      "ASP.NET Core",
      "Cloud & DevOps",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "MIRVATE Mühendislik Hizmetleri",
      itemListElement: primaryServices.map((service, index) => ({
        "@type": "Offer",
        position: index + 1,
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.description,
          url: absoluteUrl(servicePath(service.slug)),
          provider: { "@id": absoluteUrl("/#organization") },
          areaServed: "TR",
          serviceType: service.title,
        },
      })),
    },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absoluteUrl("/#website"),
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    inLanguage: "tr-TR",
    publisher: { "@id": absoluteUrl("/#organization") },
  };
}

export function webPageJsonLd(input: {
  title: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": absoluteUrl(`${input.path}#webpage`),
    url: absoluteUrl(input.path),
    name: input.title,
    description: input.description,
    isPartOf: { "@id": absoluteUrl("/#website") },
    about: { "@id": absoluteUrl("/#organization") },
    inLanguage: "tr-TR",
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function servicesJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": absoluteUrl("/services#service-list"),
    name: "MIRVATE Yazılım ve Elektronik Hizmetleri",
    description:
      "Özel yazılım, gömülü sistem, elektronik kart, PCB ve ürün Ar-Ge hizmetleri.",
    numberOfItems: SERVICES.length,
    itemListElement: SERVICES.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        "@id": absoluteUrl(serviceSchemaId(service.slug)),
        name: service.title,
        description: service.description,
        url: absoluteUrl(servicePath(service.slug)),
        provider: { "@id": absoluteUrl("/#organization") },
        areaServed: "TR",
        serviceType: service.title,
      },
    })),
  };
}

/** Tek hizmet detay sayfası için Service şeması (`servicesJsonLd` ile aynı @id). */
export function serviceJsonLd(input: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": absoluteUrl(`${input.path}#service`),
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    provider: { "@id": absoluteUrl("/#organization") },
    areaServed: { "@type": "Country", name: "Turkey" },
    serviceType: input.serviceType,
  };
}

export function articleJsonLd(input: {
  title: string;
  description: string;
  path: string;
  date: string;
  author: string;
  category: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    datePublished: input.date,
    dateModified: input.date,
    author: {
      "@type": "Organization",
      name: input.author,
      url: SITE.url,
    },
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/images/mirvate-logo-v2.png"),
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": absoluteUrl(input.path),
    },
    articleSection: input.category,
    inLanguage: "tr-TR",
    image: absoluteUrl("/opengraph-image"),
  };
}

export function faqJsonLd(
  items: { question: string; answer: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

/** Site genelinde sık sorulan gerçekçi sorular — uydurma metrik yok */
export const HOME_FAQS = [
  {
    question: "MIRVATE ne tür işler yapıyor?",
    answer:
      "Özel yazılım (mobil, web, masaüstü, backend) ile elektronik kart tasarımı, gömülü yazılım ve ürün Ar-Ge’yi bir arada sunuyoruz. Kapsamı ihtiyacınıza göre birlikte seçeriz.",
  },
  {
    question: "Hazır bir ürününüz var mı?",
    answer:
      "Kendi vitrin ürünümüzü satmıyoruz. Farklı firmalar adına yazılım ve elektronik ürün geliştiriyoruz; görünürlük ve markalama sizin tercihinize göre yönetilir.",
  },
  {
    question: "Yalnızca yazılım veya yalnızca elektronik kart da yaptırabilir miyim?",
    answer:
      "Evet. Tek katman (ör. yalnızca mobil uygulama veya yalnızca PCB tasarımı) ya da yazılım + donanımın birlikte olduğu uçtan uca ürün projeleri alıyoruz.",
  },
  {
    question: "Süreç nasıl işliyor?",
    answer:
      "Keşif, mimari, tasarım/prototip, şeffaf sprintler, doğrulama ve teslim adımlarıyla ilerliyoruz. Her aşamada sizinle birlikte karar alırız.",
  },
  {
    question: "Proje talebi nasıl iletilir?",
    answer:
      "İletişim formundan, info@mirvate.com adresinden veya +90 531 205 56 50 numarasına telefon / WhatsApp üzerinden bize ulaşabilirsiniz. İlk teknik fizibilite notlarını mümkün olduğunca hızlı paylaşırız.",
  },
] as const;

export { SEO_KEYWORDS };
