import Link from "next/link";
import { services } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs, CtaBand, ServiceCard } from "@/components/ui";

export const metadata = pageMetadata({
  title: "AI and Web Development Services | Hire Tayyab Ali",
  description:
    "Services by Tayyab Ali: AI chatbot development from $1,500, RAG development, AI automation and web apps from $2,500, website redesign from £950. Remote worldwide.",
  path: "/services",
  keywords: [
    "AI development services",
    "hire AI developer",
    "AI chatbot development services",
    "RAG development services",
    "website redesign services",
  ],
});

export default function ServicesPage() {
  return (
    <div className="container">
      <section className="page-hero">
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Services", path: "/services" }]} />
        <p className="eyebrow">Services</p>
        <h1>AI and web development services, direct with the developer</h1>
        <p className="lead">
          No agency layers, no account managers, no surprises. You talk to me,
          I build your product, and you own the source code. Every service
          below has clear deliverables, an honest starting price and a fixed
          quote before work begins.
        </p>
      </section>
      <section className="section-tight" aria-label="All services">
        <div className="grid-3">
          {services.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
          <article className="card service-card">
            <h3>Retainer Support</h3>
            <p className="muted">
              Ongoing development, AI improvements, monitoring and support
              after launch, without hiring full time.
            </p>
            <p className="price">from $300/month</p>
            <Link href="/hire" className="text-link">How hiring me works →</Link>
          </article>
        </div>
      </section>
      <section className="section-tight prose" aria-labelledby="pricing-heading">
        <h2 id="pricing-heading">How pricing works</h2>
        <p className="muted">
          Starting prices are real: AI chatbots from $1,500, AI automation and
          web apps from $2,500, website redesigns from £950, retainer support
          from $300 per month. Payment is 50% to start and 50% on launch, with
          milestones for larger projects. You always approve the fixed quote
          before any work begins.
        </p>
      </section>
      <CtaBand />
    </div>
  );
}
