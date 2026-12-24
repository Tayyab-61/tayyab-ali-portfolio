import { projects } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs, CtaBand, ProjectCard } from "@/components/ui";

export const metadata = pageMetadata({
  title: "Case Studies | AI and Web App Projects by Tayyab Ali",
  description:
    "Detailed case studies by Tayyab Ali: AI document extraction, exam preparation platform, auction platform and K-Means customer clustering. Problem, role, solution and outcome for each project.",
  path: "/work",
  keywords: ["AI project case studies", "full stack developer portfolio", "web app case studies"],
});

export default function WorkPage() {
  return (
    <div className="container">
      <section className="page-hero">
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Work", path: "/work" }]} />
        <p className="eyebrow">Case Studies</p>
        <h1>Work that proves how I build</h1>
        <p className="lead">
          Four detailed case studies covering AI products, team platforms and
          machine learning pipelines. Each one explains the problem, my role,
          the approach and the outcome, with live links where the product is
          public.
        </p>
      </section>
      <section className="section-tight" aria-label="All case studies">
        <div className="grid-2">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>
      <CtaBand title="Want a result like these for your business?" />
    </div>
  );
}
