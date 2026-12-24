"use client";

import { useState } from "react";
import { site } from "@/lib/site";

const serviceOptions = [
  "AI Chatbot Development",
  "RAG Development",
  "AI Automation",
  "Web App / MVP Development",
  "Website Redesign",
  "Retainer Support",
  "Something else",
];

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong. Please try WhatsApp or email instead.");
      setStatus("sent");
      e.currentTarget.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "sent") {
    return (
      <div className="card form-success" role="status">
        <h2>Thank you, your enquiry is in.</h2>
        <p className="muted">
          I reply within 24 hours on working days. If it is urgent, message me on{" "}
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a> or email{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </div>
    );
  }

  return (
    <form className="card form" onSubmit={onSubmit} aria-label="Project enquiry form">
      <div className="form-grid">
        <label>
          Your name *
          <input name="name" required maxLength={100} autoComplete="name" placeholder="Jane Smith" />
        </label>
        <label>
          Email *
          <input name="email" type="email" required maxLength={150} autoComplete="email" placeholder="jane@company.com" />
        </label>
        <label>
          Company
          <input name="company" maxLength={120} autoComplete="organization" placeholder="Company or startup name" />
        </label>
        <label>
          What do you need? *
          <select name="service" required defaultValue={serviceOptions[0]}>
            {serviceOptions.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label>
          Budget range
          <select name="budget" defaultValue="Not sure yet">
            <option>Not sure yet</option>
            <option>Under $1,500</option>
            <option>$1,500 to $3,000</option>
            <option>$3,000 to $6,000</option>
            <option>$6,000+</option>
            <option>Monthly retainer</option>
          </select>
        </label>
        <label>
          Timeline
          <select name="timeline" defaultValue="Flexible">
            <option>Flexible</option>
            <option>As soon as possible</option>
            <option>Within a month</option>
            <option>1 to 3 months</option>
            <option>Just researching</option>
          </select>
        </label>
      </div>
      <label>
        Tell me about your project *
        <textarea
          name="message"
          required
          minLength={20}
          maxLength={4000}
          rows={6}
          placeholder="What are you building, who is it for, and what does success look like?"
        />
      </label>
      {/* Honeypot: hidden from humans, bots fill it in */}
      <label className="honeypot" aria-hidden="true">
        Leave this field empty
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      {status === "error" && <p className="form-error" role="alert">{error}</p>}
      <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Send Enquiry"}
      </button>
      <p className="muted small">
        Prefer direct contact? <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp {site.phoneDisplay}</a>{" "}
        or <a href={`mailto:${site.email}`}>{site.email}</a>. Reply within 24 hours on working days.
      </p>
    </form>
  );
}

export function ReviewForm() {
  const [rating, setRating] = useState(5);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    const form = new FormData(e.currentTarget);
    const payload = { ...Object.fromEntries(form.entries()), rating };
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong. Please try again.");
      setStatus("sent");
      e.currentTarget.reset();
      setRating(5);
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "sent") {
    return (
      <div className="card form-success" role="status">
        <h2>Thank you for your review.</h2>
        <p className="muted">
          Reviews are checked before publishing to keep this page spam-free and
          trustworthy. Yours will appear here once approved.
        </p>
      </div>
    );
  }

  return (
    <form className="card form" onSubmit={onSubmit} aria-label="Leave a review">
      <div className="form-grid">
        <label>
          Your name *
          <input name="name" required maxLength={80} autoComplete="name" placeholder="Your name" />
        </label>
        <label>
          Company (optional)
          <input name="company" maxLength={100} autoComplete="organization" placeholder="Company name" />
        </label>
        <label>
          Service *
          <select name="service" required defaultValue={serviceOptions[0]}>
            {serviceOptions.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label>
          Email (optional, never shown)
          <input name="email" type="email" maxLength={150} autoComplete="email" placeholder="For verification only" />
        </label>
      </div>
      <fieldset className="rating-field">
        <legend>Your rating *</legend>
        <div className="rating-input" role="radiogroup" aria-label="Star rating">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={rating === n}
              aria-label={`${n} star${n > 1 ? "s" : ""}`}
              className={n <= rating ? "star-btn active" : "star-btn"}
              onClick={() => setRating(n)}
            >
              ★
            </button>
          ))}
          <span className="muted">{rating} / 5</span>
        </div>
      </fieldset>
      <label>
        Your review *
        <textarea
          name="text"
          required
          minLength={20}
          maxLength={1500}
          rows={5}
          placeholder="What did Tayyab build for you, and how was working with him?"
        />
      </label>
      <label className="honeypot" aria-hidden="true">
        Leave this field empty
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      {status === "error" && <p className="form-error" role="alert">{error}</p>}
      <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
        {status === "sending" ? "Submitting..." : "Submit Review"}
      </button>
      <p className="muted small">
        Reviews are moderated before publishing. Only real reviews from real
        work are shown, never invented ones.
      </p>
    </form>
  );
}
