import { ReviewForm } from "@/components/forms";
import { listApprovedReviews } from "@/lib/storage";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { Breadcrumbs, CtaBand, JsonLd, Stars } from "@/components/ui";

export const metadata = pageMetadata({
  title: "Client Reviews and Ratings | Tayyab Ali",
  description:
    "Real, moderated client reviews and star ratings for Tayyab Ali, AI Engineer and Full Stack Developer. Worked with Tayyab? Leave your honest review.",
  path: "/reviews",
  keywords: ["Tayyab Ali reviews", "AI developer reviews", "client testimonials"],
});

export const dynamic = "force-dynamic";

export default async function ReviewsPage() {
  const reviews = await listApprovedReviews();
  const average =
    reviews.length > 0
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
      : null;

  return (
    <div className="container">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Reviews", path: "/reviews" },
        ])}
      />
      <section className="page-hero">
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Reviews", path: "/reviews" }]} />
        <p className="eyebrow">Reviews</p>
        <h1>Client reviews and ratings</h1>
        <p className="lead">
          Anyone who has worked with me can leave a review here. Every review
          is checked before publishing to keep this page honest and spam-free.
          I never invent reviews or ratings.
        </p>
        {average !== null && (
          <p className="price" aria-label={`Average rating ${average.toFixed(1)} out of 5`}>
            <Stars rating={Math.round(average)} /> {average.toFixed(1)} / 5{" "}
            <span>from {reviews.length} approved review{reviews.length === 1 ? "" : "s"}</span>
          </p>
        )}
      </section>

      <section className="section-tight" aria-label="Published reviews">
        {reviews.length === 0 ? (
          <div className="card empty-state">
            <h2>No published reviews yet</h2>
            <p className="muted">
              This portfolio is new. Rather than fill this page with invented
              praise, I am leaving it honest and empty until real clients
              review real work. If we have worked together, yours can be the
              first.
            </p>
          </div>
        ) : (
          <div className="grid-3">
            {reviews.map((r) => (
              <article key={r.id} className="card">
                <Stars rating={r.rating} />
                <p style={{ marginTop: 14 }}>{r.text}</p>
                <p className="review-meta">
                  {r.name}
                  {r.company ? `, ${r.company}` : ""}
                  <br />
                  {r.service} ·{" "}
                  {new Date(r.createdAt).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="section-tight" aria-labelledby="leave-review">
        <div className="section-head">
          <p className="eyebrow">Your Turn</p>
          <h2 id="leave-review">Leave a review</h2>
          <p className="muted">
            Name, service, star rating and your honest words. Email is
            optional, used only for verification, and never shown publicly.
          </p>
        </div>
        <ReviewForm />
      </section>
      <CtaBand title="Want to be my next happy client?" />
    </div>
  );
}
