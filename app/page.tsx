import Image from "next/image";
import Link from "next/link";
import { projects, services } from "@/lib/data";
import { experience, homeFaqs, processSteps, site, siteUrl, skillStrip, skills } from "@/lib/site";
import { listApprovedReviews } from "@/lib/storage";
import { faqJsonLd } from "@/lib/seo";
import { CtaBand, FaqList, JsonLd, ProjectCard, ServiceCard, Stars } from "@/components/ui";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const reviews = await listApprovedReviews();
  const average =
    reviews.length > 0
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
      : null;

  const personJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: site.name,
        jobTitle: site.role,
        description: site.description,
        url: siteUrl,
        image: `${siteUrl}${site.photo}`,
        email: site.email,
        telephone: site.phoneDisplay,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Rawalpindi",
          addressCountry: "PK",
        },
        sameAs: [site.linkedin, site.github, site.x],
        knowsAbout: [
          "AI chatbots",
          "RAG systems",
          "LangGraph agents",
          "LLM integration",
          "Next.js",
          "Node.js",
          "Python",
          "AI automation",
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${siteUrl}/#service`,
        name: `${site.name} — AI and Web Development Services`,
        description: site.description,
        url: siteUrl,
        email: site.email,
        telephone: site.phoneDisplay,
        founder: { "@id": `${siteUrl}/#person` },
        areaServed: "Worldwide",
        priceRange: "$$",
      },
    ],
  };

  return (
    <>
      <JsonLd data={personJsonLd} />
      <JsonLd data={faqJsonLd(homeFaqs)} />

      <section className="hero">
        <div className="container">
          <div className="hero-grid">
            <div>
              <p className="badge">Available for remote roles and clients</p>
              <h1>
                I build AI products and web apps that{" "}
                <span className="grad-text">ship.</span>
              </h1>
              <p className="lead">
                I am Tayyab Ali, an AI Engineer and Full Stack Developer with 3
                years of experience. I help startups and businesses launch AI
                chatbots, RAG systems, automation and web apps, direct with
                the developer, no agency middleman.
              </p>
              <div className="hero-actions">
                <Link href="/work" className="btn btn-primary">View My Work</Link>
                <Link href="/contact" className="btn btn-ghost">Start a Project</Link>
                <a href={site.resume} download className="btn btn-ghost">Download Resume</a>
              </div>
              <div className="hero-stats" aria-label="Highlights">
                <div><strong>3 Years</strong><span>Experience</span></div>
                <div><strong>AI + Full Stack</strong><span>One developer, end to end</span></div>
                <div><strong>Remote, Worldwide</strong><span>Rawalpindi, Pakistan</span></div>
              </div>
            </div>
            <div className="portrait-wrap">
              <Image
                src={site.photo}
                alt="Tayyab Ali, AI Engineer and Full Stack Developer"
                width={840}
                height={1050}
                priority
                className="portrait"
              />
              <span className="float-chip chip-1">RAG Systems</span>
              <span className="float-chip chip-2">LangGraph Agents</span>
              <span className="float-chip chip-3">Next.js Apps</span>
            </div>
          </div>
          <div className="skill-strip" aria-label="Core technologies">
            <ul>
              {skillStrip.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="work-heading">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Selected Work</p>
            <h2 id="work-heading">Case studies, not just screenshots</h2>
            <p className="muted">
              Every project below has a complete case study: the problem, my
              role, the solution, the stack and the outcome, so you can judge
              how I think before you hire me.
            </p>
          </div>
          <div className="grid-2">
            {projects.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="services-heading">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Services</p>
            <h2 id="services-heading">What I can build for you</h2>
            <p className="muted">
              Clear services with honest starting prices. Clear scope, fixed
              milestones, regular updates, source code handover and support
              after launch.
            </p>
          </div>
          <div className="grid-3">
            {services.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
            <article className="card service-card">
              <h3>Retainer Support</h3>
              <p className="muted">
                Ongoing development, AI improvements and support for your
                product, without hiring full time.
              </p>
              <p className="price">from $300/month</p>
              <Link href="/hire" className="text-link">How hiring me works →</Link>
            </article>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="process-heading">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">How I Work</p>
            <h2 id="process-heading">A process built on trust</h2>
          </div>
          <div className="steps">
            {processSteps.map((step) => (
              <div key={step.title} className="step">
                <h3>{step.title}</h3>
                <p className="muted">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="experience-heading">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Experience</p>
            <h2 id="experience-heading">Where I have shipped</h2>
          </div>
          <div className="timeline">
            {experience.map((job) => (
              <article key={job.company} className="card">
                <div>
                  <h3>{job.company}</h3>
                  <p className="period">{job.title}</p>
                  <p className="muted">{job.period}</p>
                </div>
                <p className="muted">{job.summary}</p>
              </article>
            ))}
          </div>
          <div className="grid-2" style={{ marginTop: 28 }}>
            <div className="card">
              <h3>AI Skills</h3>
              <ul className="chips">{skills.ai.map((s) => <li key={s}>{s}</li>)}</ul>
              <h3>Frontend</h3>
              <ul className="chips">{skills.frontend.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
            <div className="card">
              <h3>Backend</h3>
              <ul className="chips">{skills.backend.map((s) => <li key={s}>{s}</li>)}</ul>
              <h3>Data and Tools</h3>
              <ul className="chips">{skills.data.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="reviews-heading">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Reviews</p>
            <h2 id="reviews-heading">What clients say</h2>
            {average !== null ? (
              <p className="muted">
                <Stars rating={Math.round(average)} /> {average.toFixed(1)} average
                from {reviews.length} approved review{reviews.length === 1 ? "" : "s"}.
              </p>
            ) : (
              <p className="muted">
                This portfolio is new, so there are no published reviews yet,
                and I will never invent any. Worked with me? Your honest
                review would mean a lot.
              </p>
            )}
          </div>
          {reviews.length > 0 && (
            <div className="grid-3">
              {reviews.slice(0, 3).map((r) => (
                <article key={r.id} className="card">
                  <Stars rating={r.rating} />
                  <p style={{ marginTop: 14 }}>{r.text}</p>
                  <p className="review-meta">
                    {r.name}
                    {r.company ? `, ${r.company}` : ""} · {r.service}
                  </p>
                </article>
              ))}
            </div>
          )}
          <p style={{ marginTop: 24 }}>
            <Link href="/reviews" className="btn btn-ghost">
              {reviews.length > 0 ? "Read all reviews" : "Leave the first review"}
            </Link>
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="faq-heading">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">FAQ</p>
            <h2 id="faq-heading">Questions clients ask me</h2>
          </div>
          <FaqList faqs={homeFaqs} />
        </div>
      </section>

      <div className="container">
        <CtaBand />
      </div>
    </>
  );
}
