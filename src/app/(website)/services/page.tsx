import Image from "next/image";
import Link from "next/link";
import {
  Cpu,
  Smartphone,
  Cloud,
  Laptop,
  Server,
  CreditCard,
  CloudCog,
  GitBranch,
  Users,
  Briefcase,
  ShoppingBag,
  CircuitBoard,
  Microchip,
  FlaskConical,
  Layers,
  Package,
  Wrench,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { getServiceDetailPath } from "@/features/services/content";
import { SERVICES } from "@/lib/constants";
import {
  breadcrumbJsonLd,
  createPageMetadata,
  servicesJsonLd,
  webPageJsonLd,
} from "@/lib/metadata";
import { cn } from "@/lib/utils";

const iconMap = {
  cpu: Cpu,
  smartphone: Smartphone,
  cloud: Cloud,
  laptop: Laptop,
  server: Server,
  "credit-card": CreditCard,
  "cloud-cog": CloudCog,
  "git-branch": GitBranch,
  users: Users,
  briefcase: Briefcase,
  "shopping-bag": ShoppingBag,
  "circuit-board": CircuitBoard,
  microchip: Microchip,
  flask: FlaskConical,
  layers: Layers,
  package: Package,
  wrench: Wrench,
} as const;

const GROUPS = [
  {
    key: "software" as const,
    label: "Yazılım ve platformlar",
    image: "/images/services-software.jpg",
    imageAlt:
      "Koyu mühendislik ortamında yazılım geliştirme — monitör ışıltısı ve arayüz panelleri",
  },
  {
    key: "electronics" as const,
    label: "Elektronik ve ürün geliştirme",
    image: "/images/services-electronics.jpg",
    imageAlt:
      "PCB ve elektronik kart makro çekimi — bakır izler ve gömülü donanım bileşenleri",
  },
];

export const metadata = createPageMetadata({
  title: "Hizmetler",
  description:
    "Özel yazılım, mobil, web, gömülü yazılım, elektronik kart ve PCB tasarımı. MIRVATE ile uçtan uca mühendislik.",
  path: "/services",
  keywords: [
    "özel yazılım hizmetleri",
    "elektronik kart tasarımı",
    "gömülü yazılım geliştirme",
    "PCB tasarımı",
    "mobil uygulama geliştirme",
    "web uygulaması geliştirme",
    "ürün Ar-Ge",
  ],
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Ana Sayfa", path: "/" },
            { name: "Hizmetler", path: "/services" },
          ]),
          webPageJsonLd({
            title: "Hizmetler",
            description:
              "Özel yazılım, gömülü sistem, elektronik kart ve ürün Ar-Ge hizmetleri.",
            path: "/services",
          }),
          servicesJsonLd(),
        ]}
      />

      <section className="bg-surface-container-lowest py-16 md:py-24">
        <Container>
          <span className="font-[family-name:var(--font-mono)] text-xs font-medium uppercase tracking-widest text-primary">
            Hizmetler
          </span>
          <h1 className="mt-2 max-w-3xl font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-on-surface md:text-6xl">
            Yazılım ve elektronik. Uçtan uca mühendislik.
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-7 text-on-surface-variant">
            Özel yazılım ile elektronik kart, gömülü yazılım ve ürün Ar-Ge’yi tek
            ekiple birleştiriyoruz. Kapsamı ihtiyacınıza göre birlikte seçeriz.
          </p>

          <div className="mt-12 space-y-14">
            {GROUPS.map((group) => {
              const items = SERVICES.filter((s) => s.group === group.key);
              return (
                <div key={group.key}>
                  <div className="mb-6 overflow-hidden rounded-xl border border-outline-variant/30">
                    <div className="relative h-44 w-full md:h-56">
                      <Image
                        src={group.image}
                        alt={group.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 1100px"
                        className="object-cover"
                        priority={group.key === "software"}
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/60 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                        <h2 className="font-[family-name:var(--font-headline)] text-2xl font-semibold text-on-surface md:text-3xl">
                          {group.label}
                        </h2>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-6">
                    {items.map((service) => {
                      const Icon = iconMap[service.icon];
                      const isViolet = service.accent === "violet";
                      const detailPath = getServiceDetailPath(service.slug);
                      return (
                        <article
                          key={service.slug}
                          id={service.slug}
                          className="scroll-mt-28 rounded-xl border border-white/5 bg-surface-container p-6 md:p-8"
                        >
                          <div className="flex flex-col gap-4 md:flex-row md:gap-8">
                            <div
                              className={cn(
                                "flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-surface-container-highest",
                                isViolet
                                  ? "text-secondary"
                                  : "text-primary-container",
                              )}
                            >
                              <Icon className="h-6 w-6" />
                            </div>
                            <div>
                              <h3 className="font-[family-name:var(--font-headline)] text-2xl font-semibold text-on-surface">
                                {service.title}
                              </h3>
                              <p className="mt-1 font-[family-name:var(--font-mono)] text-xs text-primary">
                                {service.meta}
                              </p>
                              <p className="mt-3 max-w-3xl text-on-surface-variant">
                                {service.details}
                              </p>
                              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
                                {detailPath ? (
                                  <Link
                                    href={detailPath}
                                    className="inline-flex text-sm font-semibold text-primary hover:underline"
                                  >
                                    Hizmet detaylarını inceleyin →
                                  </Link>
                                ) : null}
                                <Link
                                  href={`/contact?type=${service.slug}`}
                                  className="inline-flex text-sm font-semibold text-primary-container hover:underline"
                                >
                                  Bu hizmet için görüşme talep edin →
                                </Link>
                              </div>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}
