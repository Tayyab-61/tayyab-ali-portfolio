import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container section" style={{ textAlign: "center" }}>
      <p className="eyebrow">404</p>
      <h1>This page does not exist</h1>
      <p className="lead" style={{ margin: "0 auto 28px" }}>
        The page you are looking for may have moved. Explore my case studies
        or services instead.
      </p>
      <div className="hero-actions" style={{ justifyContent: "center" }}>
        <Link href="/" className="btn btn-primary">Go Home</Link>
        <Link href="/work" className="btn btn-ghost">View Case Studies</Link>
        <Link href="/contact" className="btn btn-ghost">Contact Me</Link>
      </div>
    </div>
  );
}
