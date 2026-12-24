import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, getService, services } from "@/lib/data";
import { site, siteUrl } from "@/lib/site";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { Breadcrumbs, CtaBand, FaqList, JsonLd, ProjectCard } from "@/components/ui";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: `/services/${service.slug}`,
    keywords: service.keywords,
  });
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const related = service.relatedProjects
    .map((s) => getProject(s))
    .filter((p) => p !== undefined);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.seoDescription,
    url: `${siteUrl}/services/${service.slug}`,
    provider: { "@type": "Person", name: site.name, url: siteUrl },
    areaServed: "Worldwide",
    offers: {
      "@type": "Offer",
      priceSpecification: {
        "@type": "PriceSpecification",
        description: `Starting price ${service.price}`,
      },
    },
  };

  return (
    <div className="container">
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={faqJsonLd(service.faqs)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.name, path: `/services/${service.slug}` },
        ])}
      />
      <section className="page-hero">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.name, path: `/services/${service.slug}` },
          ]}
        />
        <p className="eyebrow">{service.name}</p>
        <h1>{service.headline}</h1>
        <p className="lead">{service.intro}</p>
        <div className="meta-row">
          <span className="price">{service.price}</span>
          <span>{service.timeline}</span>
          <span>Remote worldwide</span>
        </div>
        <div className="hero-actions" style={{ marginTop: 8 }}>
          <Link href="/contact" className="btn btn-primary">Start a Project</Link>
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
            WhatsApp Me
          </a>
        </div>
      </section>

      <div className="two-col section-tight">
        <article className="prose">
          <h2>Who this is for</h2>
          <ul className="check-list">
            {service.whoFor.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h2>Problems it solves</h2>
          <ul className="check-list">
            {service.problems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h2>What you receive</h2>
          <ul className="check-list">
            {service.deliverables.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h2>How we will work</h2>
          <ol>
            {service.process.map((item) => (
              <li key={item} className="muted">{item}</li>
            ))}
          </ol>
          <h2>Frequently asked questions</h2>
          <FaqList faqs={service.faqs} />
        </article>
        <aside className="card sticky-card" aria-label="Service summary">
          <h2 style={{ fontSize: "1.3rem" }}>{service.name}</h2>
          <p className="price">{service.price}</p>
          <p className="muted">{service.priceNote}</p>
          <p className="muted"><strong>Timeline:</strong> {service.timeline}</p>
          <p className="muted">
            <strong>Next step:</strong> send a short enquiry or WhatsApp
            message. I reply within 24 hours on working days with honest
            advice and a clear quote path.
          </p>
          <Link href="/contact" className="btn btn-primary" style={{ width: "100%" }}>
            Get a Fixed Quote
          </Link>
          <p style={{ marginTop: 14 }}>
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp" style={{ width: "100%" }}>
              WhatsApp {site.phoneDisplay}
            </a>
          </p>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="section-tight" aria-labelledby="related-work">
          <h2 id="related-work">Related case studies</h2>
          <div className="grid-2" style={{ marginTop: 24 }}>
            {related.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </section>
      )}
      <CtaBand title={`Ready to talk about ${service.name.toLowerCase()}?`} />
    </div>
  );
}
