import Link from "next/link";
import { homeFaqs, processSteps, site } from "@/lib/site";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { Breadcrumbs, CtaBand, FaqList, JsonLd } from "@/components/ui";

export const metadata = pageMetadata({
  title: "Hire Tayyab Ali | AI Engineer and Full Stack Developer, Remote",
  description:
    "Hire Tayyab Ali directly: AI chatbots from $1,500, web apps and AI automation from $2,500, retainer from $300/month. Clear scope, fixed milestones, source code handover, remote worldwide.",
  path: "/hire",
  keywords: [
    "hire AI engineer remote",
    "hire full stack developer",
    "hire AI developer",
    "freelance AI engineer",
  ],
});

export default function HirePage() {
  return (
    <div className="container">
      <JsonLd data={faqJsonLd(homeFaqs)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Hire Me", path: "/hire" },
        ])}
      />
      <section className="page-hero">
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Hire Me", path: "/hire" }]} />
        <p className="eyebrow">Hire Me</p>
        <h1>Work direct with the developer building your product</h1>
        <p className="lead">
          I am Tayyab Ali, an AI Engineer and Full Stack Developer based in
          Rawalpindi, Pakistan, working remotely with clients worldwide. When
          you hire me, you talk to the person writing your code. No agency
          middleman, no hand-offs, no surprises.
        </p>
        <div className="hero-actions">
          <Link href="/contact" className="btn btn-primary">Start a Project</Link>
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
            WhatsApp Me
          </a>
          <a href={site.resume} download className="btn btn-ghost">Download Resume</a>
        </div>
      </section>

      <section className="section-tight" aria-labelledby="availability">
        <div className="grid-3">
          <article className="card">
            <h2 id="availability" style={{ fontSize: "1.3rem" }}>Availability</h2>
            <p className="muted">
              Available for new client projects and remote roles. I reply
              within 24 hours on working days.
            </p>
          </article>
          <article className="card">
            <h2 style={{ fontSize: "1.3rem" }}>Timezone</h2>
            <p className="muted">
              PKT (UTC+5). Easy overlap with Europe and the Gulf, and I
              schedule calls to suit US clients.
            </p>
          </article>
          <article className="card">
            <h2 style={{ fontSize: "1.3rem" }}>Trust basics</h2>
            <p className="muted">
              Written scope, fixed milestones, NDA on request, you own the
              source code, support after launch.
            </p>
          </article>
        </div>
      </section>

      <section className="section-tight" aria-labelledby="pricing">
        <div className="section-head">
          <p className="eyebrow">Pricing Signals</p>
          <h2 id="pricing">Honest starting prices</h2>
        </div>
        <div className="grid-3">
          <article className="card">
            <h3>AI Chatbot</h3>
            <p className="price">from $1,500</p>
            <p className="muted">Website or product chatbot trained on your content, with lead capture.</p>
            <Link href="/services/ai-chatbot-development" className="text-link">Details →</Link>
          </article>
          <article className="card">
            <h3>AI Automation / Web App</h3>
            <p className="price">from $2,500</p>
            <p className="muted">RAG systems, automation pipelines, MVPs and full stack web apps.</p>
            <Link href="/services/web-app-development" className="text-link">Details →</Link>
          </article>
          <article className="card">
            <h3>Website Redesign</h3>
            <p className="price">from £950</p>
            <p className="muted">Conversion-focused redesign that turns visitors into enquiries.</p>
            <Link href="/services/website-redesign" className="text-link">Details →</Link>
          </article>
          <article className="card">
            <h3>Retainer Support</h3>
            <p className="price">from $300/month</p>
            <p className="muted">Ongoing development, AI improvements and support after launch.</p>
            <Link href="/contact" className="text-link">Ask about retainers →</Link>
          </article>
          <article className="card">
            <h3>Payment terms</h3>
            <p className="muted">
              50% to start, 50% on launch. Larger projects split into
              milestones you approve as work is delivered.
            </p>
          </article>
          <article className="card">
            <h3>Not sure what you need?</h3>
            <p className="muted">
              Send a short message describing the problem. I will tell you
              honestly whether I can help and what it would take.
            </p>
            <Link href="/contact" className="text-link">Ask me →</Link>
          </article>
        </div>
      </section>

      <section className="section-tight" aria-labelledby="process">
        <div className="section-head">
          <p className="eyebrow">Process</p>
          <h2 id="process">How working together works</h2>
        </div>
        <div className="steps">
          {processSteps.map((step) => (
            <div key={step.title} className="step">
              <h3>{step.title}</h3>
              <p className="muted">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-tight" aria-labelledby="hire-faq">
        <div className="section-head">
          <p className="eyebrow">FAQ</p>
          <h2 id="hire-faq">Before you hire me</h2>
        </div>
        <FaqList faqs={homeFaqs} />
      </section>
      <CtaBand />
    </div>
  );
}
