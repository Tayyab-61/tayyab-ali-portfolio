import Link from "next/link";
import { site } from "@/lib/site";
import type { Project, Service } from "@/lib/data";

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function Header() {
  return (
    <header className="site-header">
      <div className="container nav">
        <Link href="/" className="logo" aria-label="Tayyab Ali home">
          <span className="logo-mark">T.</span>
          <span>
            Tayyab <span className="grad-text">Ali</span>
          </span>
        </Link>
        <nav className="nav-links" aria-label="Main navigation">
          <Link href="/work">Work</Link>
          <Link href="/services">Services</Link>
          <Link href="/hire">Hire Me</Link>
          <Link href="/reviews">Reviews</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <Link href="/contact" className="btn btn-primary btn-small nav-cta">
          Hire Me
        </Link>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <p className="logo">
            <span className="logo-mark">T.</span> Tayyab{" "}
            <span className="grad-text">Ali</span>
          </p>
          <p className="muted">
            AI Engineer and Full Stack Developer in Rawalpindi, Pakistan,
            working remotely with clients worldwide.
          </p>
        </div>
        <nav aria-label="Footer">
          <h2>Explore</h2>
          <Link href="/work">Case Studies</Link>
          <Link href="/services">Services</Link>
          <Link href="/hire">Hire Me</Link>
          <Link href="/reviews">Reviews</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <div>
          <h2>Contact</h2>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
            WhatsApp {site.phoneDisplay}
          </a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={site.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={site.x} target="_blank" rel="noopener noreferrer">
            X
          </a>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} Tayyab Ali. Direct with the developer, no agency middleman.</p>
      </div>
      <div className="mobile-sticky" aria-label="Quick contact">
        <Link href="/contact" className="btn btn-primary">Hire Me</Link>
        <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
          WhatsApp
        </a>
      </div>
    </footer>
  );
}

export function Stars({ rating }: { rating: number }) {
  return (
    <span className="stars" role="img" aria-label={`${rating} out of 5 stars`}>
      {"★".repeat(rating)}
      <span className="stars-empty">{"★".repeat(5 - rating)}</span>
    </span>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card project-card">
      <p className="eyebrow">{project.category}</p>
      <h3>
        <Link href={`/work/${project.slug}`}>{project.name}</Link>
      </h3>
      <p className="muted">{project.oneLiner}</p>
      <ul className="chips" aria-label="Technology stack">
        {project.stack.slice(0, 5).map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <div className="card-actions">
        <Link href={`/work/${project.slug}`} className="text-link">
          Read case study →
        </Link>
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-link muted-link">
            Live site ↗
          </a>
        )}
      </div>
    </article>
  );
}

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="card service-card">
      <h3>
        <Link href={`/services/${service.slug}`}>{service.name}</Link>
      </h3>
      <p className="muted">{service.short}</p>
      <p className="price">
        {service.price} <span>· {service.timeline}</span>
      </p>
      <Link href={`/services/${service.slug}`} className="text-link">
        See deliverables →
      </Link>
    </article>
  );
}

export function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="faq-list">
      {faqs.map((f) => (
        <details key={f.q} className="faq-item">
          <summary>{f.q}</summary>
          <p className="muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function CtaBand({
  title = "Have a product to build, or a process to automate?",
  text = "Tell me what you are working on. You will get an honest reply within 24 hours on working days, with clear next steps and no pressure.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="cta-band" aria-label="Start a project">
      <div>
        <h2>{title}</h2>
        <p className="muted">{text}</p>
      </div>
      <div className="cta-actions">
        <Link href="/contact" className="btn btn-primary">Start a Project</Link>
        <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
          WhatsApp Me
        </a>
        <a href={`mailto:${site.email}`} className="btn btn-ghost">Email Me</a>
      </div>
    </section>
  );
}

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      {items.map((item, i) => (
        <span key={item.path}>
          {i > 0 && <span aria-hidden="true"> / </span>}
          {i === items.length - 1 ? (
            <span aria-current="page">{item.name}</span>
          ) : (
            <Link href={item.path}>{item.name}</Link>
          )}
        </span>
      ))}
    </nav>
  );
}
