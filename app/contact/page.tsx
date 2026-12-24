import { ContactForm } from "@/components/forms";
import { site } from "@/lib/site";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { Breadcrumbs, JsonLd } from "@/components/ui";

export const metadata = pageMetadata({
  title: "Contact Tayyab Ali | Start Your AI or Web Project",
  description:
    "Contact Tayyab Ali to hire an AI Engineer and Full Stack Developer. Project enquiry form, WhatsApp +92 333 5576831 and email tayyab.dev61@gmail.com. Reply within 24 hours on working days.",
  path: "/contact",
  keywords: ["contact AI developer", "hire Tayyab Ali", "start AI project"],
});

export default function ContactPage() {
  return (
    <div className="container">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <section className="page-hero">
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]} />
        <p className="eyebrow">Contact</p>
        <h1>Tell me what you want to build</h1>
        <p className="lead">
          Send the form, WhatsApp me, or email me directly. You will get an
          honest reply within 24 hours on working days, with clear next steps
          and no pressure.
        </p>
      </section>

      <div className="two-col section-tight">
        <ContactForm />
        <aside aria-label="Direct contact options">
          <div className="card" style={{ marginBottom: 20 }}>
            <h2 style={{ fontSize: "1.3rem" }}>WhatsApp</h2>
            <p className="muted">
              Fastest way to reach me. The button opens WhatsApp with a
              message already written for you.
            </p>
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp" style={{ width: "100%" }}>
              WhatsApp {site.phoneDisplay}
            </a>
          </div>
          <div className="card" style={{ marginBottom: 20 }}>
            <h2 style={{ fontSize: "1.3rem" }}>Email</h2>
            <p className="muted">Prefer email? Write to me directly:</p>
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent("Project enquiry from your portfolio")}`}
              className="btn btn-ghost"
              style={{ width: "100%" }}
            >
              {site.email}
            </a>
          </div>
          <div className="card">
            <h2 style={{ fontSize: "1.3rem" }}>Good to know</h2>
            <ul className="check-list">
              <li>Based in Rawalpindi, Pakistan, remote worldwide</li>
              <li>AI chatbots from $1,500, web apps from $2,500</li>
              <li>50% to start, 50% on launch</li>
              <li>NDA available on request</li>
              <li>You own the source code</li>
            </ul>
            <p className="muted small" style={{ marginTop: 14 }}>
              Also find me on{" "}
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>,{" "}
              <a href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a> and{" "}
              <a href={site.x} target="_blank" rel="noopener noreferrer">X</a>.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
