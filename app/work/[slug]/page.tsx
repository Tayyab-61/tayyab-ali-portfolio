import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, getService, projects } from "@/lib/data";
import { site, siteUrl } from "@/lib/site";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { Breadcrumbs, CtaBand, JsonLd, ProjectCard } from "@/components/ui";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({
    title: project.seoTitle,
    description: project.seoDescription,
    path: `/work/${project.slug}`,
    keywords: project.keywords,
  });
}

function Section({ title, items }: { title: string; items: string[] }) {
  return (
    <>
      <h2>{title}</h2>
      {items.map((item) => (
        <p key={item} className="muted">{item}</p>
      ))}
    </>
  );
}

function ListSection({ title, items }: { title: string; items: string[] }) {
  return (
    <>
      <h2>{title}</h2>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </>
  );
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const related = getService(project.relatedService);
  const others = projects.filter((p) => p.slug !== project.slug).slice(0, 2);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    headline: project.seoTitle,
    description: project.seoDescription,
    url: `${siteUrl}/work/${project.slug}`,
    author: { "@type": "Person", name: site.name, url: siteUrl },
    keywords: project.keywords.join(", "),
    ...(project.liveUrl ? { sameAs: project.liveUrl } : {}),
  };

  return (
    <div className="container">
      <JsonLd data={jsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
          { name: project.name, path: `/work/${project.slug}` },
        ])}
      />
      <section className="page-hero">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
            { name: project.name, path: `/work/${project.slug}` },
          ]}
        />
        <p className="eyebrow">{project.category} Case Study</p>
        <h1>{project.name}</h1>
        <p className="lead">{project.oneLiner}</p>
        <div className="meta-row">
          <span>By Tayyab Ali</span>
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              View live product ↗
            </a>
          )}
        </div>
        <ul className="chips" aria-label="Technology stack">
          {project.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </section>

      <div className="two-col section-tight">
        <article className="prose">
          <Section title="Overview" items={project.overview} />
          <Section title="The problem" items={project.problem} />
          <ListSection title="Goals" items={project.goals} />
          <Section title="My role" items={project.role} />
          <Section title="The solution" items={project.solution} />
          <ListSection title="Architecture and approach" items={project.architecture} />
          <ListSection title="Key features" items={project.features} />
          <ListSection title="Challenges" items={project.challenges} />
          <Section title="Outcome" items={project.outcome} />
        </article>
        <aside className="card sticky-card" aria-label="Project summary">
          <h2 style={{ fontSize: "1.3rem" }}>Project summary</h2>
          <p className="muted">{project.oneLiner}</p>
          <h3>Stack</h3>
          <ul className="chips">
            {project.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          {project.liveUrl && (
            <p>
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-small">
                Open live site ↗
              </a>
            </p>
          )}
          {related && (
            <>
              <h3>Want something like this?</h3>
              <p className="muted">
                This project relates to my{" "}
                <Link href={`/services/${related.slug}`}>{related.name}</Link>{" "}
                service, {related.price}.
              </p>
            </>
          )}
          <Link href="/contact" className="btn btn-primary" style={{ width: "100%" }}>
            Discuss Your Project
          </Link>
        </aside>
      </div>

      <section className="section-tight" aria-labelledby="more-work">
        <h2 id="more-work">More case studies</h2>
        <div className="grid-2" style={{ marginTop: 24 }}>
          {others.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>
      <CtaBand />
    </div>
  );
}
