import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { getPostBySlug } from "@/features/insights/lib/posts";
import {
  SERVICE_PAGES,
  getServicePageByUrlSlug,
  getServiceDetailPath,
} from "@/features/services/content";
import { SERVICES } from "@/lib/constants";
import {
  breadcrumbJsonLd,
  createPageMetadata,
  faqJsonLd,
  serviceJsonLd,
  webPageJsonLd,
} from "@/lib/metadata";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return SERVICE_PAGES.map((p) => ({ slug: p.urlSlug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const page = getServicePageByUrlSlug(slug);
  if (!page) return {};
  return createPageMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: `/services/${page.urlSlug}`,
    keywords: page.keywords,
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const page = getServicePageByUrlSlug(slug);
  if (!page) notFound();

  const service = SERVICES.find((s) => s.slug === page.serviceSlug);
  if (!service) notFound();

  const path = `/services/${page.urlSlug}`;

  const relatedServices = page.relatedServices
    .map((serviceSlug) => {
      const item = SERVICES.find((s) => s.slug === serviceSlug);
      if (!item) return null;
      return {
        title: item.title,
        description: item.description,
        href: getServiceDetailPath(serviceSlug) ?? `/services#${serviceSlug}`,
      };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  const relatedPosts = page.relatedPosts
    .map((postSlug) => getPostBySlug(postSlug))
    .filter((post): post is NonNullable<typeof post> => post !== undefined);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Ana Sayfa", path: "/" },
            { name: "Hizmetler", path: "/services" },
            { name: page.h1, path },
          ]),
          webPageJsonLd({
            title: page.h1,
            description: page.metaDescription,
            path,
          }),
          serviceJsonLd({
            name: page.h1,
            description: page.metaDescription,
            path,
            serviceType: service.title,
          }),
          faqJsonLd(page.faqs),
        ]}
      />

      <section className="bg-surface-container-lowest py-16 md:py-24">
        <Container>
          <nav
            aria-label="Sayfa yolu"
            className="font-[family-name:var(--font-mono)] text-xs text-on-surface-variant"
          >
            <Link href="/" className="hover:text-primary">
              Ana Sayfa
            </Link>
            <span className="mx-2" aria-hidden>
              /
            </span>
            <Link href="/services" className="hover:text-primary">
              Hizmetler
            </Link>
            <span className="mx-2" aria-hidden>
              /
            </span>
            <span className="text-on-surface">{page.h1}</span>
          </nav>

          <span className="mt-6 block font-[family-name:var(--font-mono)] text-xs font-medium uppercase tracking-widest text-primary">
            {service.meta}
          </span>
          <h1 className="mt-2 max-w-4xl font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-on-surface md:text-6xl">
            {page.h1}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-on-surface-variant">
            {page.lead}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={`/contact?type=${page.serviceSlug}`}>
              Bu hizmet için görüşme talep edin
            </Button>
            <Button href="/services" variant="ghost">
              Tüm hizmetler
            </Button>
          </div>
        </Container>
      </section>

      <section className="bg-surface py-16 md:py-20">
        <Container className="max-w-4xl">
          <div className="space-y-12">
            {page.sections.map((section) => (
              <div key={section.heading}>
                <h2 className="font-[family-name:var(--font-headline)] text-2xl font-semibold tracking-tight text-on-surface md:text-3xl">
                  {section.heading}
                </h2>
                {section.paragraphs?.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-4 text-[16px] leading-7 text-on-surface-variant"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets ? (
                  <ul className="mt-4 space-y-2 text-[16px] leading-7 text-on-surface-variant">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="ml-5 list-disc">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-white/5 bg-surface-container p-6">
              <h2 className="font-[family-name:var(--font-headline)] text-xl font-semibold text-on-surface">
                Çıktılar
              </h2>
              <ul className="mt-4 space-y-2 text-[15px] leading-6 text-on-surface-variant">
                {page.deliverables.map((item) => (
                  <li key={item} className="ml-5 list-disc">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-white/5 bg-surface-container p-6">
              <h2 className="font-[family-name:var(--font-headline)] text-xl font-semibold text-on-surface">
                Kullandığımız teknolojiler
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {page.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded bg-surface-container-lowest px-2 py-1 font-[family-name:var(--font-mono)] text-xs text-primary-fixed"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section
        className="bg-surface-container-lowest py-16 md:py-20"
        aria-labelledby="service-faq-heading"
      >
        <Container className="max-w-3xl">
          <h2
            id="service-faq-heading"
            className="font-[family-name:var(--font-headline)] text-3xl font-bold tracking-tight text-on-surface"
          >
            Sık sorulan sorular
          </h2>
          <div className="mt-8 space-y-3">
            {page.faqs.map((item) => (
              <details
                key={item.question}
                className="group rounded-xl border border-white/5 bg-surface-container-low open:bg-surface-container"
              >
                <summary className="cursor-pointer list-none px-5 py-4 font-[family-name:var(--font-headline)] text-base font-semibold text-on-surface marker:content-none [&::-webkit-details-marker]:hidden">
                  <span className="flex items-center justify-between gap-4">
                    {item.question}
                    <span
                      className="text-primary transition group-open:rotate-45"
                      aria-hidden
                    >
                      +
                    </span>
                  </span>
                </summary>
                <p className="border-t border-white/5 px-5 py-4 text-[14px] leading-6 text-on-surface-variant">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {relatedServices.length > 0 || relatedPosts.length > 0 ? (
        <section className="bg-surface py-16 md:py-20">
          <Container>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
              {relatedServices.length > 0 ? (
                <div>
                  <h2 className="font-[family-name:var(--font-headline)] text-2xl font-semibold text-on-surface">
                    İlgili hizmetler
                  </h2>
                  <ul className="mt-5 space-y-4">
                    {relatedServices.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="font-[family-name:var(--font-headline)] text-lg font-semibold text-primary hover:underline"
                        >
                          {item.title}
                        </Link>
                        <p className="mt-1 text-[14px] leading-6 text-on-surface-variant">
                          {item.description}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {relatedPosts.length > 0 ? (
                <div>
                  <h2 className="font-[family-name:var(--font-headline)] text-2xl font-semibold text-on-surface">
                    Mühendislik notlarımız
                  </h2>
                  <ul className="mt-5 space-y-4">
                    {relatedPosts.map((post) => (
                      <li key={post.slug}>
                        <Link
                          href={`/insights/${post.slug}`}
                          className="font-[family-name:var(--font-headline)] text-lg font-semibold text-primary hover:underline"
                        >
                          {post.title}
                        </Link>
                        <p className="mt-1 text-[14px] leading-6 text-on-surface-variant">
                          {post.description}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </Container>
        </section>
      ) : null}

      <section className="bg-surface-container-lowest py-16 md:py-20">
        <Container className="max-w-3xl text-center">
          <h2 className="font-[family-name:var(--font-headline)] text-3xl font-bold tracking-tight text-on-surface">
            Projenizi konuşalım
          </h2>
          <p className="mt-3 text-[16px] leading-7 text-on-surface-variant">
            İhtiyacınızı kısaca paylaşın; ilk teknik değerlendirmeyi birlikte
            yapalım.
          </p>
          <div className="mt-6 flex justify-center">
            <Button href={`/contact?type=${page.serviceSlug}`}>
              Görüşme talep edin
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
